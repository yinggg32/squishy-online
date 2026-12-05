---
theme: default
title: 脆皮捏捏工坊
info: 網際網路應用 期末專題 — 改良 Paki Paki Squeeze
transition: slide-left
mdc: true
routerMode: hash
colorSchema: light
fonts:
  provider: none
---

<div class="h-full flex flex-col justify-center items-start pl-6">
  <div class="tag" v-motion :initial="{ y: -30, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">網際網路應用 · 期末專題</div>
  <div class="big mt-4" v-motion :initial="{ scale: .6, opacity: 0 }" :enter="{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 11 } }">
    脆皮捏捏工坊 <span class="inline-block animate-bounce">🫧</span>
  </div>
  <div class="text-xl mt-4 muted" v-motion :initial="{ x: -60, opacity: 0 }" :enter="{ x: 0, opacity: 1, transition: { delay: 300 } }">
    把一個人玩的捏捏網頁，變成能完整自己做、跟朋友一起捏的捏捏工坊
  </div>
  <div class="mt-10 text-lg muted">報告人：411277029 葉采瑩 ｜ 2026 / 12 / 07</div>
</div>

<div class="abs-br m-10 flex gap-3">
  <Squish src="img/p_bubble.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 500 } }" />
  <Squish src="img/p_melon.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 650 } }" />
  <Squish src="img/p_daifuku_juice.png" w="150px" v-motion :initial="{ y: 120, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 800 } }" />
</div>

<!--
開場：先請大家看右下角，這些都是網站裡可以捏的捏捏（滑鼠按住圖片也會被壓扁）。
-->

---

# 大綱

<div class="grid grid-cols-4 gap-4 mt-8">
  <div v-for="(t, i) in [['主題','脆皮捏捏工坊是什麼'],['動機與目的','生活經驗、文獻、其他應用缺點、特色'],['分析','使用者與網路需求、AI 模型比較、架構'],['材料與方法','電腦、測試裝置、AI 模型與工具'],['成品與產出流程','與 AI 的討論、Prompt、修正過程、完成度、展示'],['從 AI 學到的技巧','API、開源方案、Skill、資安建議'],['總結','與 AI 合作的好處與壞處']]" :key="i" class="card" v-click="i + 1">
    <div class="text-3xl font-black" style="color: var(--pink)">{{ String(i + 1).padStart(2, '0') }}</div>
    <div class="mt-1 font-black text-lg">{{ t[0] }}</div>
    <div class="text-base mt-1">{{ t[1] }}</div>
  </div>
</div>

---

# 主題：脆皮捏捏工坊

<div class="grid grid-cols-12 gap-8 mt-6 items-center">
<div class="col-span-7">

<div class="text-2xl font-bold leading-relaxed" v-click>改良網頁遊戲 Paki Paki Squeeze，做出一個<br/><span style="color:#d2457a">能完整自己做、還能跟朋友即時一起捏</span>的脆皮捏捏網站</div>

<div class="flex flex-wrap gap-2 mt-8" v-click>
  <span class="tag">🫧 3D 軟體物理</span><span class="tag">🔊 即時合成聲音</span><span class="tag">🎨 完整自己做</span><span class="tag">📸 照片變捏捏</span><span class="tag">🤝 多人即時同步</span><span class="tag">🖼️ 展示牆</span>
</div>

<div class="card mt-8 text-lg" v-click>🌐 squishy-online.onrender.com</div>

</div>
<div class="col-span-5 flex gap-3 justify-center">
  <Squish src="img/p_ice.png" w="150px" />
  <Squish src="img/p_bubble.png" w="150px" />
</div>
</div>

---

# 動機與目的（1）：生活經驗

<div class="grid grid-cols-12 gap-6 mt-4">
<div class="col-span-5">

<v-clicks>

- 外層沾**蠟**，捏下去「喀啦」一聲裂開，是近期很紅的紓壓小物 🫧
- 內餡有很多種：慢回彈、麻糬、黏土、果凍包脆球……
- 兩種玩法
  - **可回收型**：捏完蠟碎掉，可以重新沾蠟再玩
  - **捏爆型**：內餡是黏土，捏下去就跟碎片混成一團
- 但實體的：買一顆就只有一種口味，捏完蠟就碎光了

</v-clicks>

