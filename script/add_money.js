document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const data = convertedAmountPin("add-amount", "my-pin");
    /// here data[0] is the converted amount and data[1] is the converted pin

    const accountNo = document.getElementById("account-no").value;

    console.log(accountNo);

    if (data[0] && data[1] && accountNo.length === 1) {
      if (data[1] === 1234) {
        //  fetching my current balance
        let currentBalace = document.getElementById("my-balance").innerHTML;
        currentBalace = parseInt(currentBalace);

        if (data[0] <= 0) {
          alert("invalid amount");
          return;
        }

        // updating the balance
        currentBalace += data[0];
        document.getElementById("my-balance").innerHTML = currentBalace;

        // adding transaction to transaction history
        const p = document.createElement("p");
        p.innerHTML = `
        Added ${data[0]}tk from ${accountNo}  account 
        `;
        document.getElementById("transaction-container").appendChild(p);
      } else {
        alert("invalid Pin");
      }
    } else {
      alert("Invalid credentail");
    }
  });
