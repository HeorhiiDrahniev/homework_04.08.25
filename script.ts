// Доработать декоратор @Fee (и метод earnMoney) так, чтобы можно было передавать неограниченное количество аргументов с заработком в метод earnMoney, а декоратор считал их сумму и "удерживал" налог с нее


// Что-то вроде


// const netIncome = myCompany.earnMoney(100, 200, 300, 400, 500);


function Fee(originalMethod: any) {
    function replacementMethod(this: any, ...args: number[]) {
        
        originalMethod.apply(this, args);

        const total = args.reduce((sum, value) => sum + value);

        return total * 0.75;
    }

    return replacementMethod;
}

class Company {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    @Fee
    earnMoney(...amounts: number[]) {
        console.log(`Company ${this.name} earned $${amounts.join(", ")}.`);
    }
}

const myCompany = new Company("Tech Corp");

const netIncome = myCompany.earnMoney(100, 200, 300, 400, 500);

console.log(`Net income: $${netIncome}.`);