</div>
<div class="col-span-7 flex gap-3 items-start" v-motion :initial="{ x: 80, opacity: 0 }" :enter="{ x: 0, opacity: 1, transition: { delay: 200 } }">
  <video src="/media/real1.mp4" poster="/media/real1_poster.jpg" class="realv" autoplay muted loop playsinline controls />
  <video src="/media/real2.mp4" poster="/media/real2_poster.jpg" class="realv" autoplay muted loop playsinline controls />
  <video src="/media/real3.mp4" poster="/media/real3_poster.jpg" class="realv" autoplay muted loop playsinline controls />
</div>
</div>

<!--
這裡播實體捏捏影片：先讓大家聽那個「喀啦」聲，後面再對照網站裡的聲音。
-->

---

# 動機與目的（2）：文獻與報導

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="card diff" v-click><div class="dt">📰 脆皮捏捏爆紅，也引發浪費爭議</div><div class="dd">網路溫度計 DailyView（2026）：近 3 個月網路聲量破 2 萬筆；但「幾秒鐘就玩完」的一次性玩法，引發環保、消費浪費與健康安全疑慮。</div></div>
  <div class="card diff" v-click><div class="dt">🧪 丹麥環保署：12 款捏捏全部超標</div><div class="dd">Danish EPA（2018）因捏捏玩具「味道很重」而檢測，12 款都釋放高濃度有害物質（二甲基甲醯胺、苯乙烯、甲苯），全部下架。</div></div>
  <div class="card diff" v-click><div class="dt">🇪🇺 歐盟科學委員會跟進評估</div><div class="dd">EU SCHEER（2021）針對捏捏玩具釋放的有機化學物質提出毒理參考值，作為訂定限值的依據。</div></div>
  <div class="card diff" v-click><div class="dt">🧠 捏東西真的能紓壓嗎？</div><div class="dd">研究結果不一：有研究讓 51 位成人戴一週紓壓戒指，焦慮下降；但紓壓球對生理指標的效果並不一致 → 「好玩、療癒」本身就是價值。</div></div>
</div>

<div class="text-sm muted mt-3">來源：HK01／網路溫度計 DailyView（2026）· Danish EPA Survey No.165（2018）· EU SCHEER Opinion（2021）· UNC Persia（2023）</div>

---

# 動機與目的（3）：其他應用的缺點 — Paki Paki

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-3 flex flex-col items-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
    <video src="/media/paki.mp4" poster="/media/paki_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  </div>
  <div class="col-span-9">

### 三步驟：選形狀 → 用手指畫 → 浸蠟，然後捏到碎
<div class="text-sm muted">ugstudio.ooo/shota-cooking/paki</div>

<v-clicks>

- ✅ 裂開、碎片噴出來的效果很療癒，捏完還會**評分**
- ❌ 形狀只能選現成的，或**一筆畫成形**，畫完不能再捏塑
- ❌ **裝飾很少**：幾種顏色和貼紙，蠟只有 4 色、只能沾一次
- ❌ 只有一種內餡、一種捏法
- ❌ 只能一個人玩，沒有任何網路功能

</v-clicks>


  </div>
</div>

---

# 動機與目的（4）：其他應用的缺點 — 捏捏 App

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-3 flex justify-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
    <video src="/media/ref_app.mp4" poster="/media/ref_app_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  </div>
  <div class="col-span-3 flex justify-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 150 } }">
    <img src="/media/ref_app_shot.jpg" class="phone" />
  </div>
  <div class="col-span-6">

<v-clicks>

- **Wax Cracking Squishy**：分成蠟球、Squishy、鍵帽等很多種
- 雙指拉開、點一下就能敲裂，**裂紋很真實**
- 自己做：**只能上傳照片**，而且是**付費功能**
- 只能自己一個人玩，沒有跟朋友一起捏

</v-clicks>

<div v-click class="card mt-4 text-base">
💡 學到：裂紋和碎片的表現、上傳照片的玩法<br/>
✨ 我的不同：<b>從畫形狀到沾蠟的完整自己做、照片變捏捏都免費</b>，還能<b>開房間一起捏</b>
</div>

  </div>
</div>

---

# 動機與目的（5）：此應用之特色

