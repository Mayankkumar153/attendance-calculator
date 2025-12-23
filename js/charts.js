let attendanceChart;

function updateChart(leaveDays, attendance) {

  const ctx = document.getElementById("attendanceChart").getContext("2d");

  if (attendanceChart) {
    attendanceChart.destroy();
  }

  attendanceChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Attendance %", "Leave Effect %"],
      datasets: [{
        data: [attendance, 100 - attendance],
        backgroundColor: ["#4CAF50", "#F44336"]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}
