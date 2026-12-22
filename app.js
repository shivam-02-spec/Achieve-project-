const TASKS_KEY = "todo-tasks";
const THEME_KEY = "todo-theme";
const LISTS_KEY = "todo-lists";
const SELECTED_LIST_KEY = "todo-selected-list";
const STUDENT_DEFAULTS_KEY = "todo-student-defaults-seeded-v1";

const defaultTasks = [
  { id: "student-lecture-notes", title: "Review today's lecture notes", completed: false, important: false, list: "My Day", scheduledDate: null },
  { id: "student-assignment", title: "Finish assignment due this week", completed: false, important: true, list: "My Day", scheduledDate: null },
  { id: "student-class-prep", title: "Prepare questions for next class", completed: false, important: false, list: "My Day", scheduledDate: null },
  { id: "student-lab-report", title: "Complete the lab report", completed: false, important: true, list: "Work", scheduledDate: null },
  { id: "student-quiz-study", title: "Study for the upcoming quiz", completed: false, important: true, list: "Work", scheduledDate: null },
  { id: "student-deadlines", title: "Check course portal deadlines", completed: false, important: false, list: "Work", scheduledDate: null },
  { id: "student-groceries-produce", title: "Buy fruit and vegetables", completed: false, important: false, list: "Groceries", scheduledDate: null },
  { id: "student-groceries-breakfast", title: "Get milk, eggs, and breakfast items", completed: false, important: false, list: "Groceries", scheduledDate: null },
  { id: "student-groceries-snacks", title: "Restock snacks for campus", completed: false, important: false, list: "Groceries", scheduledDate: null }
];

const app = document.querySelector(".app");
const taskItems = document.getElementById("task-items");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const customListItems = document.getElementById("custom-list-items");
const newListDialog = document.getElementById("new-list-dialog");
const newListForm = document.getElementById("new-list-form");
const newListInput = document.getElementById("new-list-name");
const newListError = document.getElementById("new-list-error");
const deleteListDialog = document.getElementById("delete-list-dialog");
const deleteListForm = document.getElementById("delete-list-form");
const deleteListMessage = document.getElementById("delete-list-message");
const scheduleDialog = document.getElementById("schedule-dialog");
const scheduleForm = document.getElementById("schedule-form");
const scheduleDateInput = document.getElementById("schedule-date");
const scheduleTaskName = document.getElementById("schedule-task-name");
const pageTitle = document.getElementById("page-title");
const storageMessage = document.querySelector(".sync-status span:last-child");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
let lists = loadLists();
let selectedList = loadSelectedList();
let tasks = loadTasks();
let currentView = "my-day";
let currentTaskId = null;
let pendingListName = null;

function showStorageMessage(message, isError) {
  storageMessage.textContent = message;
  storageMessage.classList.toggle("storage-error", isError);
}

function loadLists() {
  try {
    const savedLists = localStorage.getItem(LISTS_KEY);
    if (savedLists === null) {
      const initialLists = ["Work", "Groceries"];
      localStorage.setItem(LISTS_KEY, JSON.stringify(initialLists));
      return initialLists;
    }

    const parsedLists = JSON.parse(savedLists);
    const names = new Set();
    if (!Array.isArray(parsedLists) || !parsedLists.every(name => {
      if (typeof name !== "string" || !name.trim() || name.toLowerCase() === "my day") return false;
      const normalizedName = name.trim().toLowerCase();
      if (names.has(normalizedName)) return false;
      names.add(normalizedName);
      return true;
    })) {
      throw new Error("Saved todo lists are invalid.");
    }
    return parsedLists.map(name => name.trim());
  } catch (error) {
    showStorageMessage("Could not load saved lists", true);
    console.error("Todo list storage error:", error);
    return ["Work", "Groceries"];
  }
}

function saveLists() {
  try {
    localStorage.setItem(LISTS_KEY, JSON.stringify(lists));
    showStorageMessage("Saved on this device", false);
  } catch (error) {
    showStorageMessage("Could not save lists", true);
    console.error("Todo list storage error:", error);
  }
}

function loadSelectedList() {
  try {
    const savedList = localStorage.getItem(SELECTED_LIST_KEY);
    return savedList === "My Day" || lists.includes(savedList) ? savedList : "My Day";
  } catch (error) {
    showStorageMessage("Could not load selected list", true);
    console.error("Todo list storage error:", error);
    return "My Day";
  }
}

function saveSelectedList() {
  try {
    localStorage.setItem(SELECTED_LIST_KEY, selectedList);
  } catch (error) {
    showStorageMessage("Could not save selected list", true);
    console.error("Todo list storage error:", error);
  }
}

function isTask(value) {
  return value &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.completed === "boolean" &&
    typeof value.important === "boolean" &&
    (value.list === undefined || typeof value.list === "string") &&
    (value.scheduledDate === undefined || value.scheduledDate === null || isDateKey(value.scheduledDate));
}

function isDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(TASKS_KEY);
    if (savedTasks === null) {
      localStorage.setItem(TASKS_KEY, JSON.stringify(defaultTasks));
      localStorage.setItem(STUDENT_DEFAULTS_KEY, "true");
      return defaultTasks.map(task => ({ ...task }));
    }

    const parsedTasks = JSON.parse(savedTasks);
    if (!Array.isArray(parsedTasks) || !parsedTasks.every(isTask)) {
      throw new Error("Saved todo data is invalid.");
    }
    const loadedTasks = parsedTasks.map(task => ({
      ...task,
      list: typeof task.list === "string" ? task.list : "My Day",
      scheduledDate: typeof task.scheduledDate === "string" ? task.scheduledDate : null
    }));

    if (localStorage.getItem(STUDENT_DEFAULTS_KEY) !== "true") {
      const taskIds = new Set(loadedTasks.map(task => task.id));
      const missingDefaults = defaultTasks.filter(task => !taskIds.has(task.id));
      if (missingDefaults.length) {
        loadedTasks.push(...missingDefaults);
        localStorage.setItem(TASKS_KEY, JSON.stringify(loadedTasks));
      }
      localStorage.setItem(STUDENT_DEFAULTS_KEY, "true");
    }

    return loadedTasks;
  } catch (error) {
    showStorageMessage("Could not load saved tasks", true);
    console.error("Todo storage error:", error);
    return defaultTasks.map(task => ({ ...task }));
  }
}

function saveTasks() {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    showStorageMessage("Saved on this device", false);
  } catch (error) {
    showStorageMessage("Could not save tasks", true);
    console.error("Todo storage error:", error);
  }
}

function getTodayKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" })
    .format(new Date(year, month - 1, day));
}

function getVisibleTasks() {
  if (currentView === "important") return tasks.filter(task => task.important);
  if (currentView === "scheduled") {
    return tasks
      .filter(task => task.scheduledDate)
      .sort((first, second) => first.scheduledDate.localeCompare(second.scheduledDate));
  }
  if (currentView === "list") return tasks.filter(task => task.list === selectedList);

  const today = getTodayKey();
  const dayTasks = tasks.filter(task => task.scheduledDate
    ? task.scheduledDate <= today
    : task.list === "My Day");
  return dayTasks
    .filter(task => !task.completed)
    .concat(dayTasks.filter(task => task.completed));
}

function renderLists() {
  customListItems.replaceChildren();

  lists.forEach(name => {
    const row = document.createElement("div");
    row.className = "custom-list-row";

    const link = document.createElement("a");
    const isSelected = currentView === "list" && selectedList === name;
    link.className = `list-link${isSelected ? " selected" : ""}`;
    link.href = "#";
    link.dataset.list = name;
    if (isSelected) link.setAttribute("aria-current", "page");

    const icon = document.createElement("span");
    icon.className = `list-icon ${name.toLowerCase() === "groceries" ? "grocery-icon" : "work-icon"}`;
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = name.toLowerCase() === "groceries" ? "▣" : "▤";
    link.append(icon, document.createTextNode(name));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-list";
    deleteButton.type = "button";
    deleteButton.dataset.list = name;
    deleteButton.textContent = "🗑";
    deleteButton.setAttribute("aria-label", `Delete ${name} list`);

    row.append(link, deleteButton);
    customListItems.append(row);
  });

  document.querySelectorAll(".smart-lists [data-view]").forEach(link => {
    const isSelected = link.dataset.view === currentView;
    link.classList.toggle("selected", isSelected);
    if (isSelected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const viewTitles = { "my-day": "My Day", important: "Important", scheduled: "Scheduled" };
  pageTitle.textContent = currentView === "list" ? selectedList : viewTitles[currentView];
  document.querySelector(".topbar-label").textContent = pageTitle.textContent;
  taskForm.hidden = currentView === "important" || currentView === "scheduled";
}

function renderTasks() {
  taskItems.replaceChildren();
  const visibleTasks = getVisibleTasks();

  if (visibleTasks.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-tasks";
    if (currentView === "important") emptyMessage.textContent = "No important tasks yet.";
    else if (currentView === "scheduled") emptyMessage.textContent = "No scheduled tasks yet.";
    else if (currentView === "my-day") emptyMessage.textContent = "You’re all caught up.";
    else emptyMessage.textContent = "This list is empty. Add a task to get started.";
    taskItems.append(emptyMessage);
    return;
  }

  visibleTasks.forEach(task => {
    const row = document.createElement("article");
    row.className = `task-row${task.completed ? " completed" : ""}`;
    row.dataset.taskId = task.id;

    const label = document.createElement("label");
    label.className = "task-toggle";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `${task.completed ? "Mark" : "Complete"} ${task.title}`);

    const checkmark = document.createElement("span");
    checkmark.className = "checkmark";
    checkmark.setAttribute("aria-hidden", "true");
    label.append(checkbox, checkmark);

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const scheduleButton = document.createElement("button");
    scheduleButton.className = "schedule-button";
    scheduleButton.type = "button";
    scheduleButton.textContent = task.scheduledDate ? `◷ ${formatDateKey(task.scheduledDate)}` : "◷ Schedule";
    scheduleButton.setAttribute("aria-label", `${task.scheduledDate ? "Change date for" : "Schedule"} ${task.title}`);
    scheduleButton.title = task.scheduledDate ? `Scheduled for ${formatDateKey(task.scheduledDate)}` : "Schedule task";

    const importantButton = document.createElement("button");
    importantButton.className = `important${task.important ? " is-important" : ""}`;
    importantButton.type = "button";
    importantButton.textContent = task.important ? "★" : "☆";
    importantButton.setAttribute("aria-pressed", String(task.important));
    importantButton.setAttribute("aria-label", `${task.important ? "Remove" : "Mark"} ${task.title} ${task.important ? "from" : "as"} important`);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task";
    deleteButton.type = "button";
    deleteButton.textContent = "🗑";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

    row.append(label, title, scheduleButton, importantButton, deleteButton);
    taskItems.append(row);
  });
}

function updateThemeButton(isDark) {
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
}

try {
  const isDark = localStorage.getItem(THEME_KEY) === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  updateThemeButton(isDark);
} catch (error) {
  showStorageMessage("Theme preference could not be loaded", true);
  console.error("Todo theme storage error:", error);
}

app.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (target.closest("#theme-toggle")) {
    const isDark = document.body.classList.toggle("dark-mode");
    updateThemeButton(isDark);
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (error) {
      showStorageMessage("Theme preference could not be saved", true);
      console.error("Todo theme storage error:", error);
    }
    return;
  }

  if (target.closest(".new-list")) {
    newListForm.reset();
    newListError.textContent = "";
    newListDialog.showModal();
    newListInput.focus();
    return;
  }

  const deleteListButton = target.closest(".delete-list");
  if (deleteListButton) {
    pendingListName = deleteListButton.dataset.list;
    const taskCount = tasks.filter(task => task.list === pendingListName).length;
    deleteListMessage.textContent = taskCount
      ? `Delete "${pendingListName}" and its ${taskCount} task${taskCount === 1 ? "" : "s"}? This can't be undone.`
      : `Delete "${pendingListName}"? This can't be undone.`;
    deleteListDialog.showModal();
    return;
  }

  const scheduleButton = target.closest(".schedule-button");
  if (scheduleButton) {
    const row = scheduleButton.closest(".task-row");
    const task = tasks.find(item => item.id === row.dataset.taskId);
    if (!task) return;

    currentTaskId = task.id;
    scheduleTaskName.textContent = task.title;
    scheduleDateInput.value = task.scheduledDate || "";
    scheduleDialog.querySelector("[data-clear-schedule]").hidden = !task.scheduledDate;
    scheduleDialog.showModal();
    scheduleDateInput.focus();
    return;
  }

  if (target.closest("[data-clear-schedule]")) {
    const task = tasks.find(item => item.id === currentTaskId);
    if (task) {
      task.scheduledDate = null;
      saveTasks();
      renderTasks();
    }
    scheduleDialog.close();
    currentTaskId = null;
    return;
  }

  const closeButton = target.closest("[data-dialog-close]");
  if (closeButton) {
    const dialog = closeButton.closest("dialog");
    dialog.close();
    if (dialog === scheduleDialog) currentTaskId = null;
    return;
  }

  const viewLink = target.closest(".list-link[data-view]");
  if (viewLink) {
    event.preventDefault();
    currentView = viewLink.dataset.view;
    renderLists();
    renderTasks();
    return;
  }

  const listLink = target.closest(".list-link[data-list]");
  if (listLink) {
    event.preventDefault();
    selectedList = listLink.dataset.list;
    currentView = "list";
    saveSelectedList();
    renderLists();
    renderTasks();
    return;
  }

  const button = target.closest(".important");
  if (button) {
    const row = button.closest(".task-row");
    const task = tasks.find(item => item.id === row.dataset.taskId);
    if (!task) return;

    task.important = !task.important;
    saveTasks();
    renderTasks();
    return;
  }

  const deleteButton = target.closest(".delete-task");
  if (!deleteButton) return;
  const row = deleteButton.closest(".task-row");
  tasks = tasks.filter(task => task.id !== row.dataset.taskId);
  saveTasks();
  renderTasks();
});

app.addEventListener("change", event => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.matches(".task-toggle input")) return;
  const row = target.closest(".task-row");
  const task = tasks.find(item => item.id === row.dataset.taskId);
  if (!task) return;

  task.completed = target.checked;
  saveTasks();
  renderTasks();
});

app.addEventListener("submit", event => {
  if (event.target === deleteListForm) {
    event.preventDefault();
    if (!pendingListName || !lists.includes(pendingListName)) return;

    lists = lists.filter(name => name !== pendingListName);
    tasks = tasks.filter(task => task.list !== pendingListName);
    if (selectedList === pendingListName) {
      selectedList = "My Day";
      if (currentView === "list") currentView = "my-day";
      saveSelectedList();
    }

    saveLists();
    saveTasks();
    renderLists();
    renderTasks();
    deleteListDialog.close();
    pendingListName = null;
    return;
  }

  if (event.target === scheduleForm) {
    event.preventDefault();
    const task = tasks.find(item => item.id === currentTaskId);
    if (!task) return;

    task.scheduledDate = scheduleDateInput.value;
    saveTasks();
    renderTasks();
    scheduleDialog.close();
    currentTaskId = null;
    return;
  }

  if (event.target === newListForm) {
    event.preventDefault();
    const name = newListInput.value.trim();
    const duplicate = lists.some(list => list.toLowerCase() === name.toLowerCase());
    if (duplicate) {
      newListError.textContent = "A list with this name already exists.";
      newListInput.focus();
      return;
    }

    lists.push(name);
    selectedList = name;
    currentView = "list";
    saveLists();
    saveSelectedList();
    renderLists();
    renderTasks();
    newListDialog.close();
    newListForm.reset();
    return;
  }

  if (event.target !== taskForm) return;
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  tasks.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title,
    completed: false,
    important: false,
    list: currentView === "list" ? selectedList : "My Day",
    scheduledDate: null
  });
  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput.focus();
});

app.addEventListener("input", event => {
  if (event.target === newListInput) newListError.textContent = "";
});

document.querySelector(".date").textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
}).format(new Date());

renderLists();
renderTasks();
