# Makesh Kumar D — Portfolio

A React + Vite + Tailwind portfolio with dark/light theme, smooth scroll navigation,
and a working contact form (EmailJS).

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, or GitHub Pages.

## Set up the contact form (EmailJS)

The form is wired to EmailJS but needs your own keys to actually send mail:

1. Create a free account at https://www.emailjs.com/
2. Add an Email Service (e.g. connect your Gmail) → copy the **Service ID**
3. Create an Email Template with these variables: `from_name`, `from_email`, `message` → copy the **Template ID**
4. Go to Account → General → copy your **Public Key**
5. Open `src/components/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   ```
   with your real values.

Until you do this, the form will simulate a successful send (for demo purposes) but won't deliver real email.

## Swap in your photo

`src/components/About.jsx` currently shows a placeholder initials avatar.
Drop your headshot into `src/assets/`, import it, and replace the placeholder `<div>` block
with an `<img>` tag.

## Editing your info

All your name, links, projects, and bio text live in one place:
`src/data/profile.js` — edit that file to update anything site-wide.

## Tech stack

- React 19 + Vite
- Tailwind CSS
- lucide-react (icons)
- @emailjs/browser (contact form)
