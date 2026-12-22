import { supabase } from "./supabase-client.js";

const app = document.querySelector(".app");
const logoutButtons = document.querySelectorAll("[data-logout]");
const loginLinks = document.querySelectorAll(".login-link[href]");
const storageMessage = document.querySelector(".sync-status span:nth-child(2)");

function showAuthState(session) {
  const isLoggedIn = Boolean(session);
  logoutButtons.forEach(button => {
    button.hidden = !isLoggedIn;
  });
  loginLinks.forEach(link => {
    link.hidden = isLoggedIn;
  });
}

async function loadAuthState() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    showAuthState(data.session);
  } catch (error) {
    storageMessage.textContent = "Could not check account status";
    storageMessage.classList.add("storage-error");
    console.error("Supabase session error:", error);
  }
}

app.addEventListener("click", async event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const logoutButton = target.closest("[data-logout]");
  if (!logoutButton) return;

  logoutButtons.forEach(button => {
    button.disabled = true;
  });

  try {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) throw error;
    window.location.replace("login.html");
  } catch (error) {
    storageMessage.textContent = "Could not log out. Please try again.";
    storageMessage.classList.add("storage-error");
    logoutButtons.forEach(button => {
      button.disabled = false;
    });
    console.error("Supabase sign-out error:", error);
  }
});

loadAuthState();
