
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

No installation or build step is needed. Open `index.html` in a browser, or use VS Code’s **Live Server** extension.

## Offline storage

The app saves tasks, lists, and theme preferences in your browser’s `localStorage`. Data stays there across app and computer restarts, but it does not sync to another browser or device. Clearing browser data may erase it.

## Project files

- `index.html` — app layout
- `style.css` — styling and responsive layout
- `app.js` — task behavior and local storage

## Not included yet

Login, cloud sync, groups, and teacher assignment/submission features are not implemented yet. Those will require an authentication provider and backend.


