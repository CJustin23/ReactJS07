class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên động vật: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}
// ===== Chạy thử =====
const myCat = new Cat("Miu Miu");
const myDog = new Dog("Cậu Vàng");
myCat.printName(); // In tên mèo
myCat.makeNoise(); // "meo meo"
myDog.printName(); // In tên chó
myDog.makeNoise(); // "gâu gâu"
