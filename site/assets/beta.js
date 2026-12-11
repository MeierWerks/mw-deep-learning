const form = document.querySelector("#beta-request-form");
const status = document.querySelector("#beta-status");
const button = form?.querySelector('button[type="submit"]');

form?.addEventListener("submit", async event => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = "Submitting your request…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { accept: "application/json" },
      body: new URLSearchParams(new FormData(form)),
    });
    const result = await response.json();
    status.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    status.textContent = "We couldn’t send your request. Please try again.";
  } finally {
    button.disabled = false;
  }
});
