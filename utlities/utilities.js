function convertedAmountPin(value1, value2) {
  // fetching the amount i want to add
  let amount = document.getElementById(value1).value;
  // converting the amount to int
  const convertedAmount = parseInt(amount);

  const pin = document.getElementById(value2).value;
  const convertedPin = parseInt(pin);

  //   console.log(convertedAmount, convertedPin);

  return [convertedAmount, convertedPin];
}

function convertedInput(value) {
  const realInput = document.getElementById(value).value;
  const converted = parseInt(realInput);
  return converted;
}

function handleToggle(id, status) {
  document.getElementById(id).style.display = status;
}
