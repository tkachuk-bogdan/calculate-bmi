function renderPage({ weight = '', height = '', result = null, error = null } = {}) {
  const resultBlock = error
      ? `<div class="alert error" role="alert">${escapeHtml(error)}</div>`
      : result
          ? `
        <div class="result-card ${escapeHtml(result.cssClass)}">
          <div class="result-header">
            <span class="badge">${escapeHtml(result.category)}</span>
            <strong class="bmi-value">BMI: ${result.bmi}</strong>
          </div>
          <p class="result-message">${escapeHtml(result.message)}</p>
          <p class="result-meta">Weight: ${result.weight} kg · Height: ${result.height} m</p>
        </div>
      `
          : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <main class="container">
    <section class="card">
      <h1>BMI Calculator</h1>
      <p class="subtitle">Enter your weight in kilograms and height in meters.</p>

      <div id="client-alert" class="alert error hidden" role="alert"></div>

      <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
        <div class="form-group">
          <label for="weight">Weight (kg)</label>
          <input
            type="number"
            id="weight"
            name="weight"
            step="any"
            min="0.01"
            placeholder="e.g. 70"
            value="${escapeHtml(weight)}"
            required
          />
        </div>

        <div class="form-group">
          <label for="height">Height (m)</label>
          <input
            type="number"
            id="height"
            name="height"
            step="any"
            min="0.01"
            placeholder="e.g. 1.75"
            value="${escapeHtml(height)}"
            required
          />
        </div>

        <button type="submit" class="btn-submit">Calculate BMI</button>
      </form>

      ${resultBlock}
    </section>
  </main>

  <script>
    const form = document.getElementById('bmi-form');
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const clientAlert = document.getElementById('client-alert');

    form.addEventListener('submit', (event) => {
      const w = Number(weightInput.value);
      const h = Number(heightInput.value);

      if (!weightInput.value || !heightInput.value || !Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
        event.preventDefault();
        clientAlert.textContent = 'Please enter valid positive numbers for both weight and height.';
        clientAlert.classList.remove('hidden');
      } else {
        clientAlert.textContent = '';
        clientAlert.classList.add('hidden');
      }
    });
  </script>
</body>
</html>`;
}

function escapeHtml(value) {
  return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
}

module.exports = {
  renderPage
};