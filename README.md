# IST 110 Learning Portfolio

A digital portfolio of coursework and reflections for IST 110 at Penn State, built with React, JavaScript, Vite, and Tailwind CSS.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

To generate and inspect the production build:

```bash
npm run build
npm run preview
```

## Portfolio content

The portfolio contains 14 assignments, 2 infographic projects, and 10 discussion posts, organized by lesson. The homepage provides coursework previews, a skills summary, and a course reflection.

- **Assignments and projects:** Cards open detail views with an overview, completed work, skills, and reflection. The detail views include previous/next links and buttons to return to the full category.
- **PDF submissions:** Embedded PDF viewers allow reading the documents on the page. An additional link opens the original PDF in a separate tab.
- **Projects:** Infographics display inline and can be opened at full size.
- **Discussions:** Expandable posts display the prompt, original response, skills, and reflection, with Markdown formatting.
- **Navigation:** The navbar changes sections without reloading the page. The homepage has horizontal coursework scrollers with directional controls and See All links.

## Source files

| Location                                | Purpose                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------ |
| `src/App.jsx`                           | Page navigation, homepage, skills, and course reflection                 |
| `src/components/CourseworkDetail.jsx`   | Assignment and project detail views                                      |
| `src/components/WorkCard.jsx`           | Coursework preview cards                                                 |
| `src/components/DiscussionPost.jsx`     | Expandable discussion entries                                            |
| `src/components/HorizontalScroller.jsx` | Homepage coursework carousel                                             |
| `src/data/coursework.js`                | Assignment and project descriptions, file paths, skills, and reflections |
| `src/data/discussions.js`               | Discussion prompts, posts, skills, and reflections                       |
| `src/index.css`                         | Site layout and visual styling                                           |
| `public/coursework/assignments/`        | Original PDF submissions                                                 |
| `public/coursework/projects/`           | Original infographic images                                              |
| `public/coursework/previews/`           | Assignment preview images                                                |

## Deployment

For a GitHub Pages project site hosted at `/ist110-portfolio/`, build with:

```bash
VITE_BASE_PATH=/ist110-portfolio/ npm run build
```

Deploy the contents of `dist/` with your preferred GitHub Pages workflow. When hosting at the domain root, use `npm run build` without setting `VITE_BASE_PATH`.

## Publishing notes

Review the reflections and source documents before publishing, especially the privacy-related assignment. Test internal links, external references, PDF viewers, and the published site's asset paths.
