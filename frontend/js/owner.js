// owner.js
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("role") !== "Owner") return;

  const stats = {
    revenue: "$120,000",
    buyers: 340,
    orders: 1200,
    pending: 45
  };

  const statCards = document.querySelectorAll('.stat-card p');
  if (statCards.length >= 4) {
    statCards[0].textContent = stats.revenue;
    statCards[1].textContent = stats.buyers;
    statCards[2].textContent = stats.orders;
    statCards[3].textContent = stats.pending;
  }

  const activities = [
    "Reviewed monthly revenue report",
    "Approved 3 new campaigns",
    "Added a new Manager to the platform"
  ];

  const activityList = document.querySelector('.card ul');
  if (activityList) {
    activityList.innerHTML = activities.map(item => `<li>${item}</li>`).join('');
  }
});
