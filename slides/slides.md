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
layout: default
---

# 大綱

<div class="grid grid-cols-5 gap-4 mt-10">
  <div v-for="(t, i) in ['動機：脆皮捏捏是什麼', '原網站與參考 App', '改良了什麼', '功能展示', '系統架構', '網路傳輸設計', '環保優點', '開發困難與解法', 'Claude 給我的啟發', '使用技術與工具']" :key="i"
       class="card" v-click="i + 1">
    <div class="text-3xl font-black" style="color: var(--pink)">{{ String(i + 1).padStart(2, '0') }}</div>
    <div class="mt-1 font-bold text-lg">{{ t }}</div>
  </div>
</div>

---

# 動機：脆皮捏捏是什麼？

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

# 原網站：Paki Paki Squeeze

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

# 參考 App：Wax Cracking Squishy

<div class="grid grid-cols-12 gap-6 mt-4 items-center">
  <div class="col-span-3 flex justify-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1 }">
    <video src="/media/ref_app.mp4" poster="/media/ref_app_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  </div>
  <div class="col-span-3 flex justify-center" v-motion :initial="{ y: 60, opacity: 0 }" :enter="{ y: 0, opacity: 1, transition: { delay: 150 } }">
    <img src="/media/ref_app_shot.jpg" class="phone" />
  </div>
  <div class="col-span-6">

<v-clicks>

- 分成蠟球、Squishy、鍵帽等很多種虛擬捏捏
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

# 改良了什麼

| | Paki Paki Squeeze | Wax Cracking Squishy | **脆皮捏捏工坊** |
|---|---|---|---|
| 捏捏數量 | 每次自己做一顆 | 很多款 | <span v-mark.highlight.yellow="1">十幾種範例＋無限自己做</span> |
| 自己做 | 選形狀／一筆畫、裝飾少 | 只能上傳照片（付費） | <span v-mark.highlight.yellow="2">畫完還能拉一拉捏塑、彩繪、蠟可多層疊色（免費）</span> |
| 內餡／類型 | 固定 | 依款式 | <span v-mark.highlight.yellow="3">5 種內餡、可回收／捏爆型、加料、爆汁</span> |
| 照片 | ✗ | 付費 | <span v-mark.highlight.yellow="4">上傳照片自動去背，免費</span> |
| 多人 | ✗ | ✗ | <span v-mark.highlight.yellow="5">開房間，兩支手機一起捏同一顆</span> |
| 保存分享 | 加入我的物品 | 存在自己的收藏（My Wax Balls） | <span v-mark.highlight.yellow="6">展示牆：上傳、按讚、大家都看得到</span> |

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

# 自己做：五個步驟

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
<div class="flex flex-col items-center">
  <video src="/media/presets.mp4" poster="/media/presets_poster.jpg" class="phone" autoplay muted loop playsinline controls />
  <div class="text-sm muted mt-1">範例捏捏（按 🔊 開聲音）</div>
</div>
</div>

---

# 照片變捏捏 ＆ 展示牆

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

# 🌱 優點：環保又安心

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

# 系統架構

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

# 網路傳輸設計（1）：一起捏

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

# 一起捏：電腦 ＋ 手機同時捏同一顆

<div class="flex justify-center mt-2" v-motion :initial="{ scale: .9, opacity: 0 }" :enter="{ scale: 1, opacity: 1 }">
  <video src="/media/together.mp4" poster="/media/together_poster.jpg" class="wide" autoplay muted loop playsinline controls />
</div>

<div class="text-center text-base muted mt-2">左邊電腦捏、轉，右邊手機同步看到裂開、剝落、轉到背面（1.3 倍速）</div>

---

# 一起捏：資料怎麼傳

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

<div v-click class="card mt-4 text-base">🤔 為什麼兩種都用？　<b>REST</b> 適合「要存下來」的資料（作品）；<b>WebSocket</b> 適合「一直在變、要即時」的資料（手指位置）。</div>

---

# 開發困難（1）：手感與聲音

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">😵 捏起來不像真的</div><div class="dd">一格一格對照實體影片調參數：果凍要先延伸再破、破了要「漏氣」、太水潤就加阻尼</div></div>
  <div class="card diff" v-click><div class="dt">🔍 看錯影片裡的內容</div><div class="dd">以為果凍裡是冰晶，重看影片才發現是白色脆球包在透明果凍裡，整個重做</div></div>
  <div class="card diff" v-click><div class="dt">🔊 聲音太脆、水泡聲太多</div><div class="dd">改成悶悶的、壓著突然「喀」碎掉；黏黏的水泡聲降低頻率</div></div>
  <div class="card diff" v-click><div class="dt">🧱 黏土捏完會彈回去</div><div class="dd">捏爆型應該捏到怎樣就怎樣 → 黏土每一幀都把現在的形狀當成新的原形</div></div>
  <div class="card diff" v-click><div class="dt">🫧 奶油球捏不爆</div><div class="dd">扁的形狀從正面按，方向判斷不到 → 改用手指尖到球的距離</div></div>
  <div class="card diff" v-click><div class="dt">🧋 珍珠一捏就爆</div><div class="dd">黑糖珍珠應該 QQ → 改成彈簧＋阻尼，被擠開、壓扁再彈回來，加小音效</div></div>
