# TypeScript: Krotki, wyliczenia i unie

## Cele lekcji

Na tej lekcji poznasz krotki, wyliczenia, typy unii oraz typy literalne. Nauczysz się
także zawężać typy, czyli sprawdzać w kodzie, z jakim typem danych faktycznie pracujesz.
Dzięki temu kompilator wychwyci wiele błędów jeszcze przed uruchomieniem programu.

## Co będziesz umieć po tej lekcji?

- Zdefiniujesz i użyjesz krotki (tuple).
- Stworzysz wyliczenie (enum) i wykorzystasz je w kodzie.
- Zapiszesz typ unii i zrozumiesz, kiedy warto go stosować.
- Zdefiniujesz typ literalny i ograniczysz nim dozwolone wartości.
- Zawęzisz typ za pomocą `typeof` oraz operatora `in`.

---

# Informacje

## Ogólne informacje

TypeScript dodaje do JavaScriptu system typów. Typ opisuje, jakie wartości może przyjmować
zmienna. Proste typy, takie jak `number` czy `string`, nie zawsze wystarczają. Czasem
potrzebujesz stałego zestawu wartości, pary wartości o określonej kolejności albo zmiennej,
która może być jednym z kilku typów.

Przykłady:

- Krotka (tuple) - tablica o stałej długości, w której każdy element ma ustalony typ
- Wyliczenie (enum) - nazwany zbiór powiązanych stałych wartości
- Typ unii (union type) - typ, który może być jednym z kilku wskazanych typów
- Typ literalny (literal type) - typ, który dopuszcza tylko konkretną wartość
- Zawężanie typów (type narrowing) - ustalenie węższego typu zmiennej po sprawdzeniu

## Krotka

Krotka (tuple) - tablica o stałej długości, w której każdy element ma określony typ.

```typescript
// Pierwszy element to tekst, drugi to liczba
const osoba: [string, number] = ["Anna", 25];
```

## Wyliczenie

Wyliczenie (enum) - nazwany zbiór powiązanych stałych. Zamiast "magicznych" liczb
używasz czytelnych nazw, np. `Kierunek.Polnoc`.

```typescript
// Wartości liczbowe nadawane automatycznie od 0
enum Kierunek {
	Polnoc,   // 0
	Wschod,   // 1
	Poludnie, // 2
	Zachod,   // 3
}
```

## Typ unii

Typ unii (union type) - typ złożony z kilku typów połączonych znakiem `|`.

```typescript
// Zmienna może być liczbą albo tekstem
let identyfikator: number | string;

identyfikator = 101;     // OK
identyfikator = "A-101"; // OK
// identyfikator = true; // Błąd: typ boolean nie należy do unii
```

## Typ literalny

Typ literalny (literal type) - typ opisujący dokładną wartość, np. `"tak"` lub `42`.

```typescript
// Dozwolone są tylko trzy napisy
type Rozmiar = "S" | "M" | "L";

let koszulka: Rozmiar = "M"; // OK
// koszulka = "XL";          // Błąd: "XL" nie należy do typu Rozmiar
```

## Zawężanie typów

Zawężanie typów (type narrowing) - proces, w którym TypeScript na podstawie sprawdzenia
w kodzie wie, że zmienna ma węższy typ niż typ unii.

```typescript
function opisWartosci(wartosc: string | number): string {
	if (typeof wartosc === "string") {
		// Tutaj TypeScript wie, że wartosc to string
		return `Tekst o długości ${wartosc.length}`;
	}
	// Tutaj wartosc jest typu number
	return `Liczba: ${wartosc.toFixed(2)}`;
}
```

---

# Przydatne funkcje / składnia / itd

## Krotki (tuple)

### Opis

Krotka przechowuje kilka wartości o różnych typach w ustalonej kolejności.
Jej długość jest stała.

### Składnia

```typescript
// Składnia: const nazwa: [typ1, typ2] = [wartosc1, wartosc2];
const wpis: [string, number] = ["Jan", 4];
```

### Przykład

```typescript
// Krotka z danymi produktu: nazwa, cena i dostępność
const produkt: [string, number, boolean] = ["Książka", 39.9, true];

// Dostęp do elementów po indeksie
const nazwaProduktu = produkt[0]; // "Książka"
const cenaProduktu = produkt[1];  // 39.9

// Destrukturyzacja - rozpakowanie krotki do osobnych zmiennych
const [nazwa, cena, dostepny] = produkt;

console.log(nazwa, cena, dostepny);
// Wynik: Książka 39.9 true
```

### Zadanie

Zdefiniuj krotkę opisującą kolor w formacie RGB (trzy liczby) i wypisz jej
poszczególne składowe.

## Wyliczenia (enum)

### Opis

Wyliczenie grupuje powiązane stałe pod jedną nazwą. Wartości mogą być liczbowe
(domyślnie od 0) lub tekstowe.

### Składnia

```typescript
// Składnia: enum NazwaWyliczenia { Wartosc1 = "tekst", Wartosc2 = "tekst" }
enum Status {
	Nowe = "NOWE",
	WTrakcie = "W_TRAKCIE",
}
```

