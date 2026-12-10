# ringletdev.ca

My portfolio site: who I am, what I build and how to reach me.

🌐 **Live:** [ringletdev.ca](https://ringletdev.ca)

## Stack

- [Vite](https://vite.dev/)
- HTML, CSS, vanilla JavaScript
- [GSAP](https://gsap.com/) + ScrollTrigger, [SplitType](https://github.com/lukePeavey/SplitType)
- [Socket.IO client](https://socket.io/) for the live chat
- [Formspree](https://formspree.io/) for the contact form
- Deployed to GitHub Pages with a custom domain

## Highlights

- **Design system from scratch:** CSS custom properties (`tokens.css`), a reset, one CSS file per section, and fluid sizes with `clamp()`
- **Light and dark themes** with a manual toggle
- **Animations:** headline reveal with SplitType, scroll-triggered skill cards, banner glow and footer icon slider
- **Accessibility first:** semantic HTML and WCAG-level colour contrast across both themes
- **Live chat:** visitors write on the site and I answer from Telegram. The server lives in [ringletdev-chat](https://github.com/OlgaBorodchak/ringletdev-chat).
- **Separate Services page** for clients, while the home page speaks to recruiters
- **SEO basics:** Open Graph image, `sitemap.xml`, `robots.txt`

## Run locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run deploy    # publish dist/ to GitHub Pages
```

## Structure

```
├── index.html, services.html
├── src/
│   ├── styles/   # tokens, reset, one file per section
│   ├── js/
│   └── assets/images/
└── public/       # CNAME, favicon, og-image, resume, robots.txt, sitemap.xml
```
