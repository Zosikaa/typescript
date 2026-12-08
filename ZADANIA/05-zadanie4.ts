/*

Zdefiniuj typy `Admin` (z polami `nazwa` i `uprawnienia` typu `string[]`) oraz `Gosc`
(z polem `nazwa`). Połącz je w unię `Uzytkownik`.

Napisz funkcję strażnika typu `czyAdmin`, która sprawdza, czy użytkownik jest administratorem.
Następnie napisz funkcję `opisUzytkownika`, która dla administratora wypisuje listę uprawnień,
a dla gościa samą nazwę.

Dodatkowo napisz funkcję `sprawdzKompletnosc`, która obsługuje wszystkie przypadki unii
i w gałęzi domyślnej przypisuje wartość do zmiennej typu `never`. Dodaj komentarze.


*/


type Admin = {
    nazwa: string;
    uprawnienia: string[];
};

type Gosc = {
    nazwa: string;
};

type Uzytkownik1 = Admin | Gosc;

function czyAdmin(uzytkownik: Uzytkownik1): uzytkownik is Admin {
    return "uprawnienia" in uzytkownik;
}

function opisUzytkownika1(uzytkownik: Uzytkownik1): string {
    if (czyAdmin(uzytkownik)) {
        return uzytkownik.nazwa + ": " + uzytkownik.uprawnienia.join(", ");
    } else {
        return uzytkownik.nazwa;
    }
}

function sprawdzKompletnosc1(uzytkownik: Uzytkownik1): string {
    if (czyAdmin(uzytkownik)) {
        return "Administrator: " + uzytkownik.nazwa;
    } else if ("nazwa" in uzytkownik) {
        return "Gość: " + uzytkownik.nazwa;
    }

    const blad: never = uzytkownik;
    return blad;
}

const admin: Admin = {
    nazwa: "Anna",
    uprawnienia: ["dodawanie", "usuwanie"]
};

const gosc: Gosc = {
    nazwa: "Jan"
};

console.log(opisUzytkownika1(admin));
console.log(opisUzytkownika1(gosc));

console.log(sprawdzKompletnosc1(admin));
console.log(sprawdzKompletnosc1(gosc));
