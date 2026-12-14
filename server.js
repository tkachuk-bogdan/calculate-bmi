const express = require('express');
const path = require('path');
const { validateAndCalculateBmi } = require('./utils/bmi');
const { renderPage } = require('./views/page');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.status(200).send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};
  const outcome = validateAndCalculateBmi(weight, height);

  if (outcome.error) {
    return res.status(400).send(
        renderPage({
          weight,
          height,
          error: outcome.error
        })
    );
  }

  return res.status(200).send(
      renderPage({
        weight,
        height,
        result: outcome
      })
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})