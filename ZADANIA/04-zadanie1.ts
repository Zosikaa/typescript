/*

Zdefiniuj interfejs Produkt z polami nazwa (tekst), cena (liczba) i dostepny (wartość logiczna). Utwórz obiekt tego typu i wypisz jego nazwę oraz cenę.

*/

interface Produkt {
    nazwa: string;
    cena: number;
    dostepny: boolean;
}

const produkt: Produkt = {nazwa: "Laptop", cena: 1500, dostepny: true};

console.log(produkt.nazwa);
console.log(produkt.cena);
console.log(produkt.dostepny);