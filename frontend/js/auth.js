// auth.js
function login(email, password) {
  // Dummy user database (replace with backend later)
  const users = {
    "buyer@example.com": { password: "buyer123", role: "Buyer" },
    "employee@example.com": { password: "employee123", role: "Employee" },
    "manager@example.com": { password: "manager123", role: "Manager" },
    "owner@example.com": { password: "owner123", role: "Owner" }
  };

  if (users[email] && users[email].password === password) {
    // Save role in localStorage
    localStorage.setItem("role", users[email].role);
    localStorage.setItem("email", email); // optional: save email too

    alert(`Welcome, ${users[email].role}!`);
    window.location.href = `${users[email].role.toLowerCase()}.html`;
  } else {
    alert("Invalid email or password. Try again!");
  }
}

function logout() {
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}
