// @ts-check

const config = {
  title: "FYNX Docs",
  tagline: "FYNX Finance World Documentation",
  favicon: "img/favicon-32x32.png",

  url: "https://elhamamini1.github.io",
  trailingSlash: true,
  baseUrl: "/fynx-docs/",

  organizationName: "elhamamini1",
  projectName: "fynx-docs",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          path: "../docs",
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
        },
        blog: false,
        sitemap: { changefreq: undefined, priority: undefined, ignorePatterns: ["**/tags/**"] },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: "FYNX Docs",
      items: [
        { to: "/", label: "Documentation", position: "left" },
        { href: "https://fynxnews.com/home", label: "FYNX workspace", position: "right" },
        { href: "https://fynxnews.com/contact", label: "Contact FYNX", position: "right" },
        {
          href: "https://github.com/elhamamini1/fynx-docs",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    colorMode: {
      defaultMode: "dark",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  },
};

module.exports = config;
