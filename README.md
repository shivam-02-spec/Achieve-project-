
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

No installation or build step is needed. Open `login.html` for the sign-in page or `index.html` to open the app directly. You can also use VS Code’s **Live Server** extension.

## Offline storage

The app saves tasks, lists, and theme preferences in your browser’s `localStorage`. Data stays there across app and computer restarts, but it does not sync to another browser or device. Clearing browser data may erase it.

## Project files

- `index.html` — app layout
- `style.css` — styling and responsive layout
- `app.js` — task behavior and local storage
- `login.html`, `login.css`, `login.js` — sign-in and create-account page with offline access

## Not included yet

The login page is currently a UI only; Supabase authentication, cloud sync, groups, and teacher assignment/submission features are not connected yet. These features require Supabase project configuration and backend setup.


