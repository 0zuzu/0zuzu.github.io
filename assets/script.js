const payload = location.hash.slice(1);
const statusEl = document.getElementById("status");
const actions = document.getElementById("actions");
const openBtn = document.getElementById("open-btn");
const copyBtn = document.getElementById("copy-btn");
console.log("payload", payload);
if (/^[a-z2-7]{20,1024}$/.test(payload)) {
  openBtn.href = "pal2pal://" + payload;
  actions.hidden = false;
  statusEl.textContent = "Choose how to continue.";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      copyBtn.textContent = "Copied";
    } catch {
      copyBtn.textContent = "Copy failed: copy the address bar instead";
    }
  });
} else {
  statusEl.textContent = "This invite link looks incomplete. Ask your pal to send it again.";
}

window.addEventListener("load", () => {
    window.open(`pal2pal://${payload}`, "popup");
  });