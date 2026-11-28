# Kena Mesfin · Portfolio

Personal portfolio of Kena Mesfin, full-stack developer and software QA engineer. Built with [Astro](https://astro.build) as a static site: no server needed, deploys to Vercel for free.

## Edit the content

Almost everything you will want to change lives in two files:

- `src/data/projects.ts`: every project and QA case study (text, features, technologies, screenshots).
- `src/data/site.ts`: your contact details, the journey milestones and the toolkit.

Screenshots live in `public/screens/` and your CV in `public/Kena_Mesfin_CV.pdf`.

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Settings (Vercel → Project → Settings → Environment Variables)

| Name | What it does |
| --- | --- |
| `PUBLIC_WEB3FORMS_KEY` | Turns on the contact form. Get a free key at https://web3forms.com. Without it, the site shows "Write to me directly" instead. |
| `SITE_URL` | Your final address, for example `https://kenamesfin.com`. Used for links shared on social media. |

After changing a setting, redeploy the site in Vercel.