| | Paki Paki Squeeze | Wax Cracking Squishy | **脆皮捏捏工坊** |
|---|---|---|---|
| 捏捏數量 | 每次自己做一顆 | 很多款 | <span v-mark.highlight.yellow="1">十幾種範例＋無限自己做</span> |
| 自己做 | 選形狀／一筆畫、裝飾少 | 只能上傳照片（付費） | <span v-mark.highlight.yellow="2">畫完還能拉一拉捏塑、彩繪、蠟可多層疊色（免費）</span> |
| 內餡／類型 | 固定 | 依款式 | <span v-mark.highlight.yellow="3">5 種內餡、可回收／捏爆型、加料、爆汁</span> |
| 照片 | ✗ | 付費 | <span v-mark.highlight.yellow="4">上傳照片自動去背，免費</span> |
| 多人 | ✗ | ✗ | <span v-mark.highlight.yellow="5">開房間，兩支手機一起捏同一顆</span> |
| 保存分享 | 加入我的物品 | 存在自己的收藏（My Wax Balls） | <span v-mark.highlight.yellow="6">展示牆：上傳、按讚、大家都看得到</span> |

---

# 動機與目的（6）：特色 — 環保又安心 🌱

<div class="grid grid-cols-2 gap-8 mt-6">
<div>

### 實體捏捏
<v-clicks>

- 蠟大多是**石蠟**（石油提煉），捏碎的蠟屑很難回收
- **捏爆型**捏一次就整顆報廢
- 想試新口味只能一直買，還有**包材和運送**
- 碎蠟、亮片掉到桌上、地上，清理也麻煩
- **很臭**：常有刺鼻的化學味，也有媒體提出**甲醛等化學物質**的健康疑慮

</v-clicks>
</div>
<div>

### 脆皮捏捏工坊
<v-clicks>

- **零耗材**：不用蠟、不用塑膠、不用包裝
- **無限次捏**：按「再來一顆」就是新的一顆
- 先在網站上**試做、試口味**，真的喜歡再買，少買不需要的
- 分享靠展示牆和連結，不用寄實體
- **沒有味道、不碰化學材料**，小朋友玩也安心

</v-clicks>
</div>
</div>

<div v-click class="mt-6 card text-center font-bold" style="background: #eafaf3; border-color: #bfeedd; color: #2f7d62">
  ♻️ 把「捏到碎掉」的樂趣留下來，把垃圾和臭味拿掉
</div>

---

# 分析（1）：使用者與網路需求

<div class="grid grid-cols-12 gap-5 mt-3">
<div class="col-span-5">

<v-clicks>

- **預計使用者**：課堂示範約 30～50 人同時打開網站；一個房間 2～5 人一起捏
- **伺服器**：Render 免費方案（美國），實測台灣來回延遲約 **136～156 ms**
- **穩定度策略**
  - 手指位置用 volatile，塞車就丟舊的
  - 裂紋用一般事件，**保證送達**、晚到的人重播
  - 斷線自動重連、重新加入房間

</v-clicks>

</div>
<div class="col-span-7" v-click>

| 傳的資料 | 頻率 | 方式 | 掉了會怎樣 |
|---|---|---|---|
| 手指位置、力道 | 每 33 ms（約 30 次／秒） | volatile | 沒關係，下一筆就來 |
| 視角角度 | 每 50 ms | volatile | 沒關係，放開時補送最後一筆 |
| 裂開、剝落 | 發生時 | 一般事件＋存在伺服器 | 不能掉，晚加入要重播 |
| 配方 | 開房、換捏捏時 | 一般事件 | 不能掉 |
| 展示牆作品 | 上傳時 | REST（HTTPS） | 存進資料庫 |

</div>
</div>

---

# 分析（2）：不同 AI 模型的比較

<div class="grid grid-cols-3 gap-4 mt-6">
  <div class="card" v-click>
    <h3>🤖 Claude（Anthropic）</h3>
    <div class="text-base mt-2">✅ 可以直接執行程式、開瀏覽器自動截圖測試、推上 GitHub<br/>✅ 長篇程式（單檔 2000 多行）也能持續修改<br/>⚠️ 看影片／圖片偶爾判斷錯，需要我指正</div>
  </div>
  <div class="card" v-click>
    <h3>🤖 ＿＿＿＿（待補）</h3>
    <div class="text-base mt-2">✅ ＿＿＿＿<br/>⚠️ ＿＿＿＿</div>
  </div>
  <div class="card" v-click>
    <h3>🤖 ＿＿＿＿（待補）</h3>
    <div class="text-base mt-2">✅ ＿＿＿＿<br/>⚠️ ＿＿＿＿</div>
  </div>
</div>

