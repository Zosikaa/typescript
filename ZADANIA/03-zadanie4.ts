/*

Napisz funkcję sredniaOcen, która przyjmuje tablicę ocen typu number[] oraz opcjonalny parametr typu boolean z wartością domyślną false. Gdy parametr ma wartość true, funkcja zwraca zaokrągloną średnią do liczby całkowitej, a w przeciwnym razie średnią z dokładnością do dwóch miejsc po przecinku (użyj toFixed(2)). Wywołaj funkcję dla tablicy [4, 5, 3, 5] w obu wariantach.

*/


function sredniaOcen(oceny: number[], zaokraglij: boolean = false
): number {
    const suma = oceny.reduce((a, b) => a + b, 0)
    const srednia = suma / oceny.length

    if (zaokraglij) {
        return Math.round(srednia)
    } else {
        return Number(srednia.toFixed(2))
    }
}

console.log("Srednia ocen:", sredniaOcen([4, 5, 3, 5]))
console.log("Srednia ocen:", sredniaOcen([4, 5, 3, 5], true))
