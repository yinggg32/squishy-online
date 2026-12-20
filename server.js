// 脆皮捏捏工坊 — 連線伺服器
// 只做三件事：管理房間、保存目前這顆捏捏的「配方」、轉送大家的按壓與碎裂事件。
// 物理模擬、畫面、聲音全部在各自的瀏覽器裡算，伺服器不需要知道捏捏長怎樣。
const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
// 網頁不要被手機快取住，改版後重新整理就拿到新版
app.use(express.static(path.join(__dirname, 'public'), { setHeaders: (res, f) => { if (f.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate'); } }));
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 4e6 }); // 配方裡可能有彩繪圖，放寬到 4MB

// ================= 展示牆 =================
// 大家的作品：縮圖 + 配方（拿配方就能在自己的瀏覽器重建同一顆捏捏）
// 存在 data/wall.json；有人放上新作品、按讚、刪除，就用 Socket.IO 廣播給所有開著展示牆的人
const fs = require('fs');
const crypto = require('crypto');
// 儲存：有 DATABASE_URL（Render 上的 PostgreSQL）就存資料庫，伺服器睡著、重啟、重新部署都不會掉；
//       沒有的話（自己電腦 npm start）就存 data/wall.json
const WALL_FILE = path.join(__dirname, 'data', 'wall.json');
let wall = [], db = null, migrateInfo = null;
if (process.env.DATABASE_URL) {
  const { Pool } = require('pg');
  const url = process.env.DATABASE_URL;
  db = new Pool({ connectionString: url, ssl: /render\.com|sslmode=require/.test(url) ? { rejectUnauthorized: false } : false });
}
async function loadWall() {
  if (db) {
    await db.query(`CREATE TABLE IF NOT EXISTS wall (
      id TEXT PRIMARY KEY, key TEXT NOT NULL, name TEXT, by_name TEXT,
      t BIGINT, likes INT DEFAULT 0, thumb TEXT, recipe JSONB)`);
    // 搬家用：有 OLD_DATABASE_URL 就把舊資料庫的作品複製過來（重複的跳過，跑幾次都安全）
    if (process.env.OLD_DATABASE_URL) {
      try {
        const { Pool } = require('pg'), ou = process.env.OLD_DATABASE_URL;
        const old = new Pool({ connectionString: ou, ssl: /render\.com|sslmode=require/.test(ou) ? { rejectUnauthorized: false } : false });
        const rows = (await old.query('SELECT * FROM wall')).rows; let n = 0;
        for (const x of rows) {
          const q = await db.query('INSERT INTO wall (id,key,name,by_name,t,likes,thumb,recipe) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING',
            [x.id, x.key, x.name, x.by_name, x.t, x.likes, x.thumb, JSON.stringify(x.recipe)]);
          n += q.rowCount;
        }
        await old.end(); console.log(`搬家：舊資料庫 ${rows.length} 個作品，新搬入 ${n} 個`);
      } catch (e) { console.error('搬家失敗', e.message); }
    }
    // 搬家用（舊伺服器上設定）：有 MIGRATE_TO_URL 就把目前資料庫的作品複製到新資料庫（重複跳過）
    if (process.env.MIGRATE_TO_URL) {
      try {
        const { Pool } = require('pg'), nu = process.env.MIGRATE_TO_URL;
        const to = new Pool({ connectionString: nu, ssl: /render\.com|sslmode=require/.test(nu) ? { rejectUnauthorized: false } : false });
        await to.query(`CREATE TABLE IF NOT EXISTS wall (
          id TEXT PRIMARY KEY, key TEXT NOT NULL, name TEXT, by_name TEXT,
          t BIGINT, likes INT DEFAULT 0, thumb TEXT, recipe JSONB)`);
        const rows = (await db.query('SELECT * FROM wall')).rows; let n = 0;
        for (const x of rows) {
          const q = await to.query('INSERT INTO wall (id,key,name,by_name,t,likes,thumb,recipe) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING',
            [x.id, x.key, x.name, x.by_name, x.t, x.likes, x.thumb, JSON.stringify(x.recipe)]);
          n += q.rowCount;
        }
        const total = (await to.query('SELECT count(*)::int AS c FROM wall')).rows[0].c;
        await to.end(); migrateInfo = { from: rows.length, copied: n, total }; console.log('搬家完成', migrateInfo);
      } catch (e) { migrateInfo = { error: e.message }; console.error('搬家失敗', e.message); }
    }
    const r = await db.query('SELECT * FROM wall ORDER BY t DESC LIMIT 300');
    wall = r.rows.map(x => ({ id: x.id, key: x.key, name: x.name, by: x.by_name, t: Number(x.t), likes: x.likes, thumb: x.thumb, recipe: x.recipe }));
    console.log(`展示牆：從資料庫載入 ${wall.length} 個作品`);
  } else {
    try { wall = JSON.parse(fs.readFileSync(WALL_FILE, 'utf8')); } catch (e) { wall = []; }
  }
}
let saveTimer = null;
function saveFile() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { fs.mkdirSync(path.dirname(WALL_FILE), { recursive: true }); fs.writeFile(WALL_FILE, JSON.stringify(wall), () => {}); }, 500);
}
const dbErr = e => console.error('資料庫錯誤', e.message);
const store = {
  add: it => db ? db.query('INSERT INTO wall (id,key,name,by_name,t,likes,thumb,recipe) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)', [it.id, it.key, it.name, it.by, it.t, it.likes, it.thumb, JSON.stringify(it.recipe)]).catch(dbErr) : saveFile(),
  like: it => db ? db.query('UPDATE wall SET likes=$2 WHERE id=$1', [it.id, it.likes]).catch(dbErr) : saveFile(),
  del: id => db ? db.query('DELETE FROM wall WHERE id=$1', [id]).catch(dbErr) : saveFile()
};
const meta = ({ id, name, by, t, likes, thumb }) => ({ id, name, by, t, likes, thumb });
const lastPost = new Map(); // 同一個 IP 10 秒內只能放一次，避免洗版
app.use('/api', express.json({ limit: '6mb' }));
app.get('/api/migrate-status', (req, res) => res.json(migrateInfo || { status: 'none' }));
app.get('/api/wall', (req, res) => res.json(wall.map(meta)));
app.get('/api/wall/:id', (req, res) => {
  const it = wall.find(x => x.id === req.params.id);
  it ? res.json({ ...meta(it), recipe: it.recipe }) : res.status(404).json({ error: '找不到這個作品' });
});
app.post('/api/wall', (req, res) => {
  const ip = req.ip, now = Date.now();
  if (now - (lastPost.get(ip) || 0) < 10000) return res.status(429).json({ error: '放太快了，等幾秒再試' });
  const { name, by, thumb, recipe } = req.body || {};
  if (typeof thumb !== 'string' || !thumb.startsWith('data:image/') || thumb.length > 300000) return res.status(400).json({ error: '縮圖格式不對' });
  if (!recipe || typeof recipe !== 'object') return res.status(400).json({ error: '沒有配方' });
  lastPost.set(ip, now);
  const it = {
    id: crypto.randomBytes(5).toString('hex'), key: crypto.randomBytes(8).toString('hex'),
    name: String(name || '沒有名字的捏捏').slice(0, 20), by: String(by || '').slice(0, 12),
    t: now, likes: 0, thumb, recipe
  };
  wall.unshift(it); if (wall.length > 300) wall.length = 300; store.add(it);
  io.emit('wall:new', meta(it));
  res.json({ id: it.id, key: it.key });
});
app.post('/api/wall/:id/like', (req, res) => {
  const it = wall.find(x => x.id === req.params.id); if (!it) return res.status(404).end();
  it.likes++; store.like(it); io.emit('wall:like', { id: it.id, likes: it.likes }); res.json({ likes: it.likes });
});
app.delete('/api/wall/:id', (req, res) => {
  const i = wall.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).end();
  if (!req.body || req.body.key !== wall[i].key) return res.status(403).json({ error: '只能刪掉自己的作品' });
  wall.splice(i, 1); store.del(req.params.id); io.emit('wall:del', { id: req.params.id }); res.json({ ok: true });
});

