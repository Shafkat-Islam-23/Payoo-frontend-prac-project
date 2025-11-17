document
  .getElementById("cash-out-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    console.log("hello");
    const pin = document.getElementById("my-pin-out").value;
    const convertedPin = parseInt(pin);
    console.log(convertedPin);

    // checking password
    if (convertedPin === 1234) {
      const cashOut = document.getElementById("remove-amount").value;
      const convertedCashOut = parseInt(cashOut);
      const amount = document.getElementById("my-balance").innerHTML;
      const convertedAmount = parseInt(amount);
      //   checking if sufficient balance if available
      if (convertedAmount >= convertedCashOut) {
        const newBalance = convertedAmount - convertedCashOut;
        document.getElementById("my-balance").innerHTML = newBalance;
        console.log(convertedAmount);
      } else {
        alert("Insufficient amount");
      }
    } else alert("Invalid Pin");
  });
