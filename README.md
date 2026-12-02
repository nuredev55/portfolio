# Nuredin Kebede — Cybersecurity Student Portfolio

A responsive, static personal portfolio for a Computer Science student at Jimma University focused on cybersecurity, Linux, networking, and programming. Built with HTML5, CSS3, and vanilla JavaScript. No frameworks and no build step.

## Sections

Home · About · Skills · Tools · Projects · Labs · Certifications · Contact

## Technologies

- HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript
- [Lucide](https://lucide.dev) icons, loaded from a CDN (pinned to 0.468.0). If it fails to load, the page stays usable and the mobile menu button shows the text "Menu".
- Inter font from Google Fonts, with system-font fallbacks
- Technology logos stored locally in `assets/logos/`

## Folder structure

```text
index.html          Page content and structure
css/style.css       All styles; theme colors are variables at the top
js/script.js        Menu, active-link tracking, reveal-on-scroll, lab counts, footer year
assets/
  images/           Portrait (WebP + PNG fallback)
  icons/            Favicon
  logos/            Technology logos used on the page, plus a few not currently used
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Update content

All content lives in `index.html`. Keep it truthful: only list what has actually been done.

- **Labs** — Each lab card has a status chip: `planned`, `in-progress`, or `completed`. Change both the class and the text, e.g. `<span class="status completed">Completed</span>`. The Completed / In Progress / Planned counts above the labs update automatically. Mark a lab In Progress only after starting it and Completed only after the work is done and documented (objective, environment, tools and commands, observations, what you learned).
- **Projects** — When a project is finished and published, replace the empty state under *Featured Projects* with the card template shown in the HTML comment there (title, description, technologies, GitHub link, live demo link). Add a screenshot only if a real one exists.
- **Certifications** — Replace the empty state with verified certifications only.
- **Skills and tools** — Use honest levels: Studied, Practicing, Learning, Familiar, or Exploring. Add a security tool to the Tools section only after using it in an authorized environment.
- **Contact and footer** — Email, GitHub, and LinkedIn links appear in both the Contact section and the footer.
- **Colors** — Edit the variables in `:root` in `css/style.css`.

## Unused logo files

`assets/logos/` still contains `wireshark.svg`, `kalilinux.svg`, `burpsuite.svg`, and `metasploit.svg`. They are intentionally not shown on the page. Use one only when you have genuinely used that tool. Delete them if you prefer a smaller repository.

## Deployment

The repository is connected to GitHub (`nuredev55/portfolio`), and earlier commits mention GitHub Pages. The live URL has not been verified, so it is not included in the page metadata. After confirming the published address, add it to `index.html` as `<link rel="canonical">` and `og:url`. To show a preview image when the link is shared, add an `og:image` with an absolute URL.

## Ethics

All practical security work shown here is limited to systems I own or have explicit permission to assess.
