abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayInfo(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    private id: string;

    constructor(id: string, name: string) {
        super(name);
        this.id = id;
    }
    displayInfo(): void {
        console.log(`Student ID: ${this.id}, Name: ${this.name}`);
    }
}
class Teacher extends Person {
    private subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(`Teacher Name: ${this.name}, Subject: ${this.subject}`);
    }
}
const student = new Student("SV001", "Nguyen Van A");
const teacher = new Teacher("Tran Thi B", "Mathematics");

student.displayInfo(); 
teacher.displayInfo(); 
