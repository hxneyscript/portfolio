# How I organize projects

I keep each project in its own folder so I can add or remove work without changing the portfolio's main components. The application reads each project's data and uses the same cards and detail page for every entry.

## How I add a project

1. I create `src/data/projects/<project-id>/project.json`. I use `src/data/projects/attendance-management-system/project.json` as a reference so the fields match the format expected by the application.
2. I set `id` to match the folder name. The application also uses it in the project's page URL.
3. I put the preview image in `public/projects/<project-id>/preview.png` and set the matching path in the `image` field.
4. I fill in `platforms` with the versions I make available. This lets me present, for example, web and mobile versions of the same project. When there's a demo or app store page, I add its `url` to that platform.
5. I build the site before publishing so the new project data and images are included.

The catalog discovers every `project.json` automatically, so I don't need to edit a central list when I add a project. To remove one from the portfolio, I delete its data folder and its matching folder under `public/projects/`.

## Ideas for a later phase

- [ ] Refresh the visual style and how I present projects.
- [ ] Explore scroll-triggered animations and interactive project details.
- [ ] Respect reduced-motion preferences when I add animations.
