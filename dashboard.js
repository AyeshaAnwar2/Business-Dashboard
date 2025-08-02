// dashboard.js

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!user || isLoggedIn !== "true") {
    alert("Unauthorized access. Please log in.");
    window.location.href = "login.html";
    return;
  }

  document.getElementById("welcomeText").textContent = `Welcome, ${user.name}`;

  const form = document.getElementById("budgetForm");
  const ctx = document.getElementById("dashboardChart").getContext("2d");
  let chart;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const sales = parseFloat(document.getElementById("sales").value);
    const expenses = parseFloat(document.getElementById("expenses").value);
    const profit = sales - expenses;
    const loss = profit < 0 ? Math.abs(profit) : 0;

    // Destroy existing chart if exists
    if (chart) chart.destroy();

    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Sales", "Expenses", "Profit", "Loss"],
        datasets: [
          {
            label: "Business Metrics",
            data: [sales, expenses, profit > 0 ? profit : 0, loss],
            backgroundColor: [
              "rgba(34, 197, 94, 0.7)", // sales
              "rgba(234, 179, 8, 0.7)",  // expenses
              "rgba(59, 130, 246, 0.7)", // profit
              "rgba(239, 68, 68, 0.7)"   // loss
            ],
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  });
});

function logout() {
  localStorage.setItem("isLoggedIn", "false");
  window.location.href = "login.html";
}

