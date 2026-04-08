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
  
  
  // ----- TEST THE FUNCTIONS -----
  
  account.getAccountName();
  account.getBalance();
  
  account.deposit(500);
  account.getBalance();
  
  account.withdrawal(200);
  account.getBalance();
  
  // Error examples
  account.withdrawal(2000);
  account.deposit(-50);
