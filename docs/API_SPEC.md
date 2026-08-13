# LensStories API 方向規格

目前 LensStories 沒有產品 API；以下規格是未來接入 CMS、收藏同步、分析與媒體資料室時的建議契約，不代表現況已經實作。

## 1. Story API

### `GET /api/stories`

用途是取得可發布故事列表。建議 query parameters：`theme`、`year`、`featured`、`language`、`page`、`limit`。回應應包含 `items`、`total`、`filters` 與 `nextCursor`，讓前端不必自行推導所有篩選選項。

### `GET /api/stories/:slug`

回傳單篇完整故事，包含正文、影像 caption、credit、SEO metadata 與 related stories。找不到 slug 時回傳 `404`，前端保留 fallback 或導向 NotFound。

## 2. Favorite API

若未來需要跨裝置收藏，建議：

| Method | Endpoint | 用途 |
| --- | --- | --- |
| `GET` | `/api/favorites` | 取得目前使用者收藏 |
| `PUT` | `/api/favorites/:slug` | 建立或保持收藏，需 idempotent |
| `DELETE` | `/api/favorites/:slug` | 移除收藏 |

未登入使用者可以暫時以 localStorage 運作；登入後應執行一次 local favorites merge，再清除本機暫存，避免使用者感覺收藏消失。

## 3. Share event API

若需要衡量內容分享，可以使用 `POST /api/share-events`，payload 包含 `storySlug`、`channel`、`source`、`occurredAt`。不應保存不必要的個人資料，並需在隱私政策中說明分析目的與保存週期。

## 4. Media inquiry API

若將 `mailto` 升級為表單，可使用 `POST /api/media-inquiries`，輸入包含 `name`、`organization`、`email`、`message`、`storySlug` 與 honeypot／rate limit 欄位。成功回應應為不透露內部處理細節的確認訊息，並由後端送入 CRM 或客服信箱。

## 5. API 原則

API 應維持內容欄位與前端 `Story` 語意一致，所有 mutation 需要驗證、rate limiting 與可追蹤 request ID。正式接入前應先建立 OpenAPI 或等價契約，並把每一個 endpoint 對應到 PRD 的功能編號與驗收測試。
