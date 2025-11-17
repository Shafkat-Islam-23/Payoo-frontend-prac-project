document.getElementById("btn-1").addEventListener("click", function (event) {
  event.preventDefault();
  const pin = document.getElementById("pin-input").value;

  const convertedPin = Number(pin);

  if (convertedPin === 1234) {
    alert("Login successful");
    window.location.href = "main.html";
  } else {
    alert("Invalid PIN. Please try again.");
  }

  console.log(pin);
});
// console.log("Hello world");
