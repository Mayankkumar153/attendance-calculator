function calculateAttendance() {

  const totalDays = Number(document.getElementById("totalDays").value);
  const leaveDays = Number(document.getElementById("leaveDays").value);

  if (totalDays <= 0 || leaveDays < 0 || leaveDays > totalDays) {
    alert("Please enter valid values");
    return;
  }

  const presentDays = totalDays - leaveDays;
  const attendance = ((presentDays / totalDays) * 100).toFixed(2);

  document.getElementById("attendanceResult").innerText =
    `Attendance: ${attendance}%`;

  let statusText = "";
  if (attendance >= 75) {
    statusText = "Status: SAFE ✅";
  } else {
    statusText = "Status: LOW ATTENDANCE ❌";
  }

  document.getElementById("statusResult").innerText = statusText;

  updateChart(leaveDays, attendance);
}
