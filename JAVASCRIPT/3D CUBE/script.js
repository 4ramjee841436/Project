const cube = document.getElementById('cube');
const resetBtn = document.getElementById('resetBtn');

let isDragging = false;
let startX, startY;
let rotateX = -20, rotateY = 20;

function fillFaces() {
  document.querySelectorAll(".face").forEach(face => {
    face.innerHTML = ""; // clear first
    for (let i = 0; i < 9; i++) {
      const tile = document.createElement("div");
      face.appendChild(tile);
    }
  });
}

function updateCubeRotation() {
  cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

cube.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
});
window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  let dx = e.clientX - startX;
  let dy = e.clientY - startY;
  rotateY += dx * 0.5;
  rotateX -= dy * 0.5;
  updateCubeRotation();
  startX = e.clientX;
  startY = e.clientY;
});
window.addEventListener("mouseup", () => isDragging = false);

resetBtn.addEventListener("click", () => {
  rotateX = -20;
  rotateY = 20;
  updateCubeRotation();
});

fillFaces();
updateCubeRotation();
