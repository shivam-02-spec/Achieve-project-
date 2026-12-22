
# Achieve

Achieve is a simple, offline-first student to-do app built with HTML, CSS, and JavaScript. Tasks and lists are saved in your browser, so you can use the app without an account or internet connection.

## Features

- Add tasks to **My Day** and custom lists such as **Work** and **Groceries**.
- Star tasks to show them in **Important**.
- Schedule tasks to see them in **Scheduled** and **My Day** when they’re due.
- Completed tasks move to the bottom of **My Day**.
- Delete tasks or custom lists. Deleting a list also deletes its tasks, after confirmation.
- Switch between light and dark themes.
- College-student starter tasks are added once without replacing existing tasks.

## Run the app

No installation or build step is needed. Use VS Code’s **Live Server** extension for login and sign-out; the Supabase JavaScript module requires an HTTP server. Open `index.html` directly for offline-only use.

## Offline storage

The app saves tasks, lists, and theme preferences in your browser’s `localStorage`. Data stays there across app and computer restarts, but it does not sync to another browser or device. Clearing browser data may erase it.

## Project files

- `index.html` — app layout
- `style.css` — styling and responsive layout
- `app.js` — task behavior and local storage
- `login.html`, `login.css`, `login.js` — Supabase sign-in and create-account page with offline access
- `supabase-client.js`, `app-auth.js` — shared Supabase client and app sign-out behavior

## Not included yet

The login and registration code is wired to Supabase, but the Email provider and local redirect URLs must be enabled in the Supabase dashboard. Tasks are still stored locally in the browser and are not associated with accounts or synced to the cloud. Groups and teacher assignment/submission features are not implemented yet.


