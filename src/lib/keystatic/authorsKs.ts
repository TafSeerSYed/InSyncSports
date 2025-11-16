import { collection, fields } from "@keystatic/core";

export const authorsKs = collection({
  label: "Authors",
  slugField: "name",
  path: "src/content/authors/*/",
  format: { contentField: "content" },
  entryLayout: "form",
  schema: {
    name: fields.slug({ name: { label: "Name" } }),
    job: fields.text({ label: "Job" }),
    avatar: fields.url({
      label: "Avatar URL (Supabase)",
      description: "Enter the full URL to the avatar image from Supabase author-avatars bucket",
      validation: { isRequired: true },
    }),
    bio: fields.text({ label: "Bio" }),
    social: fields.array(
      fields.object({
        name: fields.text({ label: "Name", validation: { isRequired: true } }),
        url: fields.url({ label: "URL", validation: { isRequired: true } }),
        icon: fields.text({ label: "Icon", validation: { isRequired: true } }),
      }),
      {
        label: "Social Links",
        itemLabel: (props) => props.fields?.name.value ?? "",
      }
    ),
    content: fields.mdx({
      label: "Content",
      options: {
        image: {
          directory: "src/assets/images/authors",
          publicPath: "@assets/images/authors",
        },
      },
    }),
  },
});
