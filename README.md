# gaurav vala — portfolio

Personal portfolio and blog built with Astro, React, and Tailwind CSS v4. A minimal, fast site to share my work, writing, and interests.

## ✦ Stack

| Layer             | Tech                                                             |
| ----------------- | ---------------------------------------------------------------- |
| Framework         | [Astro 5](https://astro.build)                                   |
| UI Components     | [React 19](https://react.dev)                                    |
| Styling           | [Tailwind CSS v4](https://tailwindcss.com) + Vanilla CSS         |
| UI Primitives     | [shadcn/ui](https://ui.shadcn.com)                               |
| Blog              | [Hashnode API](https://apidocs.hashnode.com) (GraphQL)           |
| Code Highlighting | [highlight.js](https://highlightjs.org) — Catppuccin Mocha theme |
| Icons             | [Iconify](https://iconify.design)                                |
| Fonts             | Inter Variable, Instrument Serif, JetBrains Mono                 |
| Deployment        | [Vercel](https://vercel.com)                                     |

## 📁 Project Structure

```text
src/
├── assets/          # Static images (profile picture etc.)
├── components/
│   ├── utils/       # Client-side React components (BlogsList, Github, etc.)
│   ├── BlogContent.tsx   # highlight.js powered blog renderer
│   ├── Hero.astro
│   ├── Projects.astro
│   ├── Skills.astro
│   ├── Experience.astro
│   └── ...
├── data/            # Static data (projects list, etc.)
├── layouts/         # Base Layout wrapper
├── lib/             # Hashnode GraphQL client
├── pages/
│   ├── index.astro  # Home
│   ├── blogs.astro  # Blog listing
│   └── posts/
│       └── [postid].astro   # Dynamic blog post pages
└── styles/
    └── global.css   # Design tokens, Tailwind config, hljs theme
```

## 🧞 Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server → localhost:4321
npm run build     # Production build → ./dist/
npm run preview   # Preview production build locally
```

## 🔗 Links

- **Site** → [gauravvala.vercel.app](https://gauravvala.vercel.app)
- **Blog** → [gauravvala.hashnode.dev](https://gauravvala.hashnode.dev)
- **LinkedIn** → [linkedin.com/in/gaurav-vala](https://linkedin.com/in/gaurav-vala)
- **GitHub** → [github.com/gaurav-vala](https://github.com/gaurav-vala)
- **X** → [@hokoridev](https://x.com/hokoridev)
