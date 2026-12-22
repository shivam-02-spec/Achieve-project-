const accountForm = document.getElementById("account-form");
const signupFields = document.getElementById("signup-fields");
const accountSubmit = document.getElementById("account-submit");
const authMessage = document.getElementById("auth-message");
const passwordInput = document.getElementById("password");
const authTabs = document.querySelector(".auth-tabs");
let mode = "signin";

authTabs.addEventListener("click", event => {
  const tab = event.target.closest("[data-mode]");
  if (!tab) return;

  mode = tab.dataset.mode;
  authTabs.querySelectorAll("[data-mode]").forEach(button => {
    const isSelected = button === tab;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-selected", String(isSelected));
  });

  signupFields.hidden = mode !== "signup";
  passwordInput.autocomplete = mode === "signup" ? "new-password" : "current-password";
  accountSubmit.textContent = mode === "signup" ? "Create account" : "Sign in";
  document.getElementById("auth-heading").textContent = mode === "signup" ? "Create your account" : "Welcome back";
  authMessage.textContent = "";
});

accountForm.addEventListener("submit", event => {
  event.preventDefault();
  authMessage.textContent = "Supabase sign-in is not connected yet. Continue offline to use the app, or configure Supabase to enable accounts.";
});
