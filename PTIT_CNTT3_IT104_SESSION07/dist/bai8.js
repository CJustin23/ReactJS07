"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bai7_1 = require("./bai7");
class CheckingAccount extends bai7_1.Account {
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance, [], "active");
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount > 0 && this.balance - amount >= -this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rut: ${amount}, So du: ${this.balance}`);
        }
        else {
            console.log("So tien rut vuot qua han muc");
        }
    }
}
const checkingAcc = new CheckingAccount("987654", 1000, 500);
checkingAcc.deposit(200);
checkingAcc.withdraw(1100);
checkingAcc.withdraw(500);
checkingAcc.showHistory();
