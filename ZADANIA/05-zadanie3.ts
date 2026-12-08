/*

Zdefiniuj typ literalny `TypPlatnosci` z wartościami `"karta"`, `"gotowka"` i `"przelew"`.
Następnie zdefiniuj typ unii `Platnosc`, który jest jednym z obiektów:
- `{ typ: "karta"; numer: string }`,
- `{ typ: "gotowka"; wplacono: number }`,
- `{ typ: "przelew"; iban: string }`.

Napisz funkcję `opisPlatnosci`, która przyjmuje wartość typu `Platnosc` i zwraca tekst
opisujący sposób płatności. Wywołaj ją dla każdego rodzaju płatności i wypisz wyniki.
Dodaj komentarze.

*/

type TypPlatnosci = "karta" | "gotowka" | "przelew";

type Platnosc =
    | { typ: "karta"; numer: string }
    | { typ: "gotowka"; wplacono: number }
    | { typ: "przelew"; iban: string };

function opisPlatnosci(platnosc: Platnosc): string {
    if (platnosc.typ === "karta") {
        return "Płatność kartą: " + platnosc.numer;
    }
    else if (platnosc.typ === "gotowka") {
        return "Płatność gotówką: " + platnosc.wplacono;
    }
    else {
        return "Przelew na konto: " + platnosc.iban;
    }
}

console.log(opisPlatnosci({ typ: "karta", numer: "1234" }));
console.log(opisPlatnosci({ typ: "gotowka", wplacono: 50 }));
console.log(opisPlatnosci({ typ: "przelew", iban: "PL123456" }));
