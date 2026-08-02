# Brijesh R. — Portfolio

Personal portfolio site built with React, Vite, and Tailwind CSS.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion for scroll/entry animations
- EmailJS for the contact form
- lucide-react for icons

## Development

```bash
npm install
npm run dev
```

## Contact form setup

The contact form sends mail via [EmailJS](https://www.emailjs.com). To make it functional:

1. Create a free EmailJS account, connect an email service, and create a template.
2. Copy `.env.example` to `.env` and fill in:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

Without these set, the form still validates input but shows a fallback message pointing visitors to a direct email link.

## Build

```bash
npm run build
```
