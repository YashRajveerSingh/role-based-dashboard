// buyer.js
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("role") !== "Buyer") return;

  const stats = {
    revenue: "$2,500",
    orders: 12,
    pending: 2
  };

  const statCards = document.querySelectorAll('.stat-card p');
  if (statCards.length >= 3) {
    statCards[0].textContent = stats.revenue;
    statCards[1].textContent = stats.orders;
    statCards[2].textContent = stats.pending;
  }

  const activities = [
    "Placed a new campaign order",
    "Approved influencer deliverables",
    "Left feedback on campaign progress"
  ];

  const activityList = document.querySelector('.card ul');
  if (activityList) {
    activityList.innerHTML = activities.map(item => `<li>${item}</li>`).join('');
  }
});
