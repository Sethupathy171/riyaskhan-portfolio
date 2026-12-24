# SKIT Technologies — Mohamed Riyaskhan S | Futuristic Tech Student Portfolio

A reusable, responsive portfolio for one student per Firebase project. No build tools or paid templates required. The theme is an original implementation inspired by the supplied futuristic purple/cyan reference. This copy is already configured for Firebase project riyaskhan-portfolio and the administrator UID provided by SKIT Technologies. Publish the supplied firestore.rules unchanged for this account. The initial portfolio is adapted from Mohamed Riyaskhan S’s supplied resume. Verify the details with the student before publishing. The supplied original student portrait is included at assets/student.webp, with initials as a fallback. Confirm the student has approved public use before publishing. The supplied email is included; phone, social links and credentials URLs are left blank until approved. No project technology stacks or screenshots were provided.

## 1. Test on your Windows PC (Firebase required for admin)

1. Extract the ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Open its terminal (Terminal > New Terminal).
4. Run `py -m http.server 8000` (or `python -m http.server 8000` if Python is installed).
5. Open http://localhost:8000/ in Chrome. Do not double-click the HTML: browser ES modules need HTTP.
6. Open http://localhost:8000/admin.html after enabling Authentication and publishing the Firestore rules. Sign in as the approved administrator.

This version is already connected to the Firebase project configuration, so local demo mode is disabled. Do not remove the configuration for deployment.

## 2. Firebase project (already registered)

1. Visit https://console.firebase.google.com/ and create a new project named for the student. Use a separate project for each paying client.
2. In Project Overview, choose Add app > Web (the </> icon). Register the app, without needing Firebase Hosting or Analytics.
3. In the Firebase Console's Project settings > General > Your apps > SDK setup and configuration, copy the web app configuration.
4. Open `assets/firebase-config.js`. Fill apiKey, authDomain, projectId and appId with the exact supplied values. Include other fields from the Firebase config if applicable. Do not paste a service account JSON, admin SDK credentials or any password into the source code.
5. The supplied adminUid is already configured; leave it unchanged for the approved user.

## 3. Admin sign-in (user supplied; confirm provider enabled)

1. In Firebase Console > Build > Authentication, click Get started.
2. Open Sign-in method and enable Email/Password. Do not enable anonymous sign-ins.
3. Open Users and click Add user. Enter the student's approved email and a unique strong password. Deliver the password securely (not in the repository).
4. Copy the new user's exact User UID from the Users list.
5. Set `adminUid` in `assets/firebase-config.js` to that UID. This UI check is not the security boundary.
6. In Authentication > Settings > Authorized domains, add YOUR-GITHUB-USERNAME.github.io (not the repository path). Add localhost for local testing if absent. Never enter a full URL or a slash path in the domain field.

## 4. Firestore security rules (mandatory)

1. In Build > Firestore Database, create the default database; choose an appropriate location for your users. Start with production/locked rules, not test mode.
2. Open the provided `firestore.rules` file. Verify the already configured UID matches the Firebase Authentication account; change only if ownership changes.
3. In the Firebase Console > Firestore Database > Rules, replace all existing rules with your updated file, then click Publish.
4. The rule allows anyone to GET only `portfolio/content` (all values here are public); only that specific authenticated UID may create or update it. Other document paths, collection list requests, and deletes are denied. A signed-in user with a different UID cannot write. The rule also limits section counts and checks basic types.
5. The Firebase web config and UID are intentionally public identifiers. Firestore rules enforce access server-side. Never store passwords, private records, confidential certificates, ID documents, personal addresses or other sensitive data in this database or public repo.

## 5. Publish the website to GitHub Pages

