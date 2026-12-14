# Rohith Lukka — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js**, **Tailwind CSS**, and **Framer Motion**.

## Features

- **Dark Cinematic Aesthetic**: Deep obsidian (`#080808`) backdrop with animated electric blue, violet, and cyan aurora accents, subtle architectural grid, and glassmorphism cards.
- **Hero Section**: Animated typing role indicator, downloadable PDF resume (`public/Rohith_Lukka_Resume.pdf`), smooth section navigation, social links, and custom studio portrait.
- **About & Animated Stats**: B.Tech Information Technology profile (3rd Year, R.V.R. & J.C. College of Engineering), career goals, and scroll-triggered animated counters.
- **Technical Skills**: Interactive category filters (`Programming`, `Frontend`, `Backend & Database`, `Tools`) with editable, honest proficiency bars.
- **Interactive Projects Showcase**: Includes Automatic Streetlight System, Weather Dashboard, To-Do List Application, Personal Portfolio Website, and Smart Helmet with Spectacle Support & Anti-Fog Ventilation—complete with interactive in-app previews and editable repository/demo links.
- **Experience & Education Timeline**: Scroll-linked glowing progress spine with staggered milestone reveals.
- **Validated Contact Form**: Client-side validation paired with real FormSubmit AJAX delivery (`rohithlukka5163@gmail.com`) and transparent error/fallback handling.
- **Custom Desktop Cursor & Responsive Design**: Spring-interpolated desktop cursor (automatically disabled on touch/reduced-motion) and full mobile/tablet/desktop responsiveness.

## Customization

Edit `src/data/portfolioData.js` to update:
- GitHub and LinkedIn profile URLs
- Skill proficiency percentages and descriptions
- Project `liveUrl` and `githubUrl` links
- Contact endpoint (`VITE_CONTACT_ENDPOINT` or `contact.endpoint`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
