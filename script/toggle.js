document.getElementById("cash-out").style.display = "none";
document.getElementById("transaction-history").style.display = "none";

document
  .getElementById("add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("cash-in", "block");
    handleToggle("cash-out", "none");
    handleToggle("transaction-history", "none");
  });

document
  .getElementById("remove-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("cash-in", "none");
    handleToggle("cash-out", "block");
    handleToggle("transaction-history", "none");
  });

document
  .getElementById("transaction")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("cash-in", "none");
    handleToggle("cash-out", "none");
    handleToggle("transaction-history", "block");
  });
