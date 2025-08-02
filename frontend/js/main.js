// main.js
document.addEventListener("DOMContentLoaded", () => {
  // Highlight active sidebar link
  document.querySelectorAll('.sidebar a').forEach(link => {
    if (window.location.pathname.includes(link.getAttribute('href'))) {
      link.classList.add('active');
    }
  });
  

  // Logout button
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);


  // Detect role from localStorage
  const role = localStorage.getItem("role");
  if (role) {
    const welcomeHeading = document.querySelector('.content h2');
    if (welcomeHeading) welcomeHeading.textContent = `Welcome, ${role}!`;
  } else {
    // Redirect if no role set (unauthorized access)
    if (!window.location.pathname.includes("index.html")) {
      alert("Please log in first!");
      window.location.href = "index.html";
    }
  }
});
