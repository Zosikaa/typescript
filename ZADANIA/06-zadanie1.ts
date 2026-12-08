/*

Utwórz klasę Ksiazka z właściwościami tytul: string, autor: string oraz strony: number, ustawianymi w konstruktorze. Dodaj metodę opis(): string, która zwraca tekst w formie: Tytuł: ..., autor: ..., stron: .... Utwórz dwa obiekty i wypisz ich opisy.

*/

class Ksiazka {
    constructor(
        public tytul: string,
        public autor: string,
        public strony: number) {}

        opis(): string {
            return `Tytuł: ${this.tytul}, autor: ${this.autor}, stron: ${this.strony}`;
        }   

}

const ksiazka1 = new Ksiazka("Ferdydurke", "Witold Gombrowicz", 300);
const ksiazka2 = new Ksiazka("Lalka", " Bolesław Prus", 700);

console.log(ksiazka1.opis());
console.log(ksiazka2.opis());
