
// 1. GET USER LOCATION
function getLocation() {
  const locationInput = document.getElementById("location");
  const status = document.getElementById("locationStatus");

  if (!navigator.geolocation) {
    status.textContent = "Location is not supported.";
    return;
  }

  status.textContent = "Getting your location...";

  navigator.geolocation.getCurrentPosition(
    function(position) {
      locationInput.value =
        position.coords.latitude + ", " +
        position.coords.longitude;

      status.textContent = "Location captured successfully!";
    },
    function(error) {
      status.textContent = "Location error: " + error.message;
    },
    { enableHighAccuracy: true, timeout: 15000 }
  );
}


// 2. SUBMIT ACCIDENT REPORT
const accidentForm = document.getElementById("accidentForm");

if (accidentForm) {
  accidentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const report = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      type: document.getElementById("type").value,
      location: document.getElementById("location").value,
      description: document.getElementById("description").value,
      date: new Date().toLocaleString(),
      status: "Pending"
    };

    const reports = JSON.parse(
      localStorage.getItem("rapidReachReports") || "[]"
    );

    reports.push(report);

    localStorage.setItem(
      "rapidReachReports",
      JSON.stringify(reports)
    );

    document.getElementById("message").textContent =
      "Accident report submitted successfully!";

    accidentForm.reset();
  });
}


// 3. LOAD DASHBOARD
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
      cell.textContent = value || "";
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
