# Ocean Engineering Hub

An English-language static portal for independently maintained marine engineering research websites. Inspired by the clear hierarchy and application cards in the supplied Siemens screenshots. This is an independent research website.

## Preview
Open index.html in a browser. No build, MATLAB service, API key or package installation is required. The ocean background is a decorative SVG animation, not a hydrodynamic simulation. The pause control and reduced-motion preference are supported.

## Add an application
Edit applications.js and copy an entry. Place the image in assets/.
- Image: 16:9; 1600 × 900 px recommended. WebP/JPG/PNG, preferably below 500 KB.
- English title: maximum 50 characters including spaces.
- English introduction: maximum 30 words.
- Supply author IDs from authors.js, category, published HTTPS website URL and optional source repository. Each application supports an authors array for single or multiple authors.
- Keep the important subject in the middle of the image. Avoid small text in covers.
- Only include material approved for public display.

Cards are equal in size within the desktop grid. The grid uses three columns on wide screens and one on phones. Links open the published module in a new tab. The portal currently contains one published FCS–USV application and nine named team placeholders. Upcoming cards have no destination URL and are not links. The Sort by control supports Featured, Name (A–Z), and Name (Z–A).

## GitHub Pages
Upload index.html, styles.css, app.js, applications.js, authors.js, .nojekyll and assets/ into the portal repository. Enable Pages for the root of the selected publishing branch. Relative resource paths support project-site subdirectories.
Keep .qa/ out of deployment. Published website: https://zachary131ucl.github.io/ocean-engineering-hub/

## Current evidence
The live application links to the already public FCS–USV simulation. Each module retains its own assumptions and limitations. Site title and introduction are provisional.

## Author portraits
Team portraits are stored in assets/authors/. Source profile links and original image URLs are recorded in assets/authors/sources.json. A missing portrait uses initials. The published FCS–USV application is credited to Zachary Wu. Other team members have clearly marked upcoming placeholders. The contributor instructions are in SUBMISSION-GUIDE.txt and are not shown on the public homepage.