<div v-click class="card mt-6 text-lg text-center" style="background:#eafaf3;border-color:#bfeedd;color:#2f7d62">
  這個專題需要「寫程式 → 實際跑起來 → 截圖檢查 → 部署」一路做到底 → 選 <b>Claude</b> 當主力
</div>

---

# 分析（3）：系統架構

<div class="flex items-center gap-3 mt-6 arch">
  <div class="card col" v-click="1">
    <div class="ah">📱 瀏覽器（手機／電腦）</div>
    <div class="box">Three.js<br/><small>3D 捏捏＋軟體物理</small></div>
    <div class="box">Web Audio<br/><small>即時合成聲音</small></div>
    <div class="box">Canvas<br/><small>彩繪、照片去背</small></div>
  </div>
  <div class="flex flex-col gap-10" v-click="2">
    <div class="arrow">HTTPS（REST）<br/><b>GET / POST /api/wall</b><span>⟶</span></div>
    <div class="arrow ws">WebSocket（Socket.IO）<br/><b>一起捏、即時更新</b><span>⟷</span></div>
  </div>
  <div class="card col" v-click="3">
    <div class="ah">☁️ Render 雲端主機（Node.js）</div>
    <div class="box">Express<br/><small>網頁＋REST API</small></div>
    <div class="box">Socket.IO<br/><small>即時房間、廣播</small></div>
  </div>
  <div class="arrow" v-click="4">存作品<span>⟶</span></div>
  <div class="card col" v-click="4">
    <div class="ah">🗄️ 資料庫</div>
    <div class="box">PostgreSQL<br/><small>展示牆作品</small></div>
  </div>
</div>

<div class="flex gap-2 justify-center mt-2">
  <span class="tag" v-click="5">前端：純 HTML＋JS，一個檔案</span>
  <span class="tag" v-click="5">後端：Express＋Socket.IO</span>
  <span class="tag" v-click="6">資料庫：PostgreSQL（沒設定時退回 JSON 檔）</span>
  <span class="tag" v-click="6">部署：GitHub → Render 自動部署</span>
</div>

---

# 分析（4）：網路傳輸設計 — 一起捏

<div class="mt-6 text-xl">

<v-clicks>

- **房間**：`create` 建房 → 產生房號＋QR，朋友 `join` 加入，`leave` 離開
- **手指位置**：每一幀把按壓位置、力道送出去
  - 用 `volatile`：網路塞住時舊的直接丟掉，只送最新的
  - 對方收到後做**平滑＋預測**，看起來不會一頓一頓
- **裂開、剝落、壓爆**：用事件傳（`crack` / `chip` / `pearl`）
  - 伺服器會記下來，**晚進房間的人會重播**，兩邊看到的一樣
- **配方同步**：形狀、內餡、顏色一起傳，兩邊是同一顆
- **視角同步**：一方把捏捏轉到背面，另一方跟著轉；晚加入的人直接轉到最後的角度
- **聲音**：不傳音檔，只傳事件；對方手機用同一套合成器自己發出聲音

</v-clicks>

</div>

---

# 分析（5）：一起捏的資料怎麼傳

<div class="flex justify-center seq">

```mermaid {scale: 0.63}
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

---

# 分析（6）：展示牆 REST API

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

<div v-click class="card mt-4 text-base">🤔 為什麼兩種都用？　<b>REST</b> 適合「要存下來」的資料（作品）；<b>WebSocket</b> 適合「一直在變、要即時」的資料（手指位置）。</div>

---

# 材料與方法

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">💻 使用之電腦配備</div><div class="dd">＿＿＿＿（電腦型號、作業系統，待補）</div></div>
  <div class="card diff" v-click><div class="dt">📱 測試用之終端裝置</div><div class="dd">＿＿＿＿（手機型號，待補）＋ 電腦瀏覽器；兩台裝置同時連線測一起捏</div></div>
  <div class="card diff" v-click><div class="dt">🤖 使用之 AI 模型</div><div class="dd">Claude（Anthropic），以 AI agent 方式使用：能寫程式、執行、測試、部署</div></div>
  <div class="card diff" v-click><div class="dt">🧪 自動測試</div><div class="dd">Playwright 無頭瀏覽器：每次修改後自動跑過所有範例、截圖比對</div></div>
  <div class="card diff" v-click><div class="dt">☁️ 開發與部署</div><div class="dd">GitHub 版本控制 → Render 自動部署；PostgreSQL 資料庫</div></div>
  <div class="card diff" v-click><div class="dt">🎬 素材處理</div><div class="dd">ffmpeg 剪輯、加速、同步電腦與手機的錄影</div></div>
</div>

---

# 材料與方法：使用技術

<div class="grid grid-cols-3 gap-3 mt-3">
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
    <span class="tag">Claude</span><div class="text-sm mt-2">我負責構想、對照實體影片找問題、決定手感；Claude 協助寫程式與除錯</div>
  </div>
  <div class="card" v-click>
    <h3>📊 簡報</h3>
    <span class="tag">Slidev</span><span class="tag">Mermaid 架構圖</span>
  </div>
</div>

---

# 成品與產出流程（1）：怎麼跟 AI 合作

<div class="flex items-center gap-2 mt-10 text-center">
  <div v-for="(s, i) in [['💬','我提需求','用口語描述想要的感覺'],['🛠️','AI 實作','寫程式、跑起來'],['🧪','自動檢查','截圖、跑過所有範例'],['👀','我實測','手機捏、對照實體影片'],['🔁','指出問題','哪裡不像、哪裡醜'],['🚀','部署','推 GitHub、自動上線']]" :key="i" class="flex items-center gap-2" v-click="i + 1">
    <div class="card" style="width:112px;padding:10px 6px">
      <div class="text-3xl">{{ s[0] }}</div>
      <div class="font-black text-lg mt-1">{{ s[1] }}</div>
      <div class="text-sm mt-1">{{ s[2] }}</div>
    </div>
    <div v-if="i < 5" class="text-2xl" style="color:#ff7aa8">→</div>
  </div>
</div>

<div v-click="7" class="card mt-10 text-lg text-center">🔁 「實測 → 指出問題 → 修正」這個循環跑了<b>好幾十次</b>；每一次修改我都會先存一個版本（v17～v64），不滿意可以退回</div>

---

# 成品與產出流程（2）：Prompt 與修正紀錄

| 我的 Prompt（原話） | AI 第一次的產出 | 我要求修正 → 結果 |
|---|---|---|
| 「裡面並不是冰晶你有沒有好好分析」 | 把果凍脆球做成冰晶 | 要它重新逐格看影片 → 改成白色脆球包在透明果凍裡 |
| 「感覺這個球聲音有點太脆了？」「他應該是壓著突然碎掉」 | 聲音清脆、一碰就碎 | 改成悶悶的、壓到一個程度才突然碎 |
| 「捏爆型捏到怎樣就怎樣不要復原」 | 黏土捏完會慢慢彈回去 | 黏土每一幀把現在形狀當新原形，捏了就不回去 |
| 「混合的樣子上次版比較美」 | 新版混色太白 | 退回上一版的大理石紋 |
| 「我覺得果凍還是有一咪咪有點太水潤」 | 果凍晃動太多 | 加阻尼，回彈慢一點但深度不變 |

<div class="text-sm muted mt-2">原話照我打給 AI 的內容，沒有修飾</div>

---

# 成品與產出流程（3）：Prompt 與修正紀錄

| 我的 Prompt（原話） | AI 第一次的產出 | 我要求修正 → 結果 |
|---|---|---|
| 「你不覺得焦糖布丁和馬卡龍有點醜嗎」 | 布丁像圓柱、馬卡龍像扁球 | 布丁改上窄下寬＋焦糖流下，馬卡龍加腰身和裙邊 |
| 「草莓大福紅色好像有點可怕」 | 爆汁是深紅色，像血 | 改成粉紅色草莓牛奶醬 |
| 「我覺得你報汁做得不夠好」 | 果汁像蓋印章、會被切直線 | 改成在球面上計算、噴水珠、沿表面往下流 |
| 「一起捏的時候一方轉背面，朋友還是不會一起轉」 | 只同步手指，沒同步視角 | 加視角同步；第一次修完手機沒更新 → 再加版本號＋禁止快取 |
| 「手機畫面會很擠」 | 只有電腦版排版 | 另做手機版排版，按鈕可橫向滑 |

<div class="text-sm muted mt-2">AI 說「修好了」不代表真的好了 → 每次都要自己在手機上實測</div>

---

# 修正過程：開發困難（1）：手感與聲音

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">😵 捏起來不像真的</div><div class="dd">一格一格對照實體影片調參數：果凍要先延伸再破、破了要「漏氣」、太水潤就加阻尼</div></div>
  <div class="card diff" v-click><div class="dt">🔍 看錯影片裡的內容</div><div class="dd">以為果凍裡是冰晶，重看影片才發現是白色脆球包在透明果凍裡，整個重做</div></div>
  <div class="card diff" v-click><div class="dt">🔊 聲音太脆、水泡聲太多</div><div class="dd">改成悶悶的、壓著突然「喀」碎掉；黏黏的水泡聲降低頻率</div></div>
  <div class="card diff" v-click><div class="dt">🧱 黏土捏完會彈回去</div><div class="dd">捏爆型應該捏到怎樣就怎樣 → 黏土每一幀都把現在的形狀當成新的原形</div></div>
  <div class="card diff" v-click><div class="dt">🫧 奶油球捏不爆</div><div class="dd">扁的形狀從正面按，方向判斷不到 → 改用手指尖到球的距離</div></div>
  <div class="card diff" v-click><div class="dt">🧋 珍珠一捏就爆</div><div class="dd">黑糖珍珠應該 QQ → 改成彈簧＋阻尼，被擠開、壓扁再彈回來，加小音效</div></div>
</div>

---

# 修正過程：開發困難（2）：外觀與繪圖

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🧵 表面有一條鋸齒接縫</div><div class="dd">貼圖靠 UV 在接縫被擠成一條 → 改用「方向」逐像素算座標</div></div>
  <div class="card diff" v-click><div class="dt">🕯️ 畫在蠟上的圖看不到又畫歪</div><div class="dd">透明蠟把顏色洗掉 → 改 shader 疊上去；畫的時候捏捏還在自轉 → 暫停自轉</div></div>
  <div class="card diff" v-click><div class="dt">🎨 第二層蠟把第一層蓋掉</div><div class="dd">每沾一次記一層顏色，像真的一樣一層層疊上去</div></div>
  <div class="card diff" v-click><div class="dt">🧈 BUTTER 字樣不見</div><div class="dd">蠟殼沒有 UV 座標 → 補上；後來改成字印在黃色本體上、外面包白色薄脆</div></div>
  <div class="card diff" v-click><div class="dt">🌫️ 混合花紋變太白</div><div class="dd">新版顏色混太多 → 退回上一版的大理石紋</div></div>
  <div class="card diff" v-click><div class="dt">🍮 布丁、馬卡龍醜，大福的紅色像血</div><div class="dd">布丁改上窄下寬＋焦糖往下流、馬卡龍加腰身裙邊、紅色改成粉紅草莓牛奶醬</div></div>
</div>

---

# 修正過程：開發困難（3）：照片、爆汁、規則、改壞

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">📸 照片去背效果很差</div><div class="dd">改用顏色分群找背景＋分水嶺切割，再加魔術棒、筆刷讓人自己修；也可以選不去背</div></div>
  <div class="card diff" v-click><div class="dt">💦 爆汁不夠真</div><div class="dd">原本像蓋印章 → 改成在球面上算一攤果汁、噴出水珠、沿著表面往下流、濕亮亮</div></div>
  <div class="card diff" v-click><div class="dt">🔀 類型規則一直改</div><div class="dd">捏爆型＝黏土；自己做的類型由內餡決定，範例才能自己選可回收／捏爆</div></div>
  <div class="card diff" v-click><div class="dt">✨ 亮片放在看不到的地方</div><div class="dd">雪花、愛心亮片、奶油球只在透明果凍裡才出現；爆汁只給非果凍</div></div>
  <div class="card diff" v-click><div class="dt">💥 改一個地方整頁壞掉</div><div class="dd">變數重複宣告、註解吃掉括號 → 每次改完都用 Playwright 自動跑過所有範例</div></div>
  <div class="card diff" v-click><div class="dt">🧭 參數太多不知道怎麼調</div><div class="dd">每次只改一個地方，截圖前後對照再決定</div></div>
</div>

---

# 修正過程：開發困難（4）：網路與部署

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🔑 推不上 GitHub</div><div class="dd">Claude 的 GitHub App 沒有新 repo 的權限 → 到設定裡授權</div></div>
  <div class="card diff" v-click><div class="dt">💾 展示牆作品會消失</div><div class="dd">Render 免費版重新部署、睡著重開檔案就不見 → 改存 PostgreSQL</div></div>
  <div class="card diff" v-click><div class="dt">🐢 朋友手機一起捏會卡</div><div class="dd">伺服器在美國約 200ms → 用 volatile 只送最新位置，對方做平滑＋預測</div></div>
  <div class="card diff" v-click><div class="dt">⏳ 免費資料庫 30 天到期</div><div class="dd">Render 的免費 PostgreSQL 會過期 → 報告後搬到永久免費的 Neon</div></div>
  <div class="card diff" v-click><div class="dt">📱 手機畫面太擠</div><div class="dd">另外做一套手機排版，按鈕列可以橫向滑</div></div>
  <div class="card diff" v-click><div class="dt">🚪 進了房間出不來</div><div class="dd">加「離開房間」按鈕，伺服器清掉房間裡的人</div></div>
</div>

---

# 成品與產出流程（4）：成品完成度

<div class="grid grid-cols-2 gap-6 mt-4">
<div class="card" v-click>

### ✅ 已完成
- 12 種範例捏捏，各有不同手感與聲音
- 自己做五步驟：畫形狀 → 拉一拉 → 彩繪 → 沾蠟 → 捏
- 5 種內餡、可回收／捏爆型、加料、爆汁
- 照片變捏捏（自動去背＋手動修邊）
- 一起捏：手指、裂紋、視角、聲音同步
- 展示牆：上傳、按讚、刪除、即時更新
- 手機版排版、雲端部署

</div>
<div class="card" v-click>

### 🔧 還可以更好
- 伺服器在美國，台灣有延遲
- 免費主機閒置會睡著
- 沒有帳號系統
- 免費資料庫 30 天到期，要搬家

<div class="mt-6 text-center">
  <div class="text-sm muted">原本規劃的功能</div>
  <div class="big" style="color:#d2457a">全部完成</div>
</div>

</div>
</div>

---
layout: center
---

<div class="text-center">
  <div class="big" v-motion :initial="{ scale: 0 }" :enter="{ scale: 1, transition: { type: 'spring', stiffness: 300, damping: 9 } }">功能展示</div>
  <div class="mt-4 muted">十幾種範例，每一種的手感、聲音都不一樣</div>
</div>

<div class="flex justify-center gap-3 mt-10 flex-wrap">
  <Squish v-for="(k, i) in ['butter','melon','apple','lemon','mango','choco','ice','eggs','pudding','macaron','bubble','daifuku_juice']" :key="k"
          :src="`img/p_${k}.png`" w="120px"
          v-motion :initial="{ y: 80, opacity: 0, rotate: -10 }" :enter="{ y: 0, opacity: 1, rotate: 0, transition: { delay: 80 * i } }" />
</div>

---

# 成品特色展示：自己做五個步驟

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
<div class="col-span-8 grid grid-cols-2 gap-3">
  <div v-for="(s, i) in [['✏️','畫形狀','直接畫輪廓，或選圓形、愛心、貓咪…'],['🫳','拉一拉','手指拉表面，捏出凹凸'],['🎨','彩繪','選內餡、加料、在表面畫圖'],['🕯️','沾蠟','每沾一次疊一層顏色，還能在蠟上畫'],['🤏','捏','裂開、剝落、爆汁，可回收或捏爆']]" :key="i"
       class="card flex items-center gap-3 py-2" v-click="i + 1">
    <div class="text-3xl">{{ s[0] }}</div>
    <div><div class="font-black text-lg">STEP {{ i + 1 }}　{{ s[1] }}</div><div class="text-base">{{ s[2] }}</div></div>
  </div>
</div>
<div class="col-span-4 flex flex-col items-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
  <video src="/media/diy.mp4" poster="/media/diy_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  <div class="text-sm muted mt-1">示範：自己畫一隻百變怪（2.5 倍速）</div>
</div>
</div>

---

# 成品特色展示：捏的手感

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
<div class="flex flex-col items-center">
  <video src="/media/presets.mp4" poster="/media/presets_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  <div class="text-sm muted mt-1">範例捏捏（按 🔊 開聲音）</div>
</div>
</div>

---

# 成品特色展示：照片變捏捏 ＆ 展示牆

<div class="grid grid-cols-2 gap-6 mt-4">
<div class="card flex gap-4 items-center" v-click>
  <video src="/media/photo.mp4" poster="/media/photo_poster.jpg" class="phone sm" autoplay muted loop playsinline controls />
<div>

### 📸 照片變捏捏
- 上傳照片 → 自動找出主體去背
- 可以選要不要去背、用魔術棒／筆刷修邊
- 照片直接貼成捏捏的表面

</div>
</div>
<div class="card flex gap-4 items-center" v-click>
  <video src="/media/wall.mp4" poster="/media/wall_poster.jpg" class="phone sm" autoplay muted loop playsinline controls />
<div>

### 🖼️ 展示牆
- 做好的捏捏一鍵上傳，大家都看得到
- 可以按讚、**點開來捏別人做的**
- 有新作品會**即時**跳出來

</div>
</div>
</div>

---

# 成品特色展示：電腦 ＋ 手機一起捏

<div class="flex justify-center mt-2" v-motion :initial="{ scale: .9, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }">
  <video src="/media/together.mp4" poster="/media/together_poster.jpg" class="wide" autoplay muted loop playsinline controls />
</div>

<div class="text-center text-base muted mt-2">左邊電腦捏、轉，右邊手機同步看到裂開、剝落、轉到背面（1.3 倍速）</div>

---
layout: center
---

<div class="flex flex-col items-center text-center">
  <div class="big" v-motion :initial="{ y: -40, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">脆皮捏捏工坊 🫧</div>
  <img src="/img/qr.png" class="w-72 rounded-2xl shadow-xl mt-8" v-motion :initial="{ scale: .3, rotate: 20, opacity: 0 }" :enter="{ scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 10, delay: 200 } }" />
  <div class="mt-6 text-3xl font-bold" style="color:#d2457a">squishy-online.onrender.com</div>
</div>

<!--
提醒：免費主機 15 分鐘沒人用會睡著，報告前 5 分鐘先打開網址叫醒它。
-->

---

# 從 AI 學到的技巧

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🔌 我原本不會的 API</div><div class="dd">Web Audio API（即時合成聲音）、Vibration API（手機震動）、WebGL Shader 改寫（onBeforeCompile）、Socket.IO 的 volatile 傳送</div></div>
  <div class="card diff" v-click><div class="dt">📦 開源方案</div><div class="dd">Three.js、Socket.IO、Express、node-postgres、Playwright（自動測試）、ffmpeg（剪影片）、Slidev（這份簡報）、Mermaid</div></div>
  <div class="card diff" v-click><div class="dt">🧮 演算法</div><div class="dd">PBD 軟體物理、Voronoi 裂紋、分水嶺演算法去背、k-means 顏色分群、交叉相關對齊兩支影片</div></div>
  <div class="card diff" v-click><div class="dt">🔒 資安建議</div><div class="dd">上傳頻率限制（同 IP 10 秒一次）、刪除要 key、檢查收到的數值（isFinite）、限制請求大小、資料庫密碼放環境變數不寫進程式</div></div>
  <div class="card diff" v-click><div class="dt">☁️ 部署知識</div><div class="dd">免費主機檔案會消失 → 用資料庫；Render Blueprint 一鍵部署；GitHub Pages 放簡報</div></div>
  <div class="card diff" v-click><div class="dt">🧪 工作方法</div><div class="dd">每次修改先存版本、自動回歸測試、把問題講具體（「太水潤」「像血」）AI 才改得準</div></div>
</div>

---

# 總結：與 AI 合作的心得

<div class="grid grid-cols-2 gap-6 mt-4">
<div class="card" v-click style="background:#eafaf3;border-color:#bfeedd">

### 👍 好處
- **速度快**：一個人兩週做出原本要一個團隊做的功能
- **學到很多**：AI 會提出我不知道的 API 和做法
- **做到一半能隨時改方向**：想法變了，馬上試新版本
- **自動測試**：AI 幫我截圖檢查，改壞馬上知道

</div>
<div class="card" v-click style="background:#fff1f5">

### 👎 壞處
- **判斷「像不像、好不好看」不準**：把脆球看成冰晶、紅色做得像血
- **說修好了不一定真的好**：視角同步、簡報破圖都要我發現
- **要講很具體**：「不好看」不夠，要說哪裡、怎麼不好
- **容易依賴**：程式很長，要花時間才看得懂 AI 寫的部分

</div>
</div>

<div v-click class="card mt-4 text-center text-lg font-bold">AI 負責「做得出來」，我負責「做得對、做得好」</div>

---

# 限制與未來

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="card" v-click>

### 目前的限制
- 免費主機閒置會睡著，第一次打開要等一下
- 伺服器在美國，台灣連線有延遲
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
    <Squish src="img/p_ice.png" w="130px" />
    <Squish src="img/p_pudding.png" w="130px" />
    <Squish src="img/p_macaron.png" w="130px" />
    <Squish src="img/p_eggs.png" w="130px" />
  </div>
</div>
