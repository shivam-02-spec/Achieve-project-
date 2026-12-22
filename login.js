import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://vcxnjlcxswvvawgbhzej.supabase.co";
const SUPABASE_KEY = "sb_publishable_9VQLsr1O-PHHFSEq7U69-Q_ClIFKw4O";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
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

accountForm.addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value;

  accountSubmit.disabled = true;
  accountSubmit.textContent = "Please wait...";
  authMessage.style.color = "#a33b35";
  authMessage.textContent = "";

  try {
    if (mode === "signup") {
      const name = document.getElementById("full-name").value.trim();
      const rollNumber = document.getElementById("roll-number").value.trim();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            roll_number: rollNumber
          }
        }
      });

      if (error) throw error;

      if (data.session) {
        window.location.href = "index.html";
      } else {
        authMessage.style.color = "#16834a";
        authMessage.textContent = "Account created! Check your email to confirm your account.";
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "index.html";
    }
  } catch (error) {
    authMessage.textContent = error.message;
  } finally {
    accountSubmit.disabled = false;
    accountSubmit.textContent = mode === "signup" ? "Create account" : "Sign in";
  }
});

async function redirectAuthenticatedUser() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (data.session) window.location.replace("index.html");
  } catch (error) {
    authMessage.textContent = `Could not check your session: ${error.message}`;
  }
}

redirectAuthenticatedUser();
