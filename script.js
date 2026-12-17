
function getLocation() {
  const locationInput = document.getElementById("location");
  const status = document.getElementById("locationStatus");

  if (!navigator.geolocation) {
    status.textContent = "Geolocation is not supported.";
    return;
  }

  status.textContent = "Getting your location...";

  navigator.geolocation.getCurrentPosition(
    function(position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      locationInput.value =
        latitude + ", " + longitude;

      status.textContent = "Location captured successfully!";
    },
    function(error) {
      status.textContent =
        "Location error: " + error.message;
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }
  );
}
