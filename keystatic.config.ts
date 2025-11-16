import { articlesKs, authorsKs, categoriesKs, pagesKs, settingsKs } from "@/lib/keystatic";
import { config } from "@keystatic/core";

export default config({
  storage: {
    kind: "local",
  },
  ui: {
    brand: {
      name: "InSync Sports",
    },
    navigation: ["settings", "---", "articles", "---", "authors", "categories", "pages"],
  },
  collections: {
    articles: articlesKs,
    authors: authorsKs,
    categories: categoriesKs,
    pages: pagesKs,
  },
  singletons: {
    settings: settingsKs,
  },
});
