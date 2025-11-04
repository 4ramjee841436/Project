function updateClock() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour format to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12;

  // Add leading zeros
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
  document.getElementById("ampm").textContent = ampm;

  // Update Date
  let day = now.getDate();
  let month = now.toLocaleString('default', { month: 'long' }); // e.g. January
  let year = now.getFullYear();

  document.getElementById("date").textContent = `${day} ${month}, ${year}`;
}

// Update every second
setInterval(updateClock, 1000);
updateClock(); // Run immediately
