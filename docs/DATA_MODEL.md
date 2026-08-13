# LensStories 資料模型

## 1. Story

目前前端的核心型別如下，欄位語意應在接入 CMS 後維持不變：

| 欄位 | 型別 | 必填 | 說明 |
| --- | --- | --- | --- |
| `slug` | string | 是 | URL-safe 的唯一識別，例：`after-the-last-lantern` |
| `index` | string | 是 | 展覽目錄式編號，例：`02` |
| `tag` | string | 是 | 主題／地點摘要，例：`Ritual / Keelung` |
| `title` | string | 是 | 故事標題 |
| `excerpt` | string | 是 | 卡片與 hero 使用的短摘要 |
| `meta` | string | 是 | 展示用出版／閱讀資訊 |
| `year` | number | 是 | 篩選用年份 |
| `themes` | string[] | 是 | 主題分類，可多選 |
| `image` | string | 是 | 主視覺 URL |
| `aspect` | string | 是 | 卡片版型，例如 `story-card-tall` |
| `featured` | boolean | 否 | 是否作為主打故事 |
| `body` | string[] | 是 | 正文段落陣列 |
| `quote` | string | 是 | 片尾或正文引用句 |

## 2. Favorite

目前收藏只以 slug 陣列儲存在瀏覽器：

```json
{
  "storage_key": "lensstories-favorites",
  "value": ["the-hands-that-keep-the-city-moving", "after-the-last-lantern"]
}
```

未來若要同步，建議擴充為 `Favorite` entity，欄位包含 `id`、`userId` 或匿名 token、`storySlug`、`createdAt`、`updatedAt`。`storySlug` 應建立唯一限制，避免同一使用者重複收藏。

## 3. Filter state

篩選狀態為：

```ts
type StoryFilter = {
  theme: string | "ALL";
  year: string | "ALL";
};
```

篩選採 AND 邏輯：若同時選擇主題與年份，故事必須同時符合兩個條件。空結果不代表資料錯誤，UI 應提供 clear filters 回復入口。

## 4. 未來 CMS 擴充

當故事量成長後，建議新增 `status`、`publishedAt`、`author`、`location`、`credits`、`seoTitle`、`seoDescription`、`ogImage`、`relatedStories`、`language` 與 `updatedAt`。這些欄位應由內容層管理，前端只接收已驗證且符合 adapter 的資料。
