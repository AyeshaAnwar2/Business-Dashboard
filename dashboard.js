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
              "rgba(34, 197, 94, 0.7)", 
              "rgba(234, 179, 8, 0.7)",  
              "rgba(59, 130, 246, 0.7)", 
              "rgba(239, 68, 68, 0.7)"   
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
document.getElementById("whatsappShare").addEventListener("click", function () {
  const sales = document.getElementById("sales").value || 0;
  const expenses = document.getElementById("expenses").value || 0;
  const profit = sales - expenses;

  const msg = `*Your Business Report*\nSales: Rs.${sales}\nExpenses: Rs.${expenses}\nProfit: Rs.${profit}`;
  const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;

  this.href = url;
});
document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username") || "User";
  document.getElementById("welcomeText").textContent = `Welcome, ${user.name}`;

  // Check Low Stock
  fetch("check-low-stock.php")
    .then((res) => res.json())
    .then((data) => {
      if (data.length > 0) {
        const alertBox = document.getElementById("lowStockAlert");
        alertBox.textContent = `⚠️ Low Stock: ${data.join(", ")}`;
        alertBox.classList.remove("hidden");
      }
    })
    .catch((err) => console.error("Error checking stock:", err));
});
function logout() {
  localStorage.setItem("isLoggedIn", "false");
  window.location.href = "login.html";
}