// 房號 → { recipe, events: [[事件, 資料], ...], timer }
const rooms = new Map();
const MAX_EVENTS = 2000;

function newCode() {
  let code;
  do { code = String(Math.floor(1000 + Math.random() * 9000)); } while (rooms.has(code));
  return code;
}
function emptyCheck(code) {
  const left = io.sockets.adapter.rooms.get(code);
  if (!left || left.size === 0) {
    const room = rooms.get(code);
    if (room) { clearTimeout(room.timer); room.timer = setTimeout(() => { rooms.delete(code); console.log(`[${code}] 沒人了，關房`); }, 10 * 60 * 1000); }
  }
}
function broadcastPeers(code) {
  const ids = [...(io.sockets.adapter.rooms.get(code) || [])];
  io.to(code).emit('peers', { n: ids.length, ids });
}

io.on('connection', socket => {
  // 開房：帶著自己現在這顆捏捏的配方
  const leaveOld = () => { const old = socket.data.room; if (old) { socket.leave(old); socket.data.room = null; broadcastPeers(old); emptyCheck(old); } };
  socket.on('create', (recipe, cb) => {
    leaveOld(); const code = newCode();
    rooms.set(code, { recipe, events: [], timer: null });
    socket.join(code); socket.data.room = code;
    cb && cb({ code });
    broadcastPeers(code);
    console.log(`[${code}] 開房`);
  });

  // 加入：拿到配方 + 到目前為止的碎裂事件，就能重現一模一樣的狀態
  socket.on('join', (code, cb) => {
    const room = rooms.get(code);
    if (!room) return cb && cb({ error: '找不到這個房間，確認一下房號？' });
    if (room.timer) { clearTimeout(room.timer); room.timer = null; }
    if (socket.data.room !== code) leaveOld(); socket.join(code); socket.data.room = code;
    cb && cb({ recipe: room.recipe, events: room.events, rot: room.rot || null });
    broadcastPeers(code);
    console.log(`[${code}] 有人加入`);
  });

  // 換一顆新的捏捏：更新配方、清空事件，通知其他人
  socket.on('recipe', recipe => {
    const room = rooms.get(socket.data.room); if (!room) return;
    room.recipe = recipe; room.events = []; room.rot = null;
    socket.to(socket.data.room).emit('recipe', recipe);
  });

  // 按壓：高頻、只轉送不保存
  socket.on('press', d => { if (socket.data.room) socket.to(socket.data.room).volatile.emit('press', { ...d, id: socket.id }); });
  // 轉動視角：一方把捏捏轉到背面，另一方跟著轉（高頻、只留最後一個角度給晚加入的人）
  socket.on('rot', d => {
    const room = rooms.get(socket.data.room); if (!room || !d || !isFinite(d.x) || !isFinite(d.y)) return;
    room.rot = { x: +d.x, y: +d.y };
    socket.to(socket.data.room).volatile.emit('rot', room.rot);
  });
  socket.on('release', () => { if (socket.data.room) socket.to(socket.data.room).emit('release', { id: socket.id }); });

  // 碎裂事件：轉送 + 保存（讓晚加入的人也看到一樣的裂痕）
  for (const ev of ['crack', 'chip', 'pearl']) {
    socket.on(ev, d => {
      const room = rooms.get(socket.data.room); if (!room) return;
      if (room.events.length < MAX_EVENTS) room.events.push([ev, d]);
      socket.to(socket.data.room).emit(ev, d);
    });
  }

  socket.on('ping2', cb => cb && cb());

  // 離開房間（不用斷線）：退出房間、通知其他人人數變了；沒人了就 10 分鐘後關房
  socket.on('leave', () => {
    const code = socket.data.room; if (!code) return;
    socket.leave(code); socket.data.room = null; broadcastPeers(code); emptyCheck(code);
  });

  socket.on('disconnect', () => {
    const code = socket.data.room; if (!code) return;
    broadcastPeers(code); emptyCheck(code);
  });
});

const PORT = process.env.PORT || 3000;
loadWall().catch(e => console.error('展示牆載入失敗', e.message)).finally(() => server.listen(PORT, () => console.log(`脆皮捏捏工坊 http://localhost:${PORT}${db ? '（展示牆存在 PostgreSQL）' : ''}`)));
