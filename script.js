function loadProfile() {
  const username = document
    .getElementById("username").value.trim();

  const result = document.getElementById("result");

  if (!/^[a-zA-Z0-9._]{1,30}$/.test(username)) {
    result.textContent = "Enter a valid username.";
    return;
  }

  result.textContent =
    "Loading public profile demo for @" + username + "...";

  setTimeout(() => {
    result.textContent =
      "@" + username +
      " — Profile data requires an authorized public data source. " +
      "No real account access or password retrieval performed.";
  }, 1200);
}
