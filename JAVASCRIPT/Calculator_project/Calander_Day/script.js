function findDay() {
  const day = document.getElementById("day").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;
  const resultBox = document.getElementById("result");

  if (!day || !month || !year) {
    resultBox.innerText = "Please select a valid date.";
    return;
  }

  const date = new Date(year, month, day);
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  resultBox.innerText = `Hey Ramjee, on ${day} ${months[month]} ${year} it’s ${daysOfWeek[date.getDay()]}.`;
}
