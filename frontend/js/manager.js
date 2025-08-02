// manager.js
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("role") !== "Manager") return;

  const stats = {
    campaigns: 25,
    approved: 20,
    pending: 5
  };

  const statCards = document.querySelectorAll('.stat-card p');
  if (statCards.length >= 3) {
    statCards[0].textContent = stats.campaigns;
    statCards[1].textContent = stats.approved;
    statCards[2].textContent = stats.pending;
  }

  const activities = [
    "Approved Buyer John's campaign",
    "Assigned tasks to Employee Alex",
    "Reviewed revenue reports"
  ];

  const activityList = document.querySelector('.card ul');
  if (activityList) {
    activityList.innerHTML = activities.map(item => `<li>${item}</li>`).join('');
  }
});
