# Maheen Munawar — Portfolio

Single-page portfolio site for Maheen Munawar, a SaaS content strategist and copywriter. Built with plain HTML, CSS (Tailwind CDN + custom stylesheet), and vanilla JavaScript. No bundler or build step required.

## What's included

- Responsive single-page layout (`#home`, `#why-me`, `#portfolio`, `#results`, `#testimonials`, `#newsletter`)
- Categorized writing samples linking to published articles
- SEO results and client feedback sections
- Sticky navigation with scroll spy and mobile drawer
- Scroll reveal animations, toast notifications, and basic interaction effects
- Static Vercel configuration (`vercel.json`) with security and asset cache headers

## Structure

```text
Maheen/
├── index.html          # Main landing page
├── vercel.json         # Vercel headers and URL config
├── .gitignore
├── README.md
└── assets/
    ├── css/
    │   └── style.css   # Custom styles, palette, animations
    ├── js/
    │   └── main.js     # Nav spy, mobile menu, scroll reveals, UI interactions
    └── images/         # Portrait, SEO screenshots, and client feedback images
```

## Running locally

Open `index.html` directly in a browser, or serve the folder over HTTP:

```bash
python -m http.server 3000
```

Then visit `http://localhost:3000`.

## Deployment (Vercel)

This project ships as static files with zero build step.

**Using the Vercel CLI:**

```bash
npx vercel
```

For production:

```bash
npx vercel --prod
```

**Using the Vercel dashboard:**

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Leave the Framework Preset as **Other** and the Build Command / Output Directory empty.
4. Click **Deploy**.

Note: the newsletter form currently handles submissions client-side with a confirmation toast. Wire it up to a form endpoint (such as Formspree, ConvertKit, or a serverless function) if you want to store subscribers.

## Author

**Fatima Saif**  
LinkedIn: [linkedin.com/in/fatimaa-saif](https://www.linkedin.com/in/fatimaa-saif/)

---

Powered by **[FalconFace](https://falconface.com)**
