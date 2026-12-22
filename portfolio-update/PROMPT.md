# Portfolio update: instructions for the AI

You are editing my portfolio, a plain HTML/CSS/JS site on GitHub Pages. I'm applying for a Design & Social Media Coordinator role, so graphic design and social media work needs to come first.

This `portfolio-update` folder holds the new content and images. The live site is everything outside it.

## Before editing
Read projects.js, script.js, style.css, index.html, project3.html, project5.html, and every file in `portfolio-update/content/`.

If some of these steps are already done, check them, fix anything that differs, and don't duplicate pages or projects.

## Make only these changes
1. **Images:** copy the files in `portfolio-update/images/` into `assets/`. Keep the file names.
2. **New project pages:** create one page for each content file marked `STATUS: READY`. Skip any marked `STATUS: NOT READY`. File names:
   - bmw-car-wrap.md: project6.html
   - canberra-blind-society.md: project7.html
   - consultant-cafe-cards.md: project8.html
   - consultant-cafe-brand.md: project9.html
3. **Page layout:** copy the structure, classes, header, footer and accessibility features of project3.html. Use my wording from the content file as written. For galleries, reuse the lightbox pattern from project5.html.
4. **projects.js:** add each new project with all required fields, type "graphic" and featured true.
5. **Order in PROJECTS:** Canberra Blind Society, Consultant Cafe card set, Consultant Cafe brand identity, BMW car wrap, tactile maps, Consultant Cafe landing page, then the rest. Leave out any that aren't ready.
6. **index.html hero:** replace the large job title with a statement and a smaller line under it.
   - Main heading (h1, same large style, two lines): "Design" / "for all."
   - Below it, a much smaller line in the site's existing font and green: "Branding · Social media · Print · Web · UX/UI". On mobile it can wrap, but never in the middle of an item. Keep it at least 18px and readable against the background.
   - Keep the existing hero animation working, and make sure both lines appear if animation is turned off.
   - Replace the intro paragraph with: "I believe good design starts by listening. I'm Saskia, a Canberra designer with a BDes in Interaction Design. I create cohesive brands, social media content and digital experiences that are clear, engaging and easy to use."
7. **project3.html:** change the Year from 2024 to 2025. Leave the year in projects.js as it is.
8. **See also:** on each Consultant Cafe project page, including project4.html, add a short "See also" line linking to the other Consultant Cafe projects that exist.

9. **Audit fixes:** make every change in `portfolio-update/AUDIT-FIXES.md`.

## Rules
- If a READY file still has an empty [ ], leave that line out and tell me.
- Use only the facts in the content files. Don't invent results, dates, quotes or tools. If something is missing, leave it out and tell me.
- Check the supplied alt text against each image, and tell me if anything doesn't match.
- Use Australian English and the existing styles. Add new CSS only if needed, and don't add libraries.
- Don't touch node_modules. Don't commit or push.

## When finished
Check the filters, carousel, links, lightbox and mobile layout. Then list the files you changed and anything I need to check. Remind me to delete the `portfolio-update` folder before I commit.
