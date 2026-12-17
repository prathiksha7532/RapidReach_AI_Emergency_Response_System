
// Get the user's current location
function getLocation() {
  const status = document.getElementById("locationStatus");

  if (!navigator.geolocation) {
    status.textContent = "Location is not supported.";
    return;
  }

  status.textContent = "Getting your location...";

  navigator.geolocation.getCurrentPosition(
    function(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      document.getElementById("location").value =
        lat + ", " + lon;

      status.textContent = "Location captured successfully!";
    },
    function() {
      status.textContent =
        "Unable to get location. Please enter it manually.";
    }
  );
}

// Submit accident report
const form = document.getElementById("accidentForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const report = {
      id: Date.now(),
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      type: document.getElementById("type").value,
      location: document.getElementById("location").value,
      description: document.getElementById("description").value,
      status: "Pending",
      date: new Date().toLocaleString()
    };

    let reports = JSON.parse(
      localStorage.getItem("rapidReachReports") || "[]"
    );

    reports.push(report);

    localStorage.setItem(
      "rapidReachReports",
      JSON.stringify(reports)
    );

    document.getElementById("message").textContent =
      "Report submitted successfully!";

    form.reset();
  });
}
