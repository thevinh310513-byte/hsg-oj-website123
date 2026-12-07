# HSG Tin học Online Judge

`index.html` is the HSG-OJ page. GitHub Pages deployment is configured in `.github/workflows/pages.yml`; it builds the static site, creates a matching sitemap and robots file, then deploys on pushes to `main`.

## Publish on GitHub Pages

1. Create a GitHub repository and upload the project files, including the hidden `.github` folder and `.nojekyll` file. Do not upload passwords, service-account JSON files, private keys, or student data.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
3. Push the files to the `main` branch, or run **Actions → Deploy HSG-OJ to GitHub Pages → Run workflow**. When the workflow finishes, GitHub shows the public URL under **Settings → Pages**.
4. Future pushes to `main` redeploy the site automatically. For a repository named `username.github.io`, the site is at the domain root; other repositories use a path such as `/repository-name/`.

This package contains the Firebase web configuration for project `hsg-oj`. Firebase web configuration is visible to site visitors by design; it is not a private server key. The Firestore database has been created in production mode, whose initial rules deny all reads and writes. As a result, cloud synchronization is not ready yet and the page may fall back to local browser storage. Keep those rules locked until the account and authorization design has been secured. Do not use real student accounts, email addresses, personal information, or private submissions yet.

## Firebase setup for accounts that survive browser/device changes

The page currently uses anonymous Firebase Authentication for database access and also contains a custom username/password system whose account and role checks run in browser code. That custom system is not a secure authorization boundary. Do not enable broad Firestore read/write rules: every visitor can create an anonymous Firebase identity. Before using real accounts or submissions, migrate durable accounts to Firebase Authentication, enforce admin access in Firestore Security Rules or trusted server code, and have a parent/guardian review the privacy and data-storage setup.

1. Create a Firebase project and a Web app in Firebase Console.
2. **Anonymous** is enabled in the current Firebase project; Google sign-in is not used by this package.
3. The Firestore database exists, but its current production rules deny all access. Do not publish permissive rules just to make the site sync; first implement and review secure account access and privacy handling.
4. The web app configuration is already in `firebase-config.js`. It identifies the Firebase project and must not be treated as a secret.
5. Add the deployed website domain under Firebase Authentication → Settings → Authorized domains if Firebase requires it.
6. Deploy with GitHub Pages or Firebase Hosting. The project provides `firebase.json` for Firebase Hosting.

Until the data model and Firestore rules are safely implemented, use only test data. Browser `localStorage` survives reloads in that browser profile, but it does not sync to another browser/device and can be lost if site data is cleared or the origin changes.

## Admin account

The app includes the `vinhadmin` root account and prevents it from being demoted or deleted in the interface. The admin panel supports promoting users, demoting admins, and permanently deleting non-root accounts. These role and password checks currently run in browser JavaScript, so they are not secure against someone who modifies the page or database. On GitHub Pages with Firebase unset, accounts exist only in each browser profile and are not shared. Before using real accounts or submissions on a public site, move authentication and role changes to trusted server code and enforce access in Firestore Rules. Never use open Firestore Rules.

## Submission history

The page records each submission's username, problem, timestamp, compiler, submitted source, score, verdict, and per-test outcomes. Students see their own entries. Admins and the root Super Admin can review submissions from all accounts for the currently selected problem. Entries are stored in browser `localStorage`; when Firebase is configured, new submissions are also written to `artifacts/{appId}/public/data/oj_submissions` and admins load that collection. Without Firebase configuration, admins can only see entries saved in the current browser profile. The current client-side role checks and public collection path are not a secure authorization boundary. Before using real student code on a public site, implement server-side authorization and Firestore rules so only the submitter and authorized admins can read submissions.

## New practice problems

Problems 16–25 add ten binary search, greedy, and sliding-window exercises, each with 50 input/output test cases. Legacy browser and Firestore problem lists receive the new problems and test expansion once without replacing existing problem data. Problem 21 defines the missing condition as finding the smallest positive `X` for which `floor(X/1) + ... + floor(X/N) >= K`.

Problems 26–40 add fifteen sliding-window exercises. Each has two explained examples and three scored subtasks (20/30/50 points), with 20 generated cases per subtask. Full subtasks use larger input limits; the generators keep inputs within the stated constraints. Problem 29 follows the pasted statement: every letter that appears in the selected interval must occur at least K times, while absent letters do not matter. Its fixed 26-letter alphabet allows an O(26N) reference solution.

## C++ browser engine

The browser engine now expands common object-like and function-like `#define` macros, supports simple `#ifdef`/`#ifndef` and `#if 0`/`#if 1`, and accepts `signed main()` and `long long main()` forms used in common school solutions. It remains a C++-to-JavaScript simulator rather than a full GCC compiler; advanced preprocessor directives, macro stringification/token-pasting, and other unsupported C++ features can still fail.

## Python 3 and account profiles

The IDE supports Python 3 through the official Pyodide WebAssembly runtime in a module Web Worker. If a browser blocks Workers (for example, under a restricted local-file origin), the IDE falls back to running Pyodide in the page. The first Python run needs an Internet connection to load the runtime; syntax errors are reported as CE and execution exceptions as RE. Worker runs have a five-second per-test timeout; the main-thread fallback cannot safely interrupt an infinite loop. Standard input/output is supported, along with the configured input/output filenames for file-mode problems. The user menu in the header opens the profile editor or logs out. Profiles store an optional full name and a required default language (`cpp17` or `python3`) in local storage and, when configured, Firestore.

## Custom domain and Google Search

The GitHub Pages workflow generates `robots.txt` and `sitemap.xml` for the actual Pages URL on each deployment. A GitHub Pages custom domain can be added under **Settings → Pages → Custom domain** after configuring the domain's DNS records. The earlier intended domain `oj.vinhhsg.com` is not configured by this repository; only add it if you control that domain and GitHub confirms the DNS setup. Once the site is live, it can be submitted to Google Search Console; indexing may take time and is not guaranteed.

## Contest reload behavior

Contest mode, the active contest, and selected problem are saved in the current browser profile and restored after reload. The countdown is recalculated from the contest start time and duration. This state does not sync between browsers/devices.

## Problem input/output modes

Admins choose one combined mode: standard `stdin → stdout`, or file I/O that reads an input file and writes an output file. File mode requires both names. The names appear in the problem header, and the starter code plus `+ freopen` snippet use them. The browser judge emulates the common `freopen(..., stdin/stdout)` pattern by routing test input and captured output through its virtual streams; it does not create actual files, so `ifstream`/`ofstream` filesystem access is not supported by this engine.


