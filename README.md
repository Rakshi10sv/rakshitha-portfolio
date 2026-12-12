# Rakshitha S V — developer portfolio

Dependency-free static website (HTML, CSS, JavaScript). No build step or npm packages. The preferred React stack was not used because package registry access was unavailable in the build environment.

## Run locally (Windows)
Extract the ZIP, open the folder in VS Code, then run `python -m http.server 8000` in its terminal. Visit http://localhost:8000. Alternatively use VS Code Live Server.

## Contact delivery (required before publishing)
1. Create a Formspree account at https://formspree.io and create a form.
2. Configure and verify the destination email (your resume email is already used for the mailto link).
3. Copy the endpoint `https://formspree.io/f/FORM_ID` into `formEndpoint` in `data.js`.
4. Enable provider spam filtering and CAPTCHA if available for your account. The site includes a honeypot and browser validation, but provider-side controls are necessary for abuse prevention.
5. Submit a real test message on the deployed site and confirm receipt in your inbox. No success is displayed unless the provider returns an HTTP success status. Until configured, the form explicitly reports that it cannot send.

## Update content
- `data.js`: skills, learning roadmap, projects, project URLs, education, experience and certificates. Move skills from learning to verified only after practical use. Add HTTPS repo/demo URLs to enable buttons. Project visuals are conceptual diagrams, not screenshots.
- `assets/profile.webp`: replace with your photograph (same filename or edit index.html).
- `assets/resume.pdf`: replace with the latest PDF. The original supplied PDF includes phone number and an older GitHub URL; review before public deployment.
- `index.html`: headline, biography, social links, email and SEO metadata.
- `styles.css`: theme and responsive layout.

## Deploy
Vercel: upload the folder to a new GitHub repository, import it at https://vercel.com/new, select Other framework, leave build command empty and use the repository root as output (or default static settings). Deploy and copy the assigned URL.
Netlify: visit https://app.netlify.com/drop and drag the extracted folder containing index.html into the drop area. Copy the assigned URL. Configure Formspree before deployment and retest after updates.

## Verification
Local HTTP and JavaScript syntax checks are possible without dependencies. Browser interaction, external social links, mobile rendering and real email delivery require a browser/network and configured account. No public deployment was performed. RAG implementation details and individual research contribution remain to be confirmed; no repository or demo URLs were invented.
