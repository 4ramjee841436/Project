const changeColorBtn = document.getElementById("changeColorBtn");
const colorCodeDisplay = document.getElementById("colorCode");

// Function to generate random color
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Event Listener for Button
changeColorBtn.addEventListener("click", () => {
  const newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
  colorCodeDisplay.textContent = newColor;
});
