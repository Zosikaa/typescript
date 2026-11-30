"use strict";
/*

Zdefiniuj typ Przeksztalcenie opisujący funkcję przyjmującą number i zwracającą number. Napisz funkcję strzałkową zastosuj, która przyjmuje liczbę oraz funkcję typu Przeksztalcenie i zwraca wynik zastosowania tej funkcji do liczby. Użyj jej do podwojenia liczby 5 oraz do podniesienia liczby 3 do kwadratu.

*/
const zastosuj = (liczba, funkcja) => {
    return funkcja(liczba);
};
const podwojenie = zastosuj(5, x => x * 2);
const kwadrat = zastosuj(3, x => x * x);
console.log("Podwojenie 5: ", podwojenie);
console.log("Kwadrat 3: ", kwadrat);
