const walletAmount = parseInt(prompt("How much money do you want to put in your wallet?"));
const walletEl = document.getElementById("wallet-amount");
const balanceBetEl = document.getElementById("balance-bet");
const reelsEl = [document.getElementById("reel1"), document.getElementById("reel2"), document.getElementById("reel3"), document.getElementById("reel4")];

let walletBalance = 0;
let balanceBet = 0;

// *👇 Check if the input is a valid number and greater than 0
if (isNaN(walletAmount) || walletAmount <= 0) {
  alert("Please enter a valid number greater than 0.");
  window.location.reload();
} else {
  walletBalance = walletAmount;
  walletEl.textContent = walletAmount.toLocaleString("id-ID");
}

// *👇 Deposit
document.getElementById("deposit").addEventListener("click", function () {
  const amountEl = parseInt(document.getElementById("amount").value);

  if (isNaN(amountEl) || amountEl <= 0) {
    alert("Please enter a valid number greater than 0.");
  } else if (amountEl > walletBalance) {
    alert("You don't have enough balance in your wallet.");
  } else {
    walletBalance -= amountEl;
    balanceBet += amountEl;

    walletEl.textContent = walletBalance.toLocaleString("id-ID");
    balanceBetEl.textContent = balanceBet.toLocaleString("id-ID");
  }
});

// *👇 pull
document.getElementById("pull").addEventListener("click", function () {
  const amountEl = parseInt(document.getElementById("amount").value);

  if (isNaN(amountEl) || amountEl <= 0) {
    alert("Please enter a valid number greater than 0.");
  } else if (amountEl > balanceBet) {
    alert("You don't have enough balance in your wallet.");
  } else {
    walletBalance += amountEl;
    balanceBet -= amountEl;

    walletEl.textContent = walletBalance.toLocaleString("id-ID");
    balanceBetEl.textContent = balanceBet.toLocaleString("id-ID");
  }
});

// *👇 spin
let spinCount = 0;
document.getElementById("spin").addEventListener("click", function () {
  const betEl = parseInt(document.getElementById("bet").value);

  if (isNaN(betEl) || betEl <= 0) {
    alert("Please enter a valid number greater than 0.");
  } else if (betEl > balanceBet) {
    alert("You don't have enough balance in your wallet.");
  } else {
    spinCount++;
    balanceBet -= betEl;
    balanceBetEl.textContent = balanceBet.toLocaleString("id-ID");

    // *👇 Generate random numbers for each reel
    reelsEl.forEach((reel) => {
      reel.textContent = Math.floor(Math.random() * 5) + 1;
    });

    if (spinCount === 100) {
      spinCount = 0;
    }

    // *👇 Check if the spin count is 3, 10, 20, or a random number between 0 and 100
    if (spinCount === 3 || spinCount === 10 || spinCount === 20 || spinCount === Math.floor(Math.random() * 100 + spinCount)) {
      reelsEl[0].textContent = Math.floor(Math.random() * 5) + 1;
      reelsEl[1].textContent = reelsEl[0].textContent;
      reelsEl[2].textContent = reelsEl[0].textContent;
      reelsEl[3].textContent = reelsEl[0].textContent;
    }

    // *👇 Check if all reels have the same number
    if (
      reelsEl[0].textContent === reelsEl[1].textContent &&
      reelsEl[1].textContent === reelsEl[2].textContent &&
      reelsEl[2].textContent === reelsEl[3].textContent
    ) {
      balanceBet += betEl * parseInt(reelsEl[0].textContent) ** 2;
      balanceBetEl.textContent = balanceBet.toLocaleString("id-ID");
      alert(`Congratulations! You won ${betEl * parseInt(reelsEl[0].textContent) ** 2}!`);
    }
  }
});