### Przykład

```typescript
// Wyliczenie statusów zamówienia z wartościami tekstowymi
enum Status {
	Nowe = "NOWE",
	WTrakcie = "W_TRAKCIE",
	Zakonczone = "ZAKONCZONE",
}

const stanZamowienia: Status = Status.WTrakcie;

console.log(stanZamowienia);
// Wynik: W_TRAKCIE


// Wyliczenie liczbowe - wartości nadawane automatycznie od 0
enum Dzien {
	Poniedzialek, // 0
	Wtorek,       // 1
	Sroda,        // 2
}

console.log(Dzien.Sroda);
// Wynik: 2


// Mieszanie typów
enum DzienPoniedzialek {
	Pl = "Poniedziałek",
	En = "Monday",
	Nr	// 0
}
enum DzienWtorek {
	Pl = "Wtorek",
	En = "Tuesday",
	Nr = 1
}

const poniedzialekPl = DzienPoniedzialek.Pl;

console.log(poniedzialekPl);
// Wynik: Poniedziałek
```

### Zadanie

Zdefiniuj wyliczenie z poziomami priorytetu zadania (np. niski, średni, wysoki)
i wypisz na konsolę wartość jednego z nich.

## Typy unii

### Opis

Typ unii pozwala określić, że wartość może być jednym z kilku typów. Operator `|`
oddziela dozwolone typy.

### Składnia

```typescript
// Składnia: let zmienna: typ1 | typ2;
let wynik: number | null;
```

### Przykład

```typescript
// Funkcja przyjmuje liczbę lub tekst zawierający liczbę
function podwoj(wartosc: number | string): number {
	if (typeof wartosc === "string") {
		// Tekst zamieniamy na liczbę przed obliczeniem
		return Number(wartosc) * 2;
	}
	return wartosc * 2;
}

console.log(podwoj(5));   // Wynik: 10
console.log(podwoj("7")); // Wynik: 14
```

### Zadanie

Napisz funkcję przyjmującą wartość typu `number | boolean` i zwracającą `true`
dla liczby dodatniej lub wartości `true`.

## Typy literalne

### Opis

Typ literalny ogranicza zmienną do konkretnych wartości. W połączeniu z unią tworzy
listę dozwolonych wartości, którą kompilator sprawdza.

### Składnia

```typescript
// Składnia: type NazwaTypu = "wartosc1" | "wartosc2";
type Tryb = "jasny" | "ciemny";
```

### Przykład

```typescript
// Dozwolone metody płatności
type Platnosc = "gotowka" | "karta" | "blik";

function opisPlatnosci(metoda: Platnosc): string {
	return `Wybrano płatność: ${metoda}`;
}

console.log(opisPlatnosci("karta"));
// Wynik: Wybrano płatność: karta

// Błąd kompilacji: "bitcoin" nie należy do typu Platnosc
// opisPlatnosci("bitcoin");
```

### Zadanie

Zdefiniuj typ literalny dla kierunków ruchu postaci w grze (np. góra, dół, lewo,
prawo) i napisz funkcję, która przyjmuje ten typ jako parametr.

## Zawężanie typów

### Opis

Zawężanie typów polega na sprawdzeniu wartości w kodzie. Po takim sprawdzeniu
TypeScript zna dokładny typ zmiennej w danym bloku.

### Składnia

```typescript
// Składnia: if (typeof zmienna === "typ") { ... }
// Składnia: if ("pole" in obiekt) { ... }
```

### Przykład

```typescript
type Kot = { imie: string; miauczy: boolean };
type Pies = { imie: string; szczeka: boolean };

// Operator "in" sprawdza, czy obiekt posiada dane pole
function odglos(zwierze: Kot | Pies): string {
	if ("miauczy" in zwierze) {
		// Tutaj TypeScript wie, że zwierze to Kot
		return `${zwierze.imie} miauczy`;
	}
	// Tutaj zwierze to Pies
	return `${zwierze.imie} szczeka`;
}

console.log(odglos({ imie: "Mruczek", miauczy: true }));
// Wynik: Mruczek miauczy
console.log(odglos({ imie: "Burek", szczeka: true }));
// Wynik: Burek szczeka
```

### Zadanie

Napisz funkcję przyjmującą wartość typu `string | string[]` i zwracającą liczbę
znaków (dla tekstu) albo liczbę elementów (dla tablicy).

---

# Przykłady

## Przykład 1: Punkt na płaszczyźnie

### Opis

Współrzędne punktu zapisujemy jako krotkę dwóch liczb.

### Przykład

```typescript
// Krotka opisująca punkt: [x, y]
type Punkt = [number, number];

// Funkcja przesuwa punkt o podany wektor
function przesun(punkt: Punkt, dx: number, dy: number): Punkt {
	// Destrukturyzacja krotki do zmiennych x i y
	const [x, y] = punkt;
	return [x + dx, y + dy];
}

const start: Punkt = [2, 3];
const koniec = przesun(start, 4, -1);

console.log(koniec);
// Wynik: [ 6, 2 ]
```

