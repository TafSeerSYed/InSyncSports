import { collection, fields } from "@keystatic/core";

export const pagesKs = collection({
  label: "Pages",
  slugField: "title",
  path: "src/content/views/*",
  format: { contentField: "content" },
  entryLayout: "form",
  schema: {
    title: fields.text({
      label: "Title",
      validation: { isRequired: true },
    }),
    description: fields.text({
      label: "Description",
      validation: { isRequired: true },
    }),
    blocks: fields.array(
      fields.object({
        name: fields.text({ label: "Name" }),
        title: fields.text({ label: "Title" }),
      }),
      {
        label: "Blocks",
      }
    ),
    content: fields.mdx({
      label: "Content",
    }),
  },
});