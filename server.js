const express = require("express");
const app = express();
const PORT = 3000;

// Middleware: reads form data into req.body
app.use(express.urlencoded({ extended: true }));
// Serves files from the "public" folder (for CSS later)
app.use(express.static("public"));

// Builds the HTML page
function page(content) {
  return `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>BMI Calculator</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <div class="card">
      <h1>BMI Calculator</h1>
      <form action="/calculate-bmi" method="POST">
        <label>Weight (kg)</label>
        <input type="number" name="weight" step="any">
        <label>Height (meters, for example 1.65)</label>
        <input type="number" name="height" step="any">
        <button type="submit">Calculate</button>
      </form>
      ${content}
    </div>
  </body>
  </html>`;
}

// Returns the BMI category
function getCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

// Shows the form
app.get("/", (req, res) => {
  res.send(page(""));
});

// Calculates the BMI
app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  // Server-side validation
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(page(`<p class="error">Please enter positive numbers for weight and height.</p>`));
  }

  const bmi = weight / (height * height);
  const category = getCategory(bmi);

  res.send(page(`<p class="result ${category.toLowerCase()}">Your BMI is ${bmi.toFixed(2)} (${category})</p>`));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});