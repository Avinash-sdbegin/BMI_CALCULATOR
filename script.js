const form = document.querySelector('form');
    const resultDisplay = document.querySelector('#result');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let height = parseFloat(document.querySelector('.heights').value);
      const weight = parseFloat(document.querySelector('.weights').value);
      height = height / 100; // Convert cm to meters
      if (height <= 0 || isNaN(height)) {
        resultDisplay.innerHTML = `⚠️ Please give a valid height`;
      } else if (weight <= 0 ||isNaN(weight)) {
        resultDisplay.innerHTML = `⚠️ Please give a valid weight`;
      } else {
        const bmi = (weight / (height * height)).toFixed(2);
        let category = "";
        if (bmi < 18.5) category = "Underweight";
        else if (bmi >= 18.5 && bmi <= 24.9) category = "Normal weight";
        else if (bmi >= 25 && bmi <= 29.9) category = "Overweight";
        else category = "Obese";

        resultDisplay.innerHTML = `✅ Your BMI is <b>${bmi}</b> (${category})`;
      }
    });