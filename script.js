
function loadDashboard() {
  const table = document.getElementById("reportTable");

  if (!table) return;

  const reports = JSON.parse(
    localStorage.getItem("rapidReachReports") || "[]"
  );

  table.innerHTML = "";

  let reviewed = 0;

  reports.forEach(function(report) {
    if (report.status === "Reviewed") reviewed++;

    const row = document.createElement("tr");

    [
      report.type,
      report.location,
      report.description,
      report.date,
      report.status
    ].forEach(function(value) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const button = document.createElement("button");

    button.textContent = "Mark Reviewed";
    button.className = "btn";

    button.addEventListener("click", function() {
      report.status = "Reviewed";
      localStorage.setItem(
        "rapidReachReports",
        JSON.stringify(reports)
      );
      loadDashboard();
    });

    actionCell.appendChild(button);
    row.appendChild(actionCell);
    table.appendChild(row);
  });

  document.getElementById("totalReports").textContent =
    reports.length;

  document.getElementById("pendingReports").textContent =
    reports.length - reviewed;

  document.getElementById("reviewedReports").textContent =
    reviewed;

  document.getElementById("emptyMessage").style.display =
    reports.length ? "none" : "block";
}

loadDashboard();
