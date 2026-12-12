# reactfolio

A single-page React portfolio template built with Vite, Tailwind CSS, and HeroUI. It includes dark mode, section navigation, and layouts for projects, a bio, skills, and contact.

## Run locally

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+.

```sh
git clone https://github.com/soxamz/react-portfolio.git reactfolio
cd reactfolio
npm ci
npm run dev
```

`npm start` also starts the development server. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to preview it locally.

## Customize

- Update the bio, skills, and projects in `src/components/`. Set a project's `href` to give it a link.
- Edit the profile URLs in `src/components/SocialLinks.jsx`. Add a LinkedIn URL to display its link.
- Set `VITE_CONTACT_ENDPOINT` in `.env.local` to a public endpoint that accepts a form POST with `first-name`, `last-name`, `email`, and `message` fields. The send button is disabled until this endpoint is configured.

The sample photos are from Unsplash via [Lorem Picsum](https://picsum.photos/).
