// ui.js
document.addEventListener("DOMContentLoaded", () => {
  const calculateBtn = document.getElementById("calculateBtn");

  calculateBtn.addEventListener("click", () => {
    const totalDays = parseInt(document.getElementById("totalDays").value);
    const leaveDays = parseInt(document.getElementById("leaveDays").value);

    if (isNaN(totalDays) || isNaN(leaveDays)) {
      showResult("⚠️ Please enter valid numbers", "error");
      return;
    }

    if (leaveDays > totalDays) {
      showResult("❌ Leave days cannot be more than total days", "error");
      return;
    }

    // Call calculator logic
    const result = calculateAttendance(totalDays, leaveDays);

    // Update result text
    showResult(
      `📊 Attendance: ${result.attendance}%<br>
       ✅ Present Days: ${result.present}<br>
       ❌ Leave Days: ${leaveDays}`,
      result.attendance >= 75 ? "success" : "danger"
    );

    // Update chart
    updateAttendanceChart(result.present, leaveDays);
  });
});

// Show result nicely
function showResult(message, type) {
  const resultBox = document.getElementById("result");

  resultBox.innerHTML = message;
  resultBox.className = "result-box " + type;
  resultBox.style.display = "block";
}
