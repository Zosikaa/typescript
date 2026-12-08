/*

Zdefiniuj krotkę przechowującą imię (tekst), wiek (liczba) i informację, czy pracownik
jest zatrudniony na pełny etat (wartość logiczna). Utwórz zmienną tego typu, rozpakuj ją
do osobnych zmiennych i wypisz każdą z nich na konsolę. Dodaj komentarze.

*/

const pracownik: [string, number, boolean] = ["Anna", 25, true];

const [imie, wiek, pelnyEtat] = pracownik;

console.log(imie);
console.log(wiek);
console.log(pelnyEtat);