### Zadanie

Napisz funkcję obliczającą środek odcinka między dwoma punktami typu `Punkt`
i zwracającą wynik w postaci nowej krotki.

## Przykład 2: Figury geometryczne

### Opis

Figury można opisać unią obiektów, z których każdy ma pole `rodzaj` o typie literalnym.

### Przykład

```typescript
type Kwadrat = { rodzaj: "kwadrat"; bok: number };
type Kolo = { rodzaj: "kolo"; promien: number };
type Figura = Kwadrat | Kolo;

// Funkcja oblicza pole figury w zależności od jej rodzaju
function poleFigury(figura: Figura): number {
	if (figura.rodzaj === "kwadrat") {
		// Tutaj TypeScript wie, że figura to Kwadrat
		return figura.bok * figura.bok;
	}
	// Tutaj figura to Kolo
	return Math.PI * figura.promien ** 2;
}

console.log(poleFigury({ rodzaj: "kwadrat", bok: 4 }));
// Wynik: 16
console.log(poleFigury({ rodzaj: "kolo", promien: 1 }).toFixed(2));
// Wynik: 3.14
```

### Zadanie

Dodaj do unii `Figura` nowy typ prostokąta z polami `rodzaj`, `dlugosc` i `szerokosc`,
a następnie uzupełnij funkcję `poleFigury` o jego obsługę.

---

# Zadania

## Zadanie 1: Dane pracownika [ŁATWE]

Zdefiniuj krotkę przechowującą imię (tekst), wiek (liczba) i informację, czy pracownik
jest zatrudniony na pełny etat (wartość logiczna). Utwórz zmienną tego typu, rozpakuj ją
do osobnych zmiennych i wypisz każdą z nich na konsolę. Dodaj komentarze.

## Zadanie 2: Dni tygodnia [ŚREDNIE]

Zdefiniuj wyliczenie `DzienTygodnia` zawierające wszystkie dni tygodnia. Napisz funkcję
`czyDzienRoboczy`, która przyjmuje wartość typu `DzienTygodnia` i zwraca `true` dla dni
od poniedziałku do piątku, a `false` dla soboty i niedzieli. Wywołaj funkcję dla co najmniej
dwóch dni i wypisz wyniki. Dodaj komentarze.

## Zadanie 3: Typy płatności [TRUDNE]

Zdefiniuj typ literalny `TypPlatnosci` z wartościami `"karta"`, `"gotowka"` i `"przelew"`.
Następnie zdefiniuj typ unii `Platnosc`, który jest jednym z obiektów:
- `{ typ: "karta"; numer: string }`,
- `{ typ: "gotowka"; wplacono: number }`,
- `{ typ: "przelew"; iban: string }`.

Napisz funkcję `opisPlatnosci`, która przyjmuje wartość typu `Platnosc` i zwraca tekst
opisujący sposób płatności. Wywołaj ją dla każdego rodzaju płatności i wypisz wyniki.
Dodaj komentarze.

## Zadanie 4: Bezpieczna obsługa wartości [TRUDNE]

Zdefiniuj typy `Admin` (z polami `nazwa` i `uprawnienia` typu `string[]`) oraz `Gosc`
(z polem `nazwa`). Połącz je w unię `Uzytkownik`.

Napisz funkcję strażnika typu `czyAdmin`, która sprawdza, czy użytkownik jest administratorem.
Następnie napisz funkcję `opisUzytkownika`, która dla administratora wypisuje listę uprawnień,
a dla gościa samą nazwę.

Dodatkowo napisz funkcję `sprawdzKompletnosc`, która obsługuje wszystkie przypadki unii
i w gałęzi domyślnej przypisuje wartość do zmiennej typu `never`. Dodaj komentarze.

---

# Podsumowanie

## Kluczowe wnioski

- Krotka przechowuje wartości o różnych typach w ustalonej kolejności.
- Wyliczenie grupuje powiązane stałe i zastępuje "magiczne" liczby czytelnymi nazwami.
- Typ unii pozwala na wartości jednego z kilku typów.
- Typ literalny ogranicza zmienną do konkretnych wartości.
- Zawężanie typów pozwala bezpiecznie używać metod właściwych dla danego typu.

## Najczęstsze błędy

- Podanie elementów krotki w niewłaściwej kolejności.
- Użycie metody z unii bez wcześniejszego zawężenia typu.
- Przypisanie wartości spoza zbioru dozwolonego w typie literalnym lub wyliczeniu.
- Pominięcie obsługi jednego z przypadków unii.

## Dobre praktyki

- Używaj wyliczeń lub typów literalnych zamiast "magicznych" liczb i napisów.
- Zawężaj typy przed użyciem właściwości, które istnieją tylko w jednym z typów.
- Dodawaj pole rozróżniające (np. `rodzaj` lub `typ`) w typach obiektów w unii.

## Co dalej?

- Poznaj typy generyczne oraz narzędzia takie jak `Partial` czy `Pick`.
- Przeczytaj dokumentację TypeScript dotyczącą zawężania typów.
