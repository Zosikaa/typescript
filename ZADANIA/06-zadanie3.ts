/*

Utwórz interfejs Platny z metodą cena(): number. Utwórz klasę abstrakcyjną Produkt z właściwością nazwa oraz metodą abstrakcyjną obliczCene(): number. Utwórz klasy Ksiazka i Plyta, które dziedziczą po Produkt i implementują Platny. Każda z nich powinna mieć inną logikę obliczania ceny. Utwórz tablicę obiektów typu Platny i wypisz sumę ich cen.

*/


interface Platny {
    cena(): number;
}

abstract class Produkt_06 implements Platny {
    constructor(public nazwa: string) {}

    abstract obliczCene(): number;

    cena(): number {
        return this.obliczCene();
    }
}

class Ksiazka_06 extends Produkt_06 {
    constructor() {
        super("Ksiazka");
    }

    obliczCene(): number {
        return 50 * 1.2;
    }
}

class Plyta_06 extends Produkt_06 {
    constructor() {
        super("Plyta");
    }

    obliczCene(): number {
        return 40 * 0.8;
    }
}

const produkty: Platny[] = [
    new Ksiazka_06(),
    new Plyta_06()
];

let sumaCen = 0;

for (const produkt of produkty) {
    sumaCen += produkt.cena();
}

console.log(`Suma cen produktów: ${sumaCen}`);
