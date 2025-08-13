"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bai5_1 = require("./bai5");
class adminAcc extends bai5_1.Account {
    banUser(user) {
        user.status = "banned";
        console.log(`Nguoi dung ${user.userName} da bi khoa`);
    }
}
const user3 = new bai5_1.userAcc(1, "tung", "123456", true, "nguoi dung", "active");
const user4 = new bai5_1.userAcc(2, "minh", "123456", true, "nguoi dung", "active");
const admin = new adminAcc(99, "admin", "adminpass", true, "admin");
user3.login("123456");
user4.login("123456");
admin.banUser(user4);
user4.login("123456");
