# Add my kinetic typography project

You are editing my portfolio, a plain HTML/CSS/JS site on GitHub Pages. Add one new project: a motion design piece about the font Gambado Sans.

This `kinetic-type-update` folder holds the content and files. The live site is everything outside it. Ignore the older `portfolio-update` folder if it's still there. That work is finished.

## Before editing
Read projects.js, script.js, style.css, project6.html, project1.html and `kinetic-type-update/content/gambado-kinetic-type.md`. Then tell me your plan in a few lines and wait for my OK.

## Make only these changes
1. **Files:** copy everything in `kinetic-type-update/assets/` into `assets/`. Keep the file names.
2. **New page:** create `project9.html` using the structure, classes, header, footer, head tags and accessibility features of project6.html. Leave out the lightbox. If project9.html already exists, stop and ask me.
3. **Wording:** use my wording from the content file as written.
4. **Video:** put this where the hero image would go. Don't add autoplay or loop.

```html
<figure class="case-study-embed" aria-label="Kinetic typography video">
    <div class="case-study-embed__frame">
        <video controls playsinline preload="metadata" poster="assets/gambado-1.webp" aria-label="Gambado Sans kinetic typography video, 30 seconds, instrumental music">
            <source src="assets/gambado-kinetic-type.mp4" type="video/mp4">
            <a href="assets/gambado-kinetic-type.mp4">Download the video</a>
        </video>
    </div>
    <figcaption class="case-study-embed__caption">Font and words by Nick Shinn. Motion design by Saskia Day.</figcaption>
    <details class="case-study-embed__description">
        <summary>Read a description of the video</summary>
        <!-- video description from the content file: one paragraph, then an ordered list -->
    </details>
</figure>
```

5. **CSS:** add this after the `.case-study-embed__frame iframe` rule in style.css:

```css
.case-study-embed__frame video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
}

.case-study-embed__description {
    max-width: 1200px;
    margin: 1.5em auto 0;
    font-size: 1.1em;
    line-height: 1.6;
}

.case-study-embed__description summary {
    cursor: pointer;
    font-weight: bold;
    color: var(--secondary-color);
}

.case-study-embed__description summary:focus-visible {
    outline: 3px solid var(--secondary-color);
    outline-offset: 4px;
}
```

6. **Chapters:** put Chapters 01 and 03 in a `case-study-band`, as project6.html does.
7. **Stills:** show gambado-4 and gambado-3 as large single images under their sections, each in its own `case-study-gallery case-study-gallery--natural`. Don't use `case-study-image`, because it crops them on phones. Show gambado-2 and gambado-5 side by side with `case-study-gallery case-study-gallery--two case-study-gallery--natural`. No image should be cropped.
8. **projects.js:** add the project straight after `bmw-car-wrap`, with every required field from the content file.

## Rules
- Use only the facts in the content file. Don't invent results, dates, quotes, grades or tools. If something is missing, leave it out and tell me.
- Check the alt text against each image, and tell me if anything doesn't match.
- Use Australian English. Don't add libraries or change other pages.
- The existing project pages already scroll slightly sideways at 360px. Leave that alone, but don't make it worse.
- Don't commit or push.

## When finished
Check that the video plays with sound, the description opens with the keyboard, the new card shows in the carousel and under the Graphic Design filter, and the page works at 360px wide. Then list the files you changed and anything I need to check. Remind me to delete `kinetic-type-update` and `portfolio-update` before I commit.
