# Portfolio roadmap

This file is my working plan for taking the portfolio from its current foundation to a polished, published version. I grouped the work into sprints so I can pick up one clear set of tasks at a time. There is no deadline, so I can adjust the order as the portfolio and my projects grow.

## Where the project stands

I have a React, TypeScript, and Vite application with a landing page, project cards, project detail routes, About and Contact sections, and a project data model that can describe web and mobile versions.

I changed the project catalog to discover each `project.json` automatically. Project data is separate from the shared presentation components, but it is bundled at build time. Adding or removing a project still requires a new build and deployment. I chose this lightweight approach for the current portfolio; if I later want to edit content without redeploying, I can consider a CMS or another runtime data source.

The current content is still an initial draft. The site also retains some starter styles, and a few parts of the navigation and project detail experience need to be finished before I focus on visual effects.

## Decisions I have made

- I keep project descriptions and metadata in one folder per project, with shared components presenting them consistently.
- One portfolio entry can include multiple platform versions, such as web, Android, and iOS, each with its own optional URL.
- I want to revisit the visual design, scroll animations, and interactive presentation after the core content and navigation are in place.
- I write project documentation and explanatory code comments in English, using my own voice to explain why I chose an approach.

## Sprint 0 — Define the portfolio content

- [ ] Decide who I want the portfolio to speak to first, such as recruiters, collaborators, or potential clients, and tune the content for that audience.
- [ ] Confirm whether the published site will be English-only or whether I want Portuguese and English versions.
- [ ] Write and proofread my name, role/headline, introduction, About section, location, and contact copy.
- [ ] Choose which projects should be featured and gather accurate descriptions, technologies, dates, status, screenshots, and working links for each one.
- [ ] Decide which platform labels I will use consistently, for example Web, Android, and iOS, and add a separate platform entry when links differ.
- [ ] Decide whether project details should use one consistent story structure or allow optional sections for different project types.

## Sprint 1 — Finish the core experience

- [ ] Replace the starter page metadata in `index.html` with the portfolio title, description, theme color, and final favicon.
- [ ] Make the Contact action in the hero a real link to the Contact section.
- [ ] Make navigation work from both the landing page and project detail pages. On a detail page, section links should return to the matching section on the home page.
- [ ] Show consistent site navigation on project detail pages and provide an obvious way back to the project list.
- [ ] Present the project's `overview` field; it is currently stored in the data but not shown on the detail page.
- [ ] Decide how visitors reach non-featured projects. Add a complete projects listing if I want all projects browseable, rather than only showing featured entries on the home page.
- [ ] Improve the not-found experience with navigation back to the portfolio.
- [ ] Add a useful empty state when there are no featured projects to show.
- [ ] Align the GitHub, live demo, and per-platform links so the same destination is not stored or displayed twice.
- [ ] Review button and link semantics and make sure every visible action has a clear purpose.

## Sprint 2 — Build a reliable project publishing workflow

- [ ] Finalize the project content format, including which fields are required and which sections can be omitted.
- [ ] Add validation for project JSON so missing fields, duplicate IDs, invalid platform types, and malformed URLs are caught before publishing.
- [ ] Decide how I want to handle optional detail sections when a project has no objectives, challenges, or lessons to show.
- [ ] Add support for multiple screenshots or a gallery when a single preview image is not enough, especially for mobile projects.
- [ ] Define image guidance for project folders: preferred dimensions, aspect ratio, file format, size, and descriptive alt text.
- [ ] Document the workflow in `PROJECTS.md` and keep the README and code comments in my explanatory first-person voice.
- [ ] Try adding and removing a sample project using only the documented folder workflow, then confirm the site reflects the change after a build.

## Sprint 3 — Refresh the visual design and interactions

- [ ] Choose a visual direction for the portfolio and define typography, colors, spacing, section widths, borders, and component states.
- [ ] Remove or replace leftover Vite starter styles in `src/index.css` and `src/App.css`; keep one intentional source of global design rules.
- [ ] Review `src/styles/theme.ts` and either use it as the design token source or remove it if Tailwind classes are the chosen source of truth.
- [ ] Redesign the hero, navigation, project cards, project details, About, and Contact sections as one coherent experience.
- [ ] Check layouts at phone, tablet, laptop, and wide-screen sizes; make the navigation usable on small screens.
- [ ] Add restrained entrance, hover, and scroll-triggered motion where it helps visitors understand the content.
- [ ] Respect `prefers-reduced-motion` and keep navigation and content usable when motion is reduced or unavailable.
- [ ] Keep motion performant and avoid delaying access to content until an animation finishes.

## Sprint 4 — Accessibility, content quality, and performance

- [ ] Check heading order, landmarks, link names, keyboard navigation, focus visibility, and color contrast.
- [ ] Give project images meaningful alternative text and make decorative images invisible to screen readers.
- [ ] Check that platform labels and statuses are understandable without relying on color or emoji alone.
- [ ] Optimize project images and use responsive image sizes where useful; lazy-load images that are below the fold.
- [ ] Review layout stability, font loading, animation performance, and the production bundle on a slower mobile connection.
- [ ] Check that external links use safe attributes and that every displayed project link works.
- [ ] Proofread all visible copy and remove placeholder, duplicated, or outdated information.

## Sprint 5 — Search previews and release

- [ ] Add page metadata for search and social previews, including title, description, Open Graph image, and canonical URL once the final domain is known.
- [ ] Decide whether static rendering or prerendering is needed so individual project pages have useful search and social previews.
- [ ] Add a sitemap and robots file if they fit the final hosting and discovery plan.
- [ ] Choose the hosting provider, connect the repository, and configure the SPA fallback so direct links to `/projects/:id` load correctly.
- [ ] Set up a custom domain if I have one, and confirm HTTPS and redirects.
- [ ] Run the production build and lint checks, then review the deployed site on desktop and mobile.
- [ ] Verify the home page, project listing, every project detail URL, external links, not-found route, metadata, and image loading on the deployed version.
- [ ] Add a simple way to notice deployment failures or broken links if the portfolio starts changing frequently.

## Release checklist

I consider the first public version ready when:

- [ ] My profile and project descriptions are accurate and proofread.
- [ ] Visitors can find every project I intend to publish and understand its available platforms.
- [ ] Navigation, contact actions, project links, and direct project URLs work on phone and desktop.
- [ ] The site is readable and usable with a keyboard, screen reader landmarks, and reduced-motion settings.
- [ ] Production assets load efficiently and the deployed project routes work on refresh.
- [ ] Search and social previews identify the portfolio correctly.
- [ ] The project publishing instructions match the workflow I tested.
