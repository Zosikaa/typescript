/*

Zdefiniuj wyliczenie `DzienTygodnia` zawierające wszystkie dni tygodnia. Napisz funkcję
`czyDzienRoboczy`, która przyjmuje wartość typu `DzienTygodnia` i zwraca `true` dla dni
od poniedziałku do piątku, a `false` dla soboty i niedzieli. Wywołaj funkcję dla co najmniej
dwóch dni i wypisz wyniki. Dodaj komentarze.

*/

enum DzienTygodnia {
    Poniedzialek,
    Wtorek,
    Sroda,
    Czwartek,
    Piatek,
    Sobota,
    Niedziela
}

function czyDzienRoboczy(dzien: DzienTygodnia): boolean {
    return dzien >= DzienTygodnia.Poniedzialek &&
           dzien <= DzienTygodnia.Piatek;
}

console.log(czyDzienRoboczy(DzienTygodnia.Poniedzialek));
console.log(czyDzienRoboczy(DzienTygodnia.Sobota));