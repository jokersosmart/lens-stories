# LensStories 系統規格

## 1. 系統邊界

目前 LensStories 是 React 19 + TypeScript + Vite 的靜態前端。路由由 Wouter 管理，視覺動效由 Framer Motion 提供，圖示由 Lucide React 提供。故事內容在 `client/src/pages/Home.tsx` 的 `stories` 陣列，故事詳情頁在 `client/src/pages/StoryPage.tsx` 依 slug 讀取同一份資料。`server/` 只負責靜態相容伺服器，不是產品 API。

## 2. 模組分層

| 模組 | 目前責任 | 未來可替換點 |
| --- | --- | --- |
| Archive UI | Hero、故事網格、主題／年份篩選、empty state | CMS query、搜尋與分頁 |
| Story UI | 故事 hero、正文、影像框、quote、片尾操作 | 內容 API、章節資料、相關故事 |
| Interaction | 視差、淡入、reading progress、收藏、分享 | analytics event、跨裝置收藏 |
| Content adapter | 將 `Story` 陣列直接提供給元件 | `mapCmsStoryToStory()` adapter |
| Asset layer | 使用 managed storage 圖片 URL | CDN、responsive image srcset、資產管理 |
| Contact layer | `mailto` Press / Media 與一般聯絡 | 表單、CRM、媒體資料室 |

## 3. 導覽與路由

| Route | 用途 |
| --- | --- |
| `/` | 首頁、故事檔案、幕後揭秘、About、Press / Media |
| `/story/:slug` | 故事詳情與收藏／分享 |
| fallback | 回到既有 NotFound 處理 |

## 4. 狀態與儲存

首頁狀態包含 `menuOpen`、`themeFilter`、`yearFilter`。故事頁狀態包含 `isFavorite` 與 `shareMessage`。收藏以 `lensstories-favorites` 為 localStorage key，值為 slug 字串陣列。這個設計適合作品集 demo；若要支援登入或跨裝置，需將儲存抽象成 repository interface，不要直接在元件內散落 API 呼叫。

## 5. 互動與無障礙規格

篩選按鈕使用 `aria-pressed` 表示選取狀態；收藏按鈕同樣提供 `aria-pressed`；分享／收藏結果使用 `aria-live="polite"`。所有進場動效只應改變 opacity、transform 或 scale。當使用者設定 `prefers-reduced-motion: reduce` 時，應取消非必要視差與 reveal，保留內容、焦點與操作順序。

## 6. 部署與版本

開發指令為 `pnpm dev`，型別檢查為 `pnpm run check`，正式建置為 `pnpm run build`。GitHub `main` 分支保存完整原始碼；環境變數、build output、`.manus-logs` 與專案管理檔案不得進入公開 repository。

## 7. 未來系統演進

若新增 CMS，建議維持三層：CMS source、內容 adapter、presentation components。若新增 backend，建議以 `/api/stories`、`/api/stories/:slug`、`/api/favorites`、`/api/share-events` 分離內容與互動，不讓 UI 直接綁定資料庫。若新增 Codebeamer，則以需求 ID、驗收條件與測試結果做單向或雙向映射，並保留 Git commit 作為實作證據。
