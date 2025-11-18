document
  .getElementById("cash-out-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    console.log("hello");
    const pin = convertedInput("my-pin-out");
    //console.log(convertedPin);

    const accountNo = document.getElementById("acc-num").value;

    // checking password
    if (pin === 1234 && accountNo.length === 11) {
      const cashOut = convertedInput("remove-amount");
      const amount = document.getElementById("my-balance").innerHTML;
      const convertedAmount = parseInt(amount);
      //   checking if sufficient balance if available
      if (cashOut <= 0) {
        alert("invalid amount");
        return;
      }

      if (convertedAmount >= cashOut) {
        const newBalance = convertedAmount - cashOut;
        document.getElementById("my-balance").innerHTML = newBalance;
        console.log(convertedAmount);

        // adding transaction to the transaction history
        const p = document.createElement("p");

        p.innerHTML = `
        
        Removing  ${amount}tk from ${accountNo}  account 
        `;
        document.getElementById("transaction-container").appendChild(p);
      } else {
        alert("Insufficient amount");
      }
    } else alert("Invalid credentials");
  });
