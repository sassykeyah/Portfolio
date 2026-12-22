# Audit fixes for the existing pages

## project4.html (Consultant Cafe landing page): most urgent
1. Remove the wireframe gallery (two broken images whose alt text shows "[PLACEHOLDER...]"). Keep the "Wireframing" heading and its paragraph.
2. Remove the "See it live" section. Its button links to "[PLACEHOLDER: Live Consultant Cafe URL]".
3. Fix this text:
   - "High fidelity mockus" becomes "High-fidelity mockups"
   - "they revealed both groups of people naviagate through a similar journey" becomes "they revealed that both groups navigate a similar journey"
   - "whilst the content" becomes "while the content"
   - "Both audiences needed a to access information and guidance that simplifed the complex journey." becomes "Both audiences needed information and guidance that simplified a complex journey."
   - "across the board.Imagery" becomes "across the board. Imagery"
   - "served no-one well" becomes "served no one well"
   - "a singular page architecture" becomes "a single page architecture"
4. In Chapter 04, replace the second sentence with: "I then adapted it for each audience, swapping the images, copy and icons without touching the underlying layout."
5. In the Chapter 04 gallery, show both versions side by side on desktop and stacked on mobile, each in its own scrolling viewport: `consultant-cafe-business.webp` (caption "Business version.") and `consultant-cafe-individual.webp` (caption "Individual version."). Write specific alt text for each.

## Tactile maps: the audience is students and visitors
- project3.html: change "to give visitors who are vision impaired" to "to give students and visitors who are vision impaired", "for use by visitors who are vision impaired" to "for use by students and visitors who are vision impaired", and "so visitors can connect" to "so readers can connect".
- projects.js summary: "Tactile chamber maps commissioned by the Parliamentary Education Office for students and visitors who are vision impaired."

## project2.html (Spotify Rewind)
- "discover how our nations story can be emulated through the connection of music and history" becomes "discover our nation's story through the connection of music and history"

## project5.html (Urbeez)
- In the details strip, change the label "University of Canberra" to "Context" and its value to "Designing for User Experience, University of Canberra".

## contact.html
- "or just a chat about accessible design" becomes "or just a chat about design"
- "Press send. I'll be in your inbox within a few days." becomes "I'll reply within a few days."

## Page titles and link previews (all pages)
- Use one title format: "Page name | Saskia Day". project1.html currently says "Project 1": use "404: Page Not Found | Saskia Day". The home page is "Saskia Day | Graphic & Digital Designer".
- Add a one-sentence meta description to each page, using only text already on that page.
- Add Open Graph tags (og:title, og:description, og:image, og:url) with full URLs based on https://sassykeyah.github.io/Portfolio/ so the site shows a proper preview when shared. Use each project's thumbnail as its image, and assets/cbs-1.webp for the home page.
- Add a simple favicon: the initials "SD" in the site's green and cream, as an inline SVG.

## Header (style.css)
- On desktop, the menu links sit almost on the header's bottom line. Centre the name and links vertically, with even space above and below.

## Speed: use the smaller images
Update every reference in the HTML and projects.js:
- HeroMockUpProject4.svg becomes consultant-cafe-hero.webp
- FigmaPrototypeBusiness.svg becomes consultant-cafe-business.webp
- SpotifyRewindSS1.png becomes spotify-rewind-home.webp
- SpotifyRewindSS2.png becomes spotify-rewind-detail.webp
- "Project5herothumbnail .png" becomes urbeez-hero.webp

Then list the old files that nothing uses any more, and ask me before deleting them.

## Final check
Search all HTML and JS files for "PLACEHOLDER" and "[ ]". There should be no results. Check every image loads, and that the new home heading and the line under it fit on a phone 360px wide.
