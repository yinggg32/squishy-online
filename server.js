// 脆皮捏捏工坊 — 連線伺服器
// 只做三件事：管理房間、保存目前這顆捏捏的「配方」、轉送大家的按壓與碎裂事件。
// 物理模擬、畫面、聲音全部在各自的瀏覽器裡算，伺服器不需要知道捏捏長怎樣。
const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 4e6 }); // 配方裡可能有彩繪圖，放寬到 4MB

// ================= 展示牆 =================
// 大家的作品：縮圖 + 配方（拿配方就能在自己的瀏覽器重建同一顆捏捏）
// 存在 data/wall.json；有人放上新作品、按讚、刪除，就用 Socket.IO 廣播給所有開著展示牆的人
const fs = require('fs');
const crypto = require('crypto');
const WALL_FILE = path.join(__dirname, 'data', 'wall.json');
let wall = [];
try { wall = JSON.parse(fs.readFileSync(WALL_FILE, 'utf8')); } catch (e) { wall = []; }
let saveTimer = null;
function saveWall() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.mkdirSync(path.dirname(WALL_FILE), { recursive: true });
    fs.writeFile(WALL_FILE, JSON.stringify(wall), () => {});
  }, 500);
}
const meta = ({ id, name, by, t, likes, thumb }) => ({ id, name, by, t, likes, thumb });
const lastPost = new Map(); // 同一個 IP 10 秒內只能放一次，避免洗版
app.use('/api', express.json({ limit: '6mb' }));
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
  wall.unshift(it); if (wall.length > 300) wall.length = 300; saveWall();
  io.emit('wall:new', meta(it));
  res.json({ id: it.id, key: it.key });
});
app.post('/api/wall/:id/like', (req, res) => {
  const it = wall.find(x => x.id === req.params.id); if (!it) return res.status(404).end();
  it.likes++; saveWall(); io.emit('wall:like', { id: it.id, likes: it.likes }); res.json({ likes: it.likes });
});
app.delete('/api/wall/:id', (req, res) => {
  const i = wall.findIndex(x => x.id === req.params.id);
  if (i < 0) return res.status(404).end();
  if (!req.body || req.body.key !== wall[i].key) return res.status(403).json({ error: '只能刪掉自己的作品' });
  wall.splice(i, 1); saveWall(); io.emit('wall:del', { id: req.params.id }); res.json({ ok: true });
});

// 房號 → { recipe, events: [[事件, 資料], ...], timer }
const rooms = new Map();
const MAX_EVENTS = 2000;

function newCode() {
  let code;
  do { code = String(Math.floor(1000 + Math.random() * 9000)); } while (rooms.has(code));
  return code;
}
function broadcastPeers(code) {
  const ids = [...(io.sockets.adapter.rooms.get(code) || [])];
  io.to(code).emit('peers', { n: ids.length, ids });
}

io.on('connection', socket => {
  // 開房：帶著自己現在這顆捏捏的配方
  socket.on('create', (recipe, cb) => {
    const code = newCode();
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
    socket.join(code); socket.data.room = code;
    cb && cb({ recipe: room.recipe, events: room.events });
    broadcastPeers(code);
    console.log(`[${code}] 有人加入`);
  });

  // 換一顆新的捏捏：更新配方、清空事件，通知其他人
  socket.on('recipe', recipe => {
    const room = rooms.get(socket.data.room); if (!room) return;
    room.recipe = recipe; room.events = [];
    socket.to(socket.data.room).emit('recipe', recipe);
  });

  // 按壓：高頻、只轉送不保存
  socket.on('press', d => { if (socket.data.room) socket.to(socket.data.room).emit('press', { ...d, id: socket.id }); });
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

  socket.on('disconnect', () => {
    const code = socket.data.room; if (!code) return;
    broadcastPeers(code);
    const left = io.sockets.adapter.rooms.get(code);
    if (!left || left.size === 0) {
      const room = rooms.get(code);
      if (room) room.timer = setTimeout(() => { rooms.delete(code); console.log(`[${code}] 沒人了，關房`); }, 10 * 60 * 1000);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`脆皮捏捏工坊 http://localhost:${PORT}`));
