function getbmivalue() {
  var weight = parseFloat(document.getElementById("weight").value);
  var height = parseFloat(document.getElementById("height").value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert("Please enter valid positive numbers for weight and height.");
    return;
  }

  var heightInInches = height * 12;
  var heightInMeters = heightInInches * 0.0254;
  var bmi = weight / (heightInMeters * heightInMeters);

  document.getElementById("bmivalue").value = bmi.toFixed(2);
}

function clearFields() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("bmivalue").value = "";
}