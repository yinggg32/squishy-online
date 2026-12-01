# 脆皮捏捏工坊 — 期末報告簡報（Slidev）

```bash
cd slides
npm install
npx slidev          # 開啟簡報（按 → 下一步動畫，按 o 看總覽）
npx slidev build    # 輸出靜態網頁到 dist/
```

- 素材放 `public/media/`，把 `slides.md` 裡的 `<Ph ... />` 換成 `<img src="/media/xxx.jpg">` 或 `<video src="/media/xxx.mp4" controls>`
- 備註（講稿）寫在每頁最後的 `<!-- -->` 裡，簡報者模式看得到
