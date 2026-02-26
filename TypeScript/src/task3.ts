class Student {
    name: string;
    rollNo: number;

    constructor(name: string, rollNo: number) {
        this.name = name;
        this.rollNo = rollNo;
    }

    getDetails(): void {
        console.log(`Name: ${this.name}, Roll No: ${this.rollNo}`);
    }
}

const s1 = new Student("Shibam", 101);

console.log(s1.name);      
s1.getDetails();           