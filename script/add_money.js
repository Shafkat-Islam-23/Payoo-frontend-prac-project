document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    // fetching the amount i want to add
    let addAmount = document.getElementById("add-amount").value;
    // converting the amount to int
    addAmount = parseInt(addAmount);

    const pin = document.getElementById("my-pin").value;

    const convertedPin = parseInt(pin);

    if (addAmount && convertedPin) {
      if (convertedPin === 1234) {
        // fetching my current balance
        let currentBalace = document.getElementById("my-balance").innerHTML;

        currentBalace = parseInt(currentBalace);

        // updating the balance
        currentBalace += addAmount;

        document.getElementById("my-balance").innerHTML = currentBalace;
      } else {
        alert("invalid Pin");
      }
    } else {
      alert("enter data");
    }
  });
