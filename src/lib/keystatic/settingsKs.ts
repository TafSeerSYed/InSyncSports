import { singleton, fields } from "@keystatic/core";

export const settingsKs = singleton({
  label: "Site Settings",
  path: "src/content/settings",
  format: { data: "json" },
  schema: {
    siteTitle: fields.text({
      label: "Site Title",
      validation: { isRequired: true },
    }),
    siteDescription: fields.text({
      label: "Site Description",
      validation: { isRequired: true },
    }),
    siteUrl: fields.url({
      label: "Site URL",
      validation: { isRequired: true },
    }),
    githubUrl: fields.url({
      label: "GitHub URL",
    }),
    twitterHandle: fields.text({
      label: "Twitter Handle",
    }),
    defaultAuthor: fields.relationship({
      label: "Default Author",
      collection: "authors",
    }),
    postsPerPage: fields.integer({
      label: "Posts Per Page",
      validation: {
        min: 1,
        max: 50,
      },
      defaultValue: 10,
    }),
    showRelatedPosts: fields.checkbox({
      label: "Show Related Posts",
      defaultValue: true,
    }),
    enableComments: fields.checkbox({
      label: "Enable Comments",
      defaultValue: false,
    }),
    analyticsId: fields.text({
      label: "Analytics ID",
    }),
  },
});