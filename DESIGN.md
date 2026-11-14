# DESIGN.md — 苗林行 B2B 採購平台

> 這份文件定義平台的視覺規範，給 AI coding agent 讀取以產出風格一致的 UI。
> 參考來源：[苗林行官網](https://miaolin.global/zh-TW) 的暖棕金精品食材美學。

---

## 1. Visual Theme & Atmosphere

**精品食材美學（Artisanal Food Warmth）**

- **精神**：「選用好食材是一種信仰」——專業、溫度、可信賴的 B2B 夥伴，而非冷冰冰的大型電商
- **氛圍**：暖色、精品感、留白、食品美學；介面要像一本高級食材目錄，而不是 Amazon
- **密度**：中等偏寬鬆。B2B 採購人員每天使用，要讓資訊密但不擁擠
- **情緒**：專業 > 活潑；穩重 > 科技；溫潤 > 冷峻

**Design DNA**
- **暖棕主幹**（深烘焙感）+ **品牌金點綴**（奶油、蜂蜜感）+ **珊瑚橘 CTA**（熱度、行動感）
- 圓角偏大（`rounded-xl` / `rounded-2xl`），避免銳利的 B2C 工具感
- 襯線字用於 Logo 與重點標題、無襯線用於 UI 與內文

---

## 2. Color Palette & Roles

### 主色系（Brand Primary — 深烘焙棕）

| Token | Hex | 用途 |
|-------|-----|------|
| `primary` | `#3D2B1F` | 主文字、導覽列、Logo、主按鈕底色 |
| `primary-light` | `#5A3E2B` | Hover 狀態、次要表面 |
| `primary-dark` | `#231815` | Pressed 狀態、footer 深色區（取自官網） |
| `primary-deepest` | `#391507` | 影像遮罩、最深層表面（取自官網） |

### 強調色（Accent — 品牌金）

| Token | Hex | 用途 |
|-------|-----|------|
| `accent` | `#C49A2B` | 次要按鈕、標籤、icon 點綴、庫存緊張提醒 |
| `accent-deep` | `#AB9013` | Hover / 深色底上的金（取自官網） |
| `accent-muted` | `#BBA53F` | 大面積金色用途、分隔裝飾（取自官網） |
| `accent-light` | `#F0D98B` | 背景色塊、選中狀態 |

### CTA 強調色（Signature — 珊瑚橘） ★

| Token | Hex | 用途 |
|-------|-----|------|
| `cta` | `#EE7642` | 關鍵行動按鈕（加入購物車、立即下單）、限時促銷標籤、熱度指標 |

> **這是苗林官網最鮮明的視覺記憶點，謹慎使用、只用在最重要的行動上。** 一個頁面不超過 2 處。

### 中性色（Neutrals — 暖米底）

| Token | Hex | 用途 |
|-------|-----|------|
| `warm` | `#F5EFE6` | 主頁面背景（比純白有溫度） |
| `warm-dark` | `#E8DDD0` | 卡片邊界、分隔線 |
| `canvas` | `#FAF7F2` | Body 底色（最淺） |
| `surface` | `#FFFFFF` | 卡片、輸入框、對話框背景 |
| `neutral-500` | `#8D9094` | 次要文字（取自官網） |
| `neutral-300` | `#D9D9D9` | 分隔線、placeholder（取自官網） |

### 功能色（Semantic）

| Token | Hex | 用途 |
|-------|-----|------|
| `success` | `#16A34A` | 有貨、已送達、成功訊息 |
| `danger` | `#DC2626` | 缺貨、錯誤、刪除、購物車徽章 |
| `warning` | `#C49A2B` | 庫存緊張（復用 accent，避免過多色相） |
| `info` | `#2563EB` | 處理中、配送中（溫層-冷藏） |

### 訂單狀態色

| 狀態 | Bg | Text |
|------|-----|------|
| 待確認 pending | `#FEF3C7` | `#92400E` |
| 處理中 processing | `#DBEAFE` | `#1E40AF` |
| 已出貨 shipped | `#EDE9FE` | `#5B21B6` |
| 已送達 delivered | `#D1FAE5` | `#065F46` |
| 已取消 cancelled | `#FEE2E2` | `#991B1B` |

### 溫層標籤色

| 溫層 | Bg | Text | Icon |
|------|-----|------|------|
| 常溫 room | `#FEF3C7` amber-100 | `#92400E` | 🌡️ |
| 冷藏 cold | `#DBEAFE` blue-100 | `#1E40AF` | ❄️ |
| 冷凍 frozen | `#E0E7FF` indigo-100 | `#3730A3` | 🧊 |

---

## 3. Typography Rules

### 字體家族

```css
--font-display: "Playfair Display", "Noto Serif TC", Georgia, serif;   /* 標題、Logo、章節 */
--font-sans:    "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;  /* UI、內文 */
--font-mono:    "JetBrains Mono", "SF Mono", Menlo, monospace;         /* 價格、品號、規格 */
```

> **原則**：中英文混排時，標題可用襯線（呼應食材質感），UI 保持無襯線（清晰易讀），**數字與品號用等寬字體**（對帳、規格易辨識）。

### Type Scale

| Role | Size | Weight | Font | 用途 |
|------|------|--------|------|------|
| Display | 48px / 3rem | 600 | display | 首頁主 hero 標題 |
| H1 | 32px / 2rem | 700 | sans | 頁面標題 |
| H2 | 24px / 1.5rem | 600 | sans | 區段標題 |
| H3 | 20px / 1.25rem | 600 | sans | 卡片標題、商品名 |
| Body-lg | 16px / 1rem | 400 | sans | 主要內文 |
| Body | 14px / 0.875rem | 400 | sans | UI 標準文字 |
| Caption | 12px / 0.75rem | 400 | sans | 輔助資訊、標籤 |
| Price | 20px | 700 | mono | 合約價（突出） |
| Price-crossed | 14px | 400 | mono | 定價（劃掉） |
| SKU | 12px | 500 | mono | 品號、批號 |

**行高**：UI 1.4 / 內文 1.6 / 標題 1.2
**字距**：中文 0 / 英文大寫標題 `tracking-wide` (0.05em)

---

## 4. Component Stylings

### Buttons

**Primary CTA**（加入購物車、立即下單）
```
bg: #EE7642 (cta)
text: #FFFFFF
padding: 12px 24px
radius: 10px
font-weight: 600
hover: bg #D8642F, shadow-md
pressed: bg #C05528
disabled: bg #E8DDD0, text #8D9094
```

**Secondary**（瀏覽商品、查看訂單）
```
bg: #3D2B1F (primary)
text: #FFFFFF
hover: bg #5A3E2B
```

**Ghost / Tertiary**（取消、上一步）
```
bg: transparent
text: #3D2B1F
border: 1px solid #E8DDD0
hover: bg #F5EFE6
```

**Text link**
```
color: #3D2B1F
hover: color #C49A2B, underline
```

### Product Card

```
bg: #FFFFFF
border: 1px solid #E8DDD0
radius: 16px
padding: 16px
shadow: 0 1px 2px rgba(61,43,31,0.04)
hover: shadow 0 8px 24px rgba(61,43,31,0.08), translate-y -2px
```
- 商品圖：`aspect-ratio 4/3`, `object-cover`, `rounded-lg`
- 品牌名：12px / uppercase / tracking-wide / #8D9094
- 商品名：16px / 600 / 最多 2 行 / line-clamp-2
- 規格：12px / mono / #8D9094
- 合約價：20px / 700 / mono / #3D2B1F（主視覺）
- 定價：14px / mono / #8D9094 / line-through（旁邊淡化）
- 標籤：徽章樣式（暢銷、精選、AOP 認證）
- 庫存狀態：左下角 dot + 文字
- 加入購物車按鈕：卡片底部全寬，cta 色

### Input

```
bg: #FFFFFF
border: 1px solid #D9D9D9
radius: 10px
padding: 10px 14px
focus: border #3D2B1F, ring 2px rgba(61,43,31,0.08)
```

### Search Bar（Header）

- 左輸入 + 右按鈕一體設計（rounded-l / rounded-r）
- 按鈕底色 `primary`，hover `primary-light`
- Placeholder：「搜尋商品名稱、品牌、品號...」

### Navigation

**Top header**
- 白色背景 + `shadow-sm`（sticky）
- Logo 左、搜尋中、功能圖示右（收藏、購物車、帳戶）
- 二層 nav（首頁 / 商品目錄 / 訂單 / 收藏），active 狀態底線 `primary`

**Announcement bar**（最上方一條）
- bg: `primary` / 文字白 / 12–14px
- 用於促銷、公告（例：「春季烘焙季 9 折」）

**Mobile bottom nav**（手機專用）
- fixed bottom, bg: white, border-t
- 5 個圖示（首頁/商品/購物車/訂單/收藏）
- Active 色 `primary`、inactive `neutral-500`

### Badge / Tag

- 標籤（暢銷、精選）：`accent-light` 底 / `primary-dark` 文字 / 4px padding / rounded-full
- 限時特惠：`cta` 底 / 白字 / 微動畫（subtle pulse）
- 庫存緊張：`accent` 底 / white / rounded-md
- 缺貨：`danger` 底 / white

### Modal / Dialog

- radius: 20px
- bg: #FFFFFF
- overlay: rgba(35,24,21,0.5)
- shadow: 0 24px 48px rgba(61,43,31,0.18)

---

## 5. Layout Principles

### Spacing Scale（Tailwind 對應）

```
0.5 = 2px   |  1 = 4px    |  2 = 8px
3   = 12px  |  4 = 16px   |  6 = 24px
8   = 32px  |  12 = 48px  |  16 = 64px
```

### Grid

- **Desktop**: `max-w-7xl` (1280px) 置中 + `px-4`
- **卡片網格**：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- **列表/詳情**：左 2/3 內容 + 右 1/3 側欄（訂單摘要、規格表）

### Whitespace

- 區塊間距：手機 `space-y-6` / 桌機 `space-y-8`
- 卡片內部：`p-4` ~ `p-6`
- 標題下方：`mb-4` ~ `mb-6`
- **官網美學：大量留白，不要塞滿**

---

## 6. Depth & Elevation

### Shadow System

| Level | Shadow | 用途 |
|-------|--------|------|
| `shadow-none` | — | Flat UI, 分隔用邊框 |
| `shadow-sm` | `0 1px 2px rgba(61,43,31,0.04)` | 卡片 rest |
| `shadow-md` | `0 4px 12px rgba(61,43,31,0.06)` | Dropdown、Hover 卡片 |
| `shadow-lg` | `0 8px 24px rgba(61,43,31,0.08)` | Hover 提升、浮動元件 |
| `shadow-xl` | `0 24px 48px rgba(61,43,31,0.18)` | Modal、Sheet |

> 陰影用**暖棕調**（rgba 61,43,31）而非純黑，維持整體暖色氛圍。

### Surface Hierarchy（由淺到深）

```
canvas (#FAF7F2)
  └─ warm (#F5EFE6)      ← 頁面背景
      └─ surface (white)  ← 卡片
          └─ surface elevated (white + shadow-lg)  ← modal, popup
```

---

## 7. Do's and Don'ts

### ✅ DO

- **用珊瑚橘（#EE7642）在關鍵 CTA**：加入購物車、立即下單、限時促銷
- **合約價放大 + 定價劃線**：讓 B2B 客戶一眼看到自己的折扣
- **庫存狀態永遠可見**：有貨／緊張／缺貨用 dot + 文字
- **溫層徽章全站一致**：常溫（amber）、冷藏（blue）、冷凍（indigo）
- **數字用等寬字**：價格、品號、重量規格
- **暖色陰影**：所有陰影都用 `rgba(61,43,31, x)` 保持溫度
- **標籤最多 3 個**：避免 product card 資訊爆炸

### ❌ DON'T

- **不要用純黑**（#000）：會破壞暖色氛圍，用 `primary-dark #231815` 替代
- **不要大面積使用 CTA 橘**：它是點睛色，不是主色
- **不要用亮藍作 accent**：跟品牌氣質衝突，訂單狀態用藍除外
- **不要用圓形大頭貼以外的純裝飾 emoji**：分類 icon 可以，但 UI 元件避免
- **不要用紫色漸層或 Gen-Z 風格**：與專業 B2B 食材商調性不合
- **不要小於 14px 的內文**：B2B 採購人員年齡跨度大
- **不要在同一頁使用兩種不同的「暖棕」**：統一用 `#3D2B1F`

---

## 8. Responsive Behavior

### Breakpoints（Tailwind default）

```
sm:  640px   — 手機橫向
md:  768px   — 平板
lg:  1024px  — 小桌機 / 筆電
xl:  1280px  — 桌機
2xl: 1536px  — 大螢幕
```

### Mobile（<768px）

- 底部固定 5 圖示 bottom nav（首頁/商品/購物車/訂單/收藏）
- 漢堡選單開啟右側抽屜（分類樹）
- 搜尋列移到第二行
- Product card 單欄滿版、加入購物車按鈕全寬
- Touch target 最小 44×44

### Tablet（768–1024px）

- 取消 bottom nav，頂部 nav 顯示
- Product grid 2 欄
- 購物車頁面維持單欄

### Desktop（≥1024px）

- Product grid 3–4 欄
- 商品詳情左右雙欄（左圖右資訊）
- 購物車左結帳明細、右 sticky 摘要
- Sidebar 分類樹（商品目錄頁左側 `w-64`）

### 折疊策略

- 長商品名 `line-clamp-2`、規格 `truncate`
- 表格 → 手機改卡片式列表
- 多欄 filter → 手機改 bottom sheet

---

## 9. Agent Prompt Guide

### 快速色票參考（複製貼給 AI）

```
苗林行 B2B 平台配色：
- 主色 primary:     #3D2B1F (深棕，導覽/主按鈕)
- 次要 primary-dark: #231815 (深咖啡/footer)
- 強調 accent:      #C49A2B (品牌金/標籤)
- CTA:             #EE7642 (珊瑚橘/加入購物車/促銷) ★ 點睛
- 背景 warm:        #F5EFE6 (米白)
- 卡片:            #FFFFFF
- 文字 text:        #2C1810
- 次文字:          #8D9094
字體：標題 Noto Serif TC / UI Noto Sans TC / 數字 JetBrains Mono
圓角：卡片 16px / 按鈕 10px / Modal 20px
陰影：用 rgba(61,43,31,x) 暖棕調，避免純黑
```

### Ready-to-use Prompts

**做一個新頁面**
> 請參考 DESIGN.md 的規範，幫我做一個 `[頁面名稱]`。
> 使用 Tailwind + 現有的 theme tokens（primary / accent / cta / warm）。
> 參考 `src/components/Layout.jsx` 與 `src/components/ProductCard.jsx` 的風格。

**做一個新元件**
> 請做一個 `[元件名]`，符合 DESIGN.md 第 4 節 Component Stylings 的規範。
> 圓角 16px、暖色陰影、卡片用白底。主要 CTA 用 `#EE7642`（珊瑚橘）。

**審視既有 UI**
> 請審視 `[檔案路徑]`，對照 DESIGN.md 第 7 節的 Do's and Don'ts，列出違反規範的地方並修正。

---

_最後更新：2026-04-23_
_維護者：Evonne / 苗林行_
