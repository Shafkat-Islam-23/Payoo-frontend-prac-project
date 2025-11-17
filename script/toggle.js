document.getElementById("cash-out").style.display = "none";

document.getElementById("add-money").addEventListener("click", function () {
  document.getElementById("cash-in").style.display = "block";
  document.getElementById("cash-out").style.display = "none";
});

document.getElementById("remove-money").addEventListener("click", function () {
  document.getElementById("cash-in").style.display = "none";
  document.getElementById("cash-out").style.display = "block";
});
