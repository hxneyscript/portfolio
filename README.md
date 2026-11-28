# Personal Portfolio

This is the portfolio I'm building to showcase the projects I create throughout my career. I want it to be easy to add new work, and for each project to show the platforms it's available on, including web and mobile versions.

## How I organized the portfolio

I use React, TypeScript, and Vite to build the application. I keep project content separate from the presentation: each project has its own JSON file, and the application uses shared components to render the cards and detail pages. I chose this structure so I can add or remove projects without building a separate page for each one.

I explain how I add, update, or remove a project in [PROJECTS.md](PROJECTS.md). For now, project data is included when I build and publish the site. My longer-term plan is in [ROADMAP.md](ROADMAP.md).

## How I run the project

I install the dependencies and start the development server with:

```sh
npm install
npm run dev
```

To create a production build, I run:

```sh
npm run build
```

## Next steps

I want to revisit the visual presentation in a later phase, explore scroll animations, and make browsing projects more interactive. I've added these ideas to [ROADMAP.md](ROADMAP.md).