1. Go to https://github.com/new and create a new public repository, for example `riyaskhan-portfolio`.
2. Upload the **contents** of the extracted folder to the root of the repository (not the ZIP or a nested skit-portfolio folder). Include index.html, admin.html, resume.html, assets/, README.md, firestore.rules and .nojekyll. Ensure the assets folder structure stays intact. You may omit the test/check files.
3. Commit to the main branch.
4. Open the repository's Settings > Pages. Under Build and deployment choose Deploy from a branch. Select main and /(root), then Save.
5. Wait for the Pages deployment to finish. Under Settings > Pages, use the displayed site URL.
6. Example: `https://YOUR-GITHUB-USERNAME.github.io/riyaskhan-portfolio/`.
7. Admin URL: `https://YOUR-GITHUB-USERNAME.github.io/riyaskhan-portfolio/admin.html`.
8. Sign in with the approved student account. Review and confirm every section and click Save changes to create the Firestore document. The public page listens for changes; no GitHub commit is needed for text and URL edits after that.

## 6. Manage photos, project screenshots, certificates and resume

The budget-friendly implementation stores URLs and text in Firestore, not files. No Firebase Storage billing dependency.

- Upload the student's approved photo to assets/profile.jpg through GitHub, then enter assets/profile.jpg in the profile editor. Alternatively use a direct publicly viewable HTTPS image URL. A failed image falls back to initials.
- Upload screenshots to assets/project1.jpg etc., then use the paths in each project editor. If no screenshot is provided, the design shows an abstract tech mock-up.
- Upload the approved resume to resume.pdf at the repository root and enter resume.pdf in Contact & resume. Alternatively use a direct HTTPS URL. The included resume.html is printable and updates from Firestore or the current local demo content; no separate upload is required if you use this generated resume.
- Provide public HTTPS credential links, project demos, GitHub/LinkedIn links as needed. The supplied email address is prefilled; confirm permission before publishing it. The phone and social links are blank.
- Check the student's consent before publishing their photo, email, phone or resume. Avoid unnecessary personal data.
- Save changes after editing or adding/removing entries. The admin dashboard includes a JSON backup download. To restore a backup, use the Firebase Console to change the content document or manually re-enter the content; there is no import feature.

## 7. Verify before client handover

- Public site opens in an incognito window without authentication.
- Sign in with the approved account, change a project, save, and verify in the public tab and resume.
- Add an additional test Authentication user with a different UID. Confirm access is denied by the panel and by Firestore Rules Playground using that UID. Remove the test user after testing.
- In Firestore Rules Playground test unauthenticated GET portfolio/content (allow), unauthenticated write (deny), another UID write (deny), approved UID update with a valid complete portfolio document (allow), and arbitrary path reads/writes (deny).
- Check mobile layout, every public link, resume, and image. Verify all real student content and media.
- Sign out and confirm the login screen is restored. Transfer the relevant GitHub/Firebase project ownership/access and rotate credentials as needed.

## 8. Scope and cost

One portfolio and one approved admin; reusable across clients with separate Firebase projects. Public portfolio and authenticated CMS, local demo mode, URL-based media, lightweight canvas animation, and JSON backup. No custom 3D rendering, paid services, file-upload system, enquiry database, analytics, or multi-tenant management. GitHub Pages and Firebase are subject to their free-tier limits and terms; monitor current Firebase usage and quotas. Custom domains and any paid services are client expenses.

## 9. Source files

- index.html / assets/public.js: public portfolio
- admin.html / assets/admin.js / assets/admin.css: admin CMS
- assets/style.css / assets/network.js: responsive theme and particle animation
- assets/sample.js: resume-based initial student data
- assets/firebase-config.js: Firebase web configuration / approved admin UID
- assets/backend.js: Firebase Authentication and Firestore (modular browser SDK)
- firestore.rules: server-side restrictions
- resume.html / assets/resume.js / assets/resume.css: live printable resume
- .nojekyll: static GitHub Pages deployment

Official references:
- Firebase web setup: https://firebase.google.com/docs/web/setup
- Firebase CDN SDK setup: https://firebase.google.com/docs/web/alt-setup
- Firebase Auth password sign-in: https://firebase.google.com/docs/auth/web/password-auth
- Firestore rules: https://firebase.google.com/docs/firestore/security/get-started
- GitHub Pages source configuration: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Developed for SKIT Technologies | Turning Ideas into Digital Solutions.
