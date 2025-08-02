function calculateArea() {
  const radius = parseFloat(document.getElementById("radiusInput").value);
  const result = document.getElementById("result");

  if (isNaN(radius) || radius < 0) {
    result.textContent = "Please enter a valid positive radius.";
    return;
  }

  const area = Math.PI * radius * radius;
  result.textContent = `Area = ${area.toFixed(2)} square units`;
}
