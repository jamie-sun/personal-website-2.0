import { config, fields, singleton } from "@keystatic/core";

const json = { data: "json" } as const;

// Heading + subtitle shown at the top of a section. Either can be left empty to hide it.
const sectionHeader = (defaultHeading = "") => ({
  heading: fields.text({
    label: "Heading",
    description: "Large section title. Leave empty to hide.",
    defaultValue: defaultHeading,
  }),
  subtitle: fields.text({
    label: "Subtitle",
    description: "Grey line under the heading. Leave empty to hide.",
  }),
});

export default config({
  storage: { kind: "local" },

  ui: {
    brand: { name: "Portfolio" },
    navigation: {
      "Page sections": ["hero", "about", "achievements", "work", "skills", "experience", "footer"],
      Site: ["settings"],
    },
  },

  singletons: {
    settings: singleton({
      label: "Site settings",
      path: "src/content/settings",
      format: json,
      schema: {
        name: fields.text({
          label: "Your name",
          description: "Shown in the hero and the footer copyright",
          validation: { isRequired: true },
        }),
        seoTitle: fields.text({
          label: "Page title",
          description: "Browser tab and search result title",
          validation: { isRequired: true },
        }),
        seoDescription: fields.text({
          label: "Page description",
          description: "Search result and link preview description",
          multiline: true,
          validation: { isRequired: true },
        }),
      },
    }),

    hero: singleton({
      label: "Hero",
      path: "src/content/hero",
      format: json,
      schema: {
        greeting: fields.text({
          label: "Greeting",
          description: "Shown before your name, e.g. “Hi, I'm”",
          validation: { isRequired: true },
        }),
        tagline: fields.text({ label: "Tagline", validation: { isRequired: true } }),
      },
    }),

    about: singleton({
      label: "About",
      path: "src/content/about",
      format: json,
      schema: {
        ...sectionHeader("About"),
        paragraphs: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Paragraphs",
          itemLabel: (props) => props.value.slice(0, 80) || "Paragraph",
        }),
      },
    }),

    achievements: singleton({
      label: "Achievements",
      path: "src/content/achievements",
      format: json,
      schema: {
        ...sectionHeader(),
        items: fields.array(
          fields.object({
            number: fields.text({
              label: "Number",
              description: "e.g. 10+",
              validation: { isRequired: true },
            }),
            description: fields.text({ label: "Description", validation: { isRequired: true } }),
          }),
          {
            label: "Achievements",
            itemLabel: (props) =>
              `${props.fields.number.value} ${props.fields.description.value}`.trim() ||
              "Achievement",
          },
        ),
      },
    }),

    work: singleton({
      label: "Work",
      path: "src/content/work",
      format: json,
      schema: {
        ...sectionHeader("Work"),
        // A list (not a collection) so projects can be dragged into order.
        // Named "projects" so uploads land in src/assets/projects/<slug>/<field>.<ext>
        projects: fields.array(
          fields.object({
            name: fields.slug({
              name: { label: "Name", validation: { isRequired: true } },
              slug: {
                label: "Slug",
                description:
                  "Folder name for this project's screenshots: lowercase letters, numbers and dashes",
              },
            }),
            url: fields.url({ label: "Website", description: "Adds a “view site” link" }),
            desktopImage: fields.image({
              label: "Desktop screenshot",
              description: "Shown in the grid and the modal. About 2400px wide is plenty.",
              directory: "src/assets",
              publicPath: "/src/assets/",
              validation: { isRequired: true },
            }),
            mobileImage: fields.image({
              label: "Mobile screenshot",
              description: "Optional, shown in the modal. About 800px wide is plenty.",
              directory: "src/assets",
              publicPath: "/src/assets/",
            }),
            tech: fields.array(fields.text({ label: "Technology" }), {
              label: "Tech stack",
              itemLabel: (props) => props.value || "Technology",
            }),
            description: fields.array(fields.text({ label: "Highlight", multiline: true }), {
              label: "Highlights",
              itemLabel: (props) => props.value.slice(0, 80) || "Highlight",
            }),
          }),
          {
            label: "Projects",
            description: "Drag to reorder: the grid shows them in this order.",
            slugField: "name",
            itemLabel: (props) => props.fields.name.value.name || "Project",
          },
        ),
      },
    }),

    skills: singleton({
      label: "Skills",
      path: "src/content/skills",
      format: json,
      schema: {
        ...sectionHeader("Skills"),
        // Named "skills" so uploads land in src/assets/skills/<slug>/icon.<ext>
        skills: fields.array(
          fields.object({
            name: fields.slug({
              name: { label: "Name", validation: { isRequired: true } },
              slug: {
                label: "Slug",
                description:
                  "Folder name for this skill's icon: lowercase letters, numbers and dashes",
              },
            }),
            icon: fields.image({
              label: "Icon",
              description:
                "SVG (inlined, recommended) or PNG/JPG/WebP (optimised at build). Shown at 50×50px.",
              directory: "src/assets",
              publicPath: "/src/assets/",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Skills",
            slugField: "name",
            itemLabel: (props) => props.fields.name.value.name || "Skill",
          },
        ),
      },
    }),

    experience: singleton({
      label: "Experience",
      path: "src/content/experience",
      format: json,
      schema: {
        ...sectionHeader("Experience"),
        jobs: fields.array(
          fields.object({
            company: fields.text({ label: "Company", validation: { isRequired: true } }),
            role: fields.text({ label: "Role", validation: { isRequired: true } }),
            years: fields.text({
              label: "Years",
              validation: { isRequired: true },
            }),
            description: fields.text({ label: "Description", multiline: true }),
          }),
          {
            label: "Jobs",
            description: "Drag to reorder: shown in this order, most recent first.",
            itemLabel: (props) =>
              [props.fields.company.value, props.fields.role.value].filter(Boolean).join(" · ") ||
              "Job",
          },
        ),
      },
    }),

    footer: singleton({
      label: "Footer",
      path: "src/content/footer",
      format: json,
      schema: {
        socials: fields.array(
          fields.object({
            name: fields.slug({
              name: {
                label: "Name",
                validation: { isRequired: true },
              },
              slug: {
                label: "Slug",
              },
            }),
            icon: fields.image({
              label: "Icon",
              description: "SVG only.",
              directory: "src/assets",
              publicPath: "/src/assets/",
              validation: { isRequired: true },
            }),
            link: fields.text({
              label: "Link",
            }),
          }),
          {
            label: "Links",
            slugField: "name",
            itemLabel: (props) => props.fields.name.value.name || "Link",
          },
        ),
      },
    }),
  },
});
