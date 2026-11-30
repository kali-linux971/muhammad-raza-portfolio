MUHAMMAD RAZA PORTFOLIO — VERSION 3.0
======================================

WHAT'S INCLUDED
- index.html, styles.css, script.js, config.js
- Responsive layouts for phones, tablets and desktops
- Dark/light theme, live clock, typing animation, project search and filters
- Keyboard command palette (Ctrl+K)
- Safe simulated terminal (does not run computer commands)
- Optional GitHub public repository preview
- Private message form integration (requires Formspree setup)
- No submitted names/messages are displayed in a public review feed

RUN LOCALLY
1. Extract this ZIP.
2. Open the folder.
3. Double-click index.html.

ENABLE PRIVATE MESSAGES (REQUIRED BEFORE PUBLISHING)
The form is intentionally not connected to a real inbox until the site owner configures it.
1. The site owner should create their own Formspree account at https://formspree.io/.
2. Create a new form and set the destination email in Formspree.
3. Verify/control the destination inbox using Formspree's verification process.
4. Copy the form endpoint. It looks like https://formspree.io/f/xxxxxxxx.
5. Open config.js in a text editor.
6. Replace the empty formspreeEndpoint value with that endpoint.
7. Save config.js and upload the updated file to GitHub.
8. Send a test submission and confirm it arrives in the intended private inbox/dashboard.

IMPORTANT PRIVACY NOTES
- Form submissions are sent to the configured Formspree account/inbox and are not displayed publicly by this website.
- The owner must review Formspree's current privacy, retention, plan and spam-protection terms before using it.
- Do not put passwords, secret API keys or email passwords in config.js.
- Do not ask visitors to submit passwords, payment details or other sensitive information.
- The form cannot receive messages until the endpoint is configured and verified.
- Email field is optional. Name and message are required.
- This is not a private admin dashboard; the owner accesses submissions through the form provider's account.

CUSTOMIZE
- config.js: add the owner's email, public GitHub username, social profile URLs and Formspree endpoint.
- index.html: replace sample project descriptions with real completed projects.
- Add a real resume only if the owner wants it public. Do not publish private personal details.

PUBLISH ON GITHUB PAGES
Upload the contents of this folder (not the outer folder) to the root of the existing repository.
Keep index.html at repository root. Commit changes. GitHub Pages should be set to:
Settings > Pages > Deploy from a branch > main > /(root).

The project uses plain HTML, CSS and JavaScript. No build step or package installation is required.


VERSION 3.1 UPDATE
- Restored the Version 2 inspired Projects section, including four visual category cards, search, filters, and featured-project panel.
- Restored the hero-portrait.png asset from Version 2 so the package includes the original portrait image.
- After uploading to GitHub, re-enter your own Formspree endpoint in config.js if it is not already present in your local copy.


VERSION 3.4 UPDATE
- Home section only: replaced the hero portrait with the latest supplied profile photograph.
- Stacked the profile photograph above the code-window graphic on desktop and mobile.
- About section and all other website sections/features remain unchanged from Version 3.3.
- The Formspree endpoint in this source package is blank; restore your own endpoint in config.js before uploading if you have configured it locally.
