const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const heightUnit = document.getElementById("heightUnit");
const weightUnit = document.getElementById("weightUnit");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const bmiValue = document.getElementById("bmiValue");
const bmiStatus = document.getElementById("bmiStatus");

function calculateBMI() {
  let height = parseFloat(heightInput.value);
  let weight = parseFloat(weightInput.value);

  if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    alert("Please enter valid height and weight.");
    return;
  }

  // Convert height to meters
  if (heightUnit.value === "cm") height = height / 100;
  if (heightUnit.value === "ft") height = height * 0.3048;

  // Convert weight to kg
  if (weightUnit.value === "lb") weight = weight * 0.453592;

  const bmi = (weight / (height * height)).toFixed(2);
  bmiValue.textContent = bmi;

  let status = "";
  if (bmi < 18.5) {
    status = "Underweight 🟡";
    bmiStatus.style.color = "#f1c40f";
  } else if (bmi < 24.9) {
    status = "Normal ✅";
    bmiStatus.style.color = "#27ae60";
  } else if (bmi < 29.9) {
    status = "Overweight 🟠";
    bmiStatus.style.color = "#e67e22";
  } else {
    status = "Obese 🔴";
    bmiStatus.style.color = "#e74c3c";
  }

  bmiStatus.textContent = status;
}

function resetForm() {
  heightInput.value = "";
  weightInput.value = "";
  bmiValue.textContent = "--";
  bmiStatus.textContent = "--";
  bmiStatus.style.color = "black";
}

// Event Listeners
calculateBtn.addEventListener("click", calculateBMI);
resetBtn.addEventListener("click", resetForm);
