// Create account object
const account = {
  accountName: "Poonam",
  balance: 1000,

  // Show account balance
  getBalance: function () {
    console.log("Balance: " + this.balance);
  },

  // Show account name
  getAccountName: function () {
    console.log("Account Name: " + this.accountName);
  },

  // Add money to account
  deposit: function (amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(amount + " deposited.");
    } else {
      this.accountError("Deposit amount must be greater than 0.");
    }
  },

  // Withdraw money from account
  withdrawal: function (amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(amount + " withdrawn.");
    } else {
      this.accountError("Invalid withdrawal amount.");
    }
  },

  // Handle errors
  accountError: function (message) {
    console.log("Error: " + message);
  }
};


// -------- ATM FUNCTION --------

function atm() {
  const choice = prompt(
    "Welcome to the ATM!\nChoose an option:\n1. See balance\n2. Deposit money\n3. Withdraw money\n4. See account name"
  );

  if (choice === "1") {
    account.getBalance();
  } else if (choice === "2") {
    const amount = Number(prompt("Enter amount to deposit:"));
    account.deposit(amount);
  } else if (choice === "3") {
    const amount = Number(prompt("Enter amount to withdraw:"));
    account.withdrawal(amount);
  } else if (choice === "4") {
    account.getAccountName();
  } else {
    account.accountError("Invalid choice");
  }
}

// Call ATM
atm();
