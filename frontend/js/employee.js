// employee.js
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("role") !== "Employee") return;

  const stats = {
    tasks: 15,
    completed: 12,
    pending: 3
  };

  const statCards = document.querySelectorAll('.stat-card p');
  if (statCards.length >= 3) {
    statCards[0].textContent = stats.tasks;
    statCards[1].textContent = stats.completed;
    statCards[2].textContent = stats.pending;
  }

  const activities = [
    "Updated campaign content for Buyer A",
    "Submitted final draft to Manager",
    "Reviewed Buyer feedback"
  ];

  const activityList = document.querySelector('.card ul');
  if (activityList) {
    activityList.innerHTML = activities.map(item => `<li>${item}</li>`).join('');
  }
});
