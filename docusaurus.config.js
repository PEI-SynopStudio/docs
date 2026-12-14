import {themes as prismThemes} from 'prism-react-renderer';

const config = {
  title: 'SynopStudio',
  favicon: 'images/p1-simbolo.png',

  // Same fonts as the app frontend (Geist / Geist Mono, from Google Fonts)
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap',
  ],


  future: {
    v4: true, 
  },

  url: 'https://pei-synopstudio.github.io',
  baseUrl: '/docs/',
  organizationName: 'PEI-SynopStudio',
  projectName: 'SynopStudio',
  deploymentBranch: 'gh-pages',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: {
    // Preview image when a link to the site is shared (Open Graph / Twitter card)
    image: 'images/social-card.png',

    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },

    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },

    navbar: {
      title: 'SynopStudio',
      logo: {
        alt: 'SynopStudio Logo',
        src: 'images/p1-simbolo.png',
      },
      //style: 'dark',
      items: [
        /*
        {
          type: 'dropdown',
          position: 'left',
          label: 'Milestones',
          items: [
            {type: "doc", docId: "milestones/milestone1", label: "M1 - Inception"},
            {type: "doc", docId: "milestones/milestone2", label: "M2 - Elaboration"},
            //{type: "doc", docId: "milestones/milestone3", label: "MS3 - Digital Accessibility and Usability (Construction)"},
            //{type: "doc", docId: "milestones/milestone4", label: "MS4 - MVP (Construction)"},
          ],
        },
        */
        {
          type: 'docSidebar',
          sidebarId: 'milestonesSidebar',
          position: 'left',
          label: 'Milestones',
        },
        {
          type: 'docSidebar',
          sidebarId: 'minutesSidebar',
          position: 'left',
          label: 'Minutes',
        },
        {
          to: '/calendar',
          position: 'left',
          label: 'Calendar',
        },
        /*
        {
          to: '/team',
          position: 'left',
          label: 'Team',
        },
        */
        /*
        {
          to: '/report',
          position: 'left',
          label: 'Report',
        },
        */
        {
          href: 'https://github.com/PEI-SynopStudio',
          label: 'GitHub',
          position: 'right',
          className: 'github-link',
        },
        {
          href: 'https://synopstudio-pei.atlassian.net',
          label: 'Jira',
          position: 'right',
          className: 'jira-link',
        }
      ]
  },
    
  footer: {
    //style: 'dark',
    links: [
      {label: 'Terms and Conditions', to: '/terms'},
      {label: 'Privacy Policy', to: '/privacy'},
    ],
    copyright: `Copyright © 2026/2027 SynopStudio - Universidade de Aveiro`,
  },
  prism: {
    theme: prismThemes.github,
    darkTheme: prismThemes.dracula,
    },
  },
};
export default config;
