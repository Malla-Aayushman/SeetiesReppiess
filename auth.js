(function () {
  const script = document.querySelector("script[data-mode]");
  const mode = script ? script.dataset.mode : "login";
  const form = document.getElementById("auth-form");
  const error = document.getElementById("auth-error");
  const button = form.querySelector(".auth-btn");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const confirmInput = document.getElementById("re_password");
  const idleText = mode === "login" ? "Log in" : "Create account";

  function showError(message, input) {
    error.textContent = message;
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
    }
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    error.textContent = "";
    [usernameInput, passwordInput, confirmInput].forEach((input) => {
      if (input) input.removeAttribute("aria-invalid");
    });

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username) {
      showError("Please enter your username.", usernameInput);
      return;
    }
    if (!password) {
      showError("Please enter your password.", passwordInput);
      return;
    }
    if (mode === "register") {
      if (username.length < 4) {
        showError("Username must be at least 4 characters.", usernameInput);
        return;
      }

      if (username.length > 20) {
        showError("Username cannot be longer than 20 characters.", usernameInput);
        return;
      }

      if (!/[A-Za-z]/.test(username)) {
        showError("Username must include at least one letter.", usernameInput);
        return;
      }

      if (!/^[A-Za-z0-9_]+$/.test(username)) {
        showError("Username can only contain letters, numbers, and underscores. No spaces or other symbols.", usernameInput);
        return;

      }
      if ([...password].length < 4) {
        showError("Please use at least 4 characters for your password.", passwordInput);
        return;
      }
      const passwordBytes = new TextEncoder().encode(password).length;
      if (passwordBytes > 72) {
        showError("That password is too long. Please choose a shorter one.", passwordInput);
        return;
      }
      if (password !== confirmInput.value) {
        showError("Passwords do not match.", confirmInput);
        return;
      }
    }

    button.disabled = true;
    button.textContent = "Please wait…";
    try {
      const endpoint = mode === "login" ? "api/login.php" : "api/register.php";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok || !data.user) {
        showError(data.error || "Something went wrong.");
        return;
      }
      window.location.href = "SetReps.html";
    } catch (requestError) {
      console.error("Authentication request failed:", requestError);
      showError("Cannot reach the server. Check that Apache and MySQL are running.");
    } finally {
      button.disabled = false;
      button.textContent = idleText;
    }
  });
})();
// hello there
