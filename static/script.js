let lastCount = 0;

async function fetchUserCount() {
  try {
    const res = await fetch("/api/users/count");
    const data = await res.json();
    const count = data.count;

    document.getElementById("userCount").innerText = count;

    if (count > lastCount) {
      showAlert(`New user joined! Total: ${count}`);
    }

    lastCount = count;
  } catch (error) {
    console.error("Error fetching user count:", error);
  }
}

function showAlert(message) {
  const alertBox = document.getElementById("alertBox");
  const alert = document.createElement("div");
  alert.className = "alert alert-success alert-dismissible fade show";
  alert.role = "alert";
  alert.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  alertBox.appendChild(alert);

  setTimeout(() => {
    alert.classList.remove("show");
    alert.classList.add("hide");
  }, 3000);
}

setInterval(fetchUserCount, 5000);
fetchUserCount();