</div>

---

# 開發困難（2）：外觀與繪圖

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🧵 表面有一條鋸齒接縫</div><div class="dd">貼圖靠 UV 在接縫被擠成一條 → 改用「方向」逐像素算座標</div></div>
  <div class="card diff" v-click><div class="dt">🕯️ 畫在蠟上的圖看不到又畫歪</div><div class="dd">透明蠟把顏色洗掉 → 改 shader 疊上去；畫的時候捏捏還在自轉 → 暫停自轉</div></div>
  <div class="card diff" v-click><div class="dt">🎨 第二層蠟把第一層蓋掉</div><div class="dd">每沾一次記一層顏色，像真的一樣一層層疊上去</div></div>
  <div class="card diff" v-click><div class="dt">🧈 BUTTER 字樣不見</div><div class="dd">蠟殼沒有 UV 座標 → 補上；後來改成字印在黃色本體上、外面包白色薄脆</div></div>
  <div class="card diff" v-click><div class="dt">🌫️ 混合花紋變太白</div><div class="dd">新版顏色混太多 → 退回上一版的大理石紋</div></div>
  <div class="card diff" v-click><div class="dt">🍮 布丁、馬卡龍醜，大福的紅色像血</div><div class="dd">布丁改上窄下寬＋焦糖往下流、馬卡龍加腰身裙邊、紅色改成粉紅草莓牛奶醬</div></div>
</div>

---

# 開發困難（3）：照片、爆汁、規則、改壞

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">📸 照片去背效果很差</div><div class="dd">改用顏色分群找背景＋分水嶺切割，再加魔術棒、筆刷讓人自己修；也可以選不去背</div></div>
  <div class="card diff" v-click><div class="dt">💦 爆汁不夠真</div><div class="dd">原本像蓋印章 → 改成在球面上算一攤果汁、噴出水珠、沿著表面往下流、濕亮亮</div></div>
  <div class="card diff" v-click><div class="dt">🔀 類型規則一直改</div><div class="dd">捏爆型＝黏土；自己做的類型由內餡決定，範例才能自己選可回收／捏爆</div></div>
  <div class="card diff" v-click><div class="dt">✨ 亮片放在看不到的地方</div><div class="dd">雪花、愛心亮片、奶油球只在透明果凍裡才出現；爆汁只給非果凍</div></div>
  <div class="card diff" v-click><div class="dt">💥 改一個地方整頁壞掉</div><div class="dd">變數重複宣告、註解吃掉括號 → 每次改完都用 Playwright 自動跑過所有範例</div></div>
  <div class="card diff" v-click><div class="dt">🧭 參數太多不知道怎麼調</div><div class="dd">每次只改一個地方，截圖前後對照再決定</div></div>
</div>

---

# 開發困難（4）：網路與部署

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🔑 推不上 GitHub</div><div class="dd">Claude 的 GitHub App 沒有新 repo 的權限 → 到設定裡授權</div></div>
  <div class="card diff" v-click><div class="dt">💾 展示牆作品會消失</div><div class="dd">Render 免費版重新部署、睡著重開檔案就不見 → 改存 PostgreSQL</div></div>
  <div class="card diff" v-click><div class="dt">🐢 朋友手機一起捏會卡</div><div class="dd">伺服器在美國約 200ms → 用 volatile 只送最新位置，對方做平滑＋預測</div></div>
  <div class="card diff" v-click><div class="dt">⏳ 免費資料庫 30 天到期</div><div class="dd">Render 的免費 PostgreSQL 會過期 → 報告後搬到永久免費的 Neon</div></div>
  <div class="card diff" v-click><div class="dt">📱 手機畫面太擠</div><div class="dd">另外做一套手機排版，按鈕列可以橫向滑</div></div>
  <div class="card diff" v-click><div class="dt">🚪 進了房間出不來</div><div class="dd">加「離開房間」按鈕，伺服器清掉房間裡的人</div></div>
</div>

---

# Claude 給我的啟發

<div class="grid grid-cols-2 gap-4 mt-5">
  <div class="card diff" v-click><div class="dt">🧪 用物理做，不要做假動畫</div><div class="dd">軟體物理（PBD）讓每一次捏的形狀都不一樣，換內餡只要換參數</div></div>
  <div class="card diff" v-click><div class="dt">🎵 聲音用合成的</div><div class="dd">不用錄音檔，聲音才能跟力道、蠟的層數、有沒有果凍連動</div></div>
  <div class="card diff" v-click><div class="dt">🔌 REST 和 WebSocket 分工</div><div class="dd">要存下來的（作品）用 REST，一直在變的（手指）用 Socket.IO</div></div>
  <div class="card diff" v-click><div class="dt">📦 網路塞住就丟掉舊的</div><div class="dd">volatile：手指位置只要最新的；晚進房間的人重播發生過的裂紋</div></div>
  <div class="card diff" v-click><div class="dt">🗄️ 免費主機的坑</div><div class="dd">檔案會消失要用資料庫；免費資料庫會過期，要先想好搬家</div></div>
  <div class="card diff" v-click><div class="dt">🤖 讓程式幫忙檢查</div><div class="dd">用 Playwright 自動截圖、跑過每一種範例，改壞馬上知道</div></div>
</div>

---

# 使用技術與工具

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
