function validateAndCalculateBmi(rawWeight, rawHeight) {
  if (rawWeight === undefined || rawHeight === undefined || rawWeight === '' || rawHeight === '') {
    return {
      error: 'Please enter both weight (kg) and height (m).'
    };
  }

  const weight = Number(rawWeight);
  const height = Number(rawHeight);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return {
      error: 'Weight and height must be finite numbers strictly greater than 0.'
    };
  }

  const bmiRaw = weight / (height * height);
  const bmi = Number(bmiRaw.toFixed(2));

  let category = 'Obese';
  let cssClass = 'obese';
  let message = 'Your BMI indicates obesity.';

  if (bmiRaw < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
    message = 'Your BMI indicates you are underweight.';
  } else if (bmiRaw < 24.9) {
    category = 'Normal weight';
    cssClass = 'normal';
    message = 'Your BMI is within the normal weight range.';
  } else if (bmiRaw < 29.9) {
    category = 'Overweight';
    cssClass = 'overweight';
    message = 'Your BMI indicates you are overweight.';
  }

  return {
    weight,
    height,
    bmi,
    category,
    cssClass,
    message
  };
}

module.exports = {
  validateAndCalculateBmi
};