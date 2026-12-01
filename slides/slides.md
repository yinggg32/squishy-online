---
theme: default
title: 脆皮捏捏工坊
info: 網際網路應用 期末專題 — 改良 Paki Paki Squeeze
transition: slide-left
mdc: true
routerMode: hash
fonts:
  provider: none
---

<div class="h-full flex flex-col justify-center items-start pl-6">
  <div class="tag" v-motion :initial="{ y: -30, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">網際網路應用 · 期末專題</div>
  <div class="big mt-4" v-motion :initial="{ scale: .6, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 11 } }">
    脆皮捏捏工坊 <span class="inline-block animate-bounce">🫧</span>
  </div>
  <div class="text-xl mt-4 muted" v-motion :initial="{ x: -60, opacity: 0 }" :enter="{ x: 0, opacity: 1, transition: { delay: 300 } }">
    把「只能捏一顆」的網頁，變成能自己做、跟朋友一起捏的捏捏工坊
  </div>
  <div class="mt-10 text-sm muted">報告人：Yeh ｜ 2026 / 12 / 07</div>
</div>

<div class="abs-br m-10 flex gap-3">
  <Squish src="/img/p_bubble.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 500 } }" />
  <Squish src="/img/p_melon.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 650 } }" />
  <Squish src="/img/p_daifuku_juice.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 800 } }" />
</div>

<!--
開場：先請大家看右下角，這些都是網站裡可以捏的捏捏（滑鼠按住圖片也會被壓扁）。
-->

---
layout: default
---

# 大綱

<div class="grid grid-cols-3 gap-4 mt-8">
  <div v-for="(t, i) in ['動機：脆皮捏捏是什麼', '原網站與參考對象', '我們改良了什麼', '功能展示', '系統架構', '網路傳輸設計', '環保優點', '開發困難與解法', '使用技術與工具']" :key="i"
       class="card" v-click="i + 1">
    <div class="text-3xl font-black" style="color: var(--pink)">{{ String(i + 1).padStart(2, '0') }}</div>
    <div class="mt-1 font-bold">{{ t }}</div>
  </div>
</div>

---

# 動機：脆皮捏捏是什麼？

<div class="grid grid-cols-2 gap-8 mt-6">
<div>

<v-clicks>

- 外層沾**蠟**，捏下去「喀啦」一聲裂開，是近期很紅的紓壓小物 🫧
- 內餡有很多種：慢回彈、麻糬、黏土、果凍包脆球……
- 兩種玩法
  - **可回收型**：捏完蠟碎掉，可以重新沾蠟再玩
  - **捏爆型**：內餡是黏土，捏下去就跟碎片混成一團
- 但實體的：買一顆就只有一種口味，捏完蠟就碎光了

</v-clicks>

</div>
<div class="flex flex-col gap-3" v-motion :initial="{ x: 80, opacity: 0 }" :enter="{ x: 0, opacity: 1, transition: { delay: 200 } }">
  <Ph icon="🎬" label="實體脆皮捏捏影片 1（捏到裂開）" h="190px" />
  <Ph icon="🎬" label="實體脆皮捏捏影片 2（果凍包脆球）" h="190px" />
</div>
</div>

<!--
這裡播實體捏捏影片：先讓大家聽那個「喀啦」聲，後面再對照網站裡的聲音。
-->

---

# 原網站：Paki Paki Squeeze

<div class="grid grid-cols-5 gap-8 mt-6 items-center">
<div class="col-span-3">
  <Ph icon="🖥️" label="Paki Paki Squeeze 截圖／錄影" h="300px" />
  <div class="text-xs muted mt-2">https://ugstudio.ooo/shota-cooking/paki/</div>
</div>
<div class="col-span-2">

### 老師的要求：改良一個現有網頁 ＋ 要用到網路傳輸

<v-clicks>

- ✅ 捏起來有裂開的效果，很療癒
- ❌ 只有一顆，不能自己做
- ❌ 只能一個人玩、沒有任何網路功能
- ❌ 捏完就沒了，不能保存、分享

</v-clicks>

</div>
</div>

---

# 其他參考過的 App ／網頁

<div class="grid grid-cols-3 gap-5 mt-8">
  <div v-click="1" v-motion :initial="{ y: 40, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
    <Ph icon="📱" label="參考 App 1" h="230px" />
    <div class="mt-2 text-sm"><b>名稱：</b>＿＿＿＿　<b>參考了：</b>＿＿＿＿</div>
  </div>
  <div v-click="2">
    <Ph icon="📱" label="參考 App 2" h="230px" />
    <div class="mt-2 text-sm"><b>名稱：</b>＿＿＿＿　<b>參考了：</b>＿＿＿＿</div>
  </div>
  <div v-click="3">
    <Ph icon="🌐" label="參考網頁 3" h="230px" />
    <div class="mt-2 text-sm"><b>名稱：</b>＿＿＿＿　<b>參考了：</b>＿＿＿＿</div>
  </div>
</div>

<div v-click="4" class="mt-6 card text-sm">💡 我們從這些參考裡學到：＿＿＿＿（例如：裂紋的樣子、操作方式、分享的流程）</div>

---

# 我們改良了什麼

| | Paki Paki Squeeze | **脆皮捏捏工坊** |
|---|---|---|
| 捏捏數量 | 1 顆 | <span v-mark.highlight.yellow="1">十幾種範例＋無限自己做</span> |
| 自己做 | ✗ | <span v-mark.highlight.yellow="2">畫形狀 → 拉一拉 → 彩繪 → 沾蠟 → 捏</span> |
| 內餡／類型 | 固定 | <span v-mark.highlight.yellow="3">5 種內餡、可回收／捏爆型、加料、爆汁</span> |
| 照片 | ✗ | <span v-mark.highlight.yellow="4">上傳照片自動去背變捏捏</span> |
| 多人 | ✗ | <span v-mark.highlight.yellow="5">開房間，兩支手機一起捏同一顆</span> |
| 保存分享 | ✗ | <span v-mark.highlight.yellow="6">展示牆：上傳、按讚、刪除</span> |

---
layout: center
---

<div class="text-center">
  <div class="big" v-motion :initial="{ scale: 0 }" :enter="{ scale: 1, transition: { type: 'spring', stiffness: 300, damping: 9 } }">功能展示</div>
  <div class="mt-4 muted">十幾種範例，每一種的手感、聲音都不一樣</div>
</div>

<div class="flex justify-center gap-3 mt-10 flex-wrap">
  <Squish v-for="(k, i) in ['butter','melon','apple','lemon','mango','choco','ice','eggs','pudding','macaron','bubble','daifuku_juice']" :key="k"
          :src="`/img/p_${k}.png`" w="120px"
          v-motion :initial="{ y: 80, opacity: 0, rotate: -10 }" :enter="{ y: 0, opacity: 1, rotate: 0, transition: { delay: 80 * i } }" />
</div>

---

# 自己做：五個步驟

<div class="flex gap-3 mt-10">
  <div v-for="(s, i) in [['✏️','畫形狀','直接畫輪廓，或選圓形、愛心、貓咪…'],['🫳','拉一拉','手指拉表面，捏出凹凸'],['🎨','彩繪','選內餡、加料、在表面畫圖'],['🕯️','沾蠟','每沾一次疊一層顏色，還能在蠟上畫'],['🤏','捏','裂開、剝落、爆汁，可回收或捏爆']]" :key="i"
       class="card flex-1 text-center" v-click="i + 1">
    <div class="text-4xl">{{ s[0] }}</div>
    <div class="text-xs muted mt-1">STEP {{ i + 1 }}</div>
    <div class="font-black text-lg">{{ s[1] }}</div>
    <div class="text-xs mt-2">{{ s[2] }}</div>
  </div>
</div>

<div class="flex gap-6 mt-8 justify-center" v-click="6">
  <img src="/img/ui_diy3.png" class="h-44 rounded-xl shadow-lg" />
  <img src="/img/diy_juice.png" class="h-44 rounded-xl shadow-lg" />
  <Ph icon="🎬" label="自己做的操作錄影" h="176px" class="w-64" />
</div>

---

# 捏的手感：怎麼讓它「像真的」

<div class="grid grid-cols-2 gap-8 mt-6">
<div>

<v-clicks>

- **軟體物理（PBD）**：整顆是一堆點用彈簧連起來，每一幀算形變
- 每種內餡一組參數：彈性、阻尼、體積保持、回彈速度
  - 慢回彈：慢慢膨回來 · 麻糬：往下垂 · 黏土：捏了就不回去
- **蠟殼**：Voronoi 裂紋，壓力夠就裂開、剝落成碎片
- **聲音全部即時合成**（Web Audio），沒有用錄好的音檔
  - 脆度跟著蠟的層數變，果凍會把聲音悶住

</v-clicks>

</div>
<div class="flex flex-col gap-3 items-center">
  <Ph icon="🎬" label="捏碎的錄影（開聲音）" h="300px" class="w-full" />
</div>
</div>

---

# 照片變捏捏 ＆ 展示牆

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="card" v-click>

### 📸 照片變捏捏
- 上傳照片 → 自動找出主體去背
- 可以選要不要去背、用魔術棒／筆刷修邊
- 照片直接貼成捏捏的表面

<Ph icon="📸" label="照片變捏捏 示範截圖" h="150px" class="mt-3" />

</div>
<div class="card" v-click>

### 🖼️ 展示牆
- 做好的捏捏一鍵上傳，所有人都看得到
- 可以按讚、點開來捏別人做的
- 有新作品會**即時**跳出來（不用重新整理）

<Ph icon="🖼️" label="展示牆截圖" h="150px" class="mt-3" />

</div>
</div>

---

# 🌱 優點：很環保

<div class="grid grid-cols-2 gap-8 mt-6">
<div>

### 實體捏捏
<v-clicks>

- 蠟大多是**石蠟**（石油提煉），捏碎的蠟屑很難回收
- **捏爆型**捏一次就整顆報廢
- 想試新口味只能一直買，還有**包材和運送**
- 碎蠟、亮片掉到桌上、地上，清理也麻煩

</v-clicks>
</div>
<div>

### 脆皮捏捏工坊
<v-clicks>

- **零耗材**：不用蠟、不用塑膠、不用包裝
- **無限次捏**：按「再來一顆」就是新的一顆
- 先在網站上**試做、試口味**，真的喜歡再買，少買不需要的
- 分享靠展示牆和連結，不用寄實體

</v-clicks>
</div>
</div>

<div v-click class="mt-6 card text-center font-bold" style="background: #eafaf3; border-color: #bfeedd; color: #2f7d62">
  ♻️ 把「捏到碎掉」的樂趣留下來，把垃圾拿掉
</div>

---

# 系統架構

```mermaid {scale: 0.62}
flowchart LR
  subgraph C[瀏覽器（手機／電腦）]
    T[Three.js<br/>3D 捏捏＋軟體物理]
    A[Web Audio<br/>即時合成聲音]
    V[Canvas<br/>彩繪、照片去背]
  end
  subgraph S[Render 雲端主機（Node.js）]
    E[Express<br/>網頁＋REST API]
    IO[Socket.IO<br/>即時房間]
    DB[(PostgreSQL<br/>展示牆作品)]
  end
  C -- HTTPS：GET/POST /api/wall --> E
  C <-- WebSocket：一起捏、即時更新 --> IO
  E --> DB
  E -. 新作品／按讚 .-> IO
```

<div class="flex gap-2 justify-center mt-2">
  <span class="tag" v-click>前端：純 HTML＋JS，一個檔案</span>
  <span class="tag" v-click>後端：Express＋Socket.IO</span>
  <span class="tag" v-click>資料庫：PostgreSQL（沒設定時退回 JSON 檔）</span>
  <span class="tag" v-click>部署：GitHub → Render 自動部署</span>
</div>

---

# 網路傳輸設計（1）：一起捏

<div class="grid grid-cols-2 gap-8 mt-4">
<div>

<v-clicks>

- **房間**：`create` 建房 → 產生房號＋QR，朋友 `join` 加入，`leave` 離開
- **手指位置**：每一幀把按壓位置、力道送出去
  - 用 `volatile`：網路塞住時舊的直接丟掉，只送最新的
  - 對方收到後做**平滑＋預測**，看起來不會一頓一頓
- **裂開、剝落、壓爆**：用事件傳（`crack` / `chip` / `pearl`）
  - 伺服器會記下來，**晚進房間的人會重播**，兩邊看到的一樣
- **配方同步**：形狀、內餡、顏色一起傳，兩邊是同一顆

</v-clicks>

</div>
<div>

```mermaid {scale: 0.5}
sequenceDiagram
  participant A as 手機 A
  participant S as 伺服器
  participant B as 手機 B
  A->>S: create
  S-->>A: 房號 + QR
  B->>S: join(房號)
  S-->>B: 配方 + 已發生的裂紋
  loop 每一幀
    A-)S: press (volatile)
    S-)B: press
  end
  A->>S: crack
  S->>B: crack
```

</div>
</div>

---

# 網路傳輸設計（2）：展示牆 REST API

<div class="grid grid-cols-5 gap-6 mt-4">
<div class="col-span-3">

| 方法 | 路徑 | 做什麼 |
|---|---|---|
| `GET` | `/api/wall` | 取得所有作品 |
| `POST` | `/api/wall` | 上傳作品（配方＋縮圖） |
| `GET` | `/api/wall/:id` | 打開一個作品來捏 |
| `POST` | `/api/wall/:id/like` | 按讚 |
| `DELETE` | `/api/wall/:id` | 刪除（要有上傳時拿到的 key） |

</div>
<div class="col-span-2">
<v-clicks>

- 上傳有**頻率限制**：同一個 IP 10 秒一次
- 刪除用 **key**，只有上傳的人能刪
- 新作品／按讚／刪除透過 Socket.IO 廣播 → 大家的展示牆**即時更新**
- 存 **PostgreSQL**：免費主機重開機、重新部署作品也不會不見

</v-clicks>
</div>
</div>

<div v-click class="card mt-4 text-sm">🤔 為什麼兩種都用？　<b>REST</b> 適合「要存下來」的資料（作品）；<b>WebSocket</b> 適合「一直在變、要即時」的資料（手指位置）。</div>

---

# 開發困難與解法

<div class="grid grid-cols-2 gap-4 mt-4 text-sm">
  <div class="card" v-click><b>😵 捏起來不像真的</b><br/>一直對照實體影片調參數：果凍要先延伸再破、破了要「漏氣」、聲音要悶一點</div>
  <div class="card" v-click><b>🧵 貼圖有一條接縫</b><br/>改成用「方向」逐像素算貼圖座標，不靠 UV</div>
  <div class="card" v-click><b>🕯️ 透明的蠟把畫的圖洗掉</b><br/>改寫 shader：有畫的地方降低透明度，疊在蠟上</div>
  <div class="card" v-click><b>💾 免費主機重開，展示牆就清空</b><br/>Render 的檔案不會保存 → 改存 PostgreSQL</div>
  <div class="card" v-click><b>🐢 朋友手機一起捏會卡</b><br/>伺服器在美國約 200ms → 改用 volatile ＋ 平滑預測</div>
  <div class="card" v-click><b>📱 手機畫面太擠</b><br/>另外做一套手機排版，按鈕可以橫向滑</div>
</div>

---

# 使用技術與工具

<div class="grid grid-cols-3 gap-4 mt-6">
  <div class="card" v-click>
    <h3>🎨 前端</h3>
    <span class="tag">Three.js</span><span class="tag">WebGL Shader</span><span class="tag">Web Audio API</span><span class="tag">Canvas 2D</span><span class="tag">Socket.IO Client</span>
  </div>
  <div class="card" v-click>
    <h3>🖥️ 後端</h3>
    <span class="tag">Node.js</span><span class="tag">Express</span><span class="tag">Socket.IO</span><span class="tag">PostgreSQL（pg）</span>
  </div>
  <div class="card" v-click>
    <h3>☁️ 部署</h3>
    <span class="tag">GitHub</span><span class="tag">Render（Blueprint 自動部署）</span><span class="tag">Render PostgreSQL</span>
  </div>
  <div class="card" v-click>
    <h3>🧪 測試</h3>
    <span class="tag">Playwright 自動截圖</span><span class="tag">每種範例回歸測試</span><span class="tag">兩支手機實測</span>
  </div>
  <div class="card" v-click>
    <h3>🤖 AI 協作</h3>
    <span class="tag">Claude</span><div class="text-xs mt-2">我負責：構想、對照實體影片找問題、決定手感；AI 協助寫程式與除錯</div>
  </div>
  <div class="card" v-click>
    <h3>📊 簡報</h3>
    <span class="tag">Slidev</span><span class="tag">Mermaid 架構圖</span>
  </div>
</div>

---
layout: center
---

<div class="grid grid-cols-2 gap-16 items-center">
<div>
  <div class="big" v-motion :initial="{ x: -80, opacity: 0 }" :enter="{ x: 0, opacity: 1 }">現場示範 🤏</div>
  <div class="mt-6 text-lg">掃 QR，大家一起捏同一顆</div>
  <div class="mt-2 text-sm muted">squishy-online.onrender.com</div>
  <v-clicks>

  1. 範例：奶油條 → 果凍脆球 → 珍珠奶茶
  2. 自己做一顆，放上展示牆
  3. 開房間，請台下一起捏

  </v-clicks>
</div>
<img src="/img/qr.png" class="w-64 rounded-2xl shadow-xl" v-motion :initial="{ scale: .3, rotate: 20, opacity: 0 }" :enter="{ scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 10, delay: 200 } }" />
</div>

<!--
提醒：免費主機 15 分鐘沒人用會睡著，報告前 5 分鐘先打開網址叫醒它。
-->

---

# 限制與未來

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="card" v-click>

### 目前的限制
- 免費主機閒置會睡著，第一次打開要等一下
- 伺服器在美國，台灣連線有延遲
- 聲音只在自己手機播，不會傳給對方
- 沒有帳號系統，刪除靠 key

</div>
<div class="card" v-click>

### 之後可以做
- 換到亞洲機房、永久免費的資料庫（如 Neon）
- 加帳號、收藏、追蹤朋友
- 更多範例與內餡
- 把做好的捏捏匯出成實體訂製的參考圖

</div>
</div>

---
layout: center
---

<div class="text-center">
  <div class="big" v-motion :initial="{ scale: .5, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 250, damping: 8 } }">謝謝大家 🫧</div>
  <div class="mt-6 text-xl muted">Q & A</div>
  <div class="flex justify-center gap-4 mt-10">
    <Squish src="/img/p_ice.png" w="130px" />
    <Squish src="/img/p_pudding.png" w="130px" />
    <Squish src="/img/p_macaron.png" w="130px" />
    <Squish src="/img/p_eggs.png" w="130px" />
  </div>
</div>
