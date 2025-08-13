abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public abstract makeNoise(): void;

    public printName(): void {
        console.log(`Tên động vật: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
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
