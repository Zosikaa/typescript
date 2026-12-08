// TypeScript: Krotki, wyliczenia i unie

/**
 * @description Krotka przechowuje wartości o różnych typach w ustalonej kolejności.
 * @architectural-note Chroni przed podaniem elementów w niewłaściwej kolejności.
 * @inf04-relevance Krotki pozwalają bezpiecznie zwrócić kilka wartości z funkcji.
 */

// Pierwszy element to tekst, drugi to liczba
const osoba: [string, number] = ["Anna", 25];

console.log(osoba);
// Wynik: [ 'Anna', 25 ]

// Dane produktu - nazwa, cena i dostępność
const produkt: [string, number, boolean] = ["Książka", 39.9, true];

// Dostęp do elementów po indeksie
const nazwaProduktu: string = produkt[0];
const cenaProduktu: number = produkt[1];

console.log(nazwaProduktu, cenaProduktu);
// Wynik: Książka 39.9

// Destrukturyzacja - rozpakowanie krotki do osobnych zmiennych
const [nazwa, cena, dostepny] = produkt;

console.log(nazwa, cena, dostepny);
// Wynik: Książka 39.9 true


/**
 * @description Wyliczenie grupuje powiązane stałe pod jedną nazwą.
 * @architectural-note Zastępuje "magiczne" liczby czytelnymi nazwami.
 * @inf04-relevance Wyliczenia ograniczają liczbę błędów przy porównywaniu stanów.
 */

// Wartości liczbowe nadawane automatycznie od 0
enum Kierunek {
	Polnoc,   // 0
	Wschod,   // 1
	Poludnie, // 2
	Zachod,   // 3
}

const kierunekRuchu: Kierunek = Kierunek.Wschod;

console.log(kierunekRuchu);
// Wynik: 1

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


/**
 * @description Typ unii pozwala określić, że wartość może być jednym z kilku typów.
 * @architectural-note Chroni przed przypisaniem wartości spoza dozwolonych typów.
 * @inf04-relevance Unie są podstawą obsługi danych o zmiennej postaci.
 */

// Zmienna może być liczbą albo tekstem
let identyfikator: number | string;

identyfikator = 101;     // OK
identyfikator = "A-101"; // OK
// identyfikator = true; // Błąd: typ boolean nie należy do unii

console.log(identyfikator);
// Wynik: A-101

/**
 * @description Funkcja przyjmuje liczbę lub tekst zawierający liczbę i zwraca jej podwojenie.
 * @architectural-note Zawężenie typu chroni przed błędnym działaniem na napisie.
 * @inf04-relevance Pokazuje praktyczne użycie unii z operatorem typeof.
 */
function podwoj(wartosc: number | string): number {
	if (typeof wartosc === "string") {
		// Tekst zamieniamy na liczbę przed obliczeniem
		return Number(wartosc) * 2;
	}
	return wartosc * 2;
}

console.log(podwoj(5));   // Wynik: 10
console.log(podwoj("7")); // Wynik: 14


/**
 * @description Typ literalny ogranicza zmienną do konkretnych wartości.
 * @architectural-note Chroni przed użyciem niedozwolonego napisu.
 * @inf04-relevance Typy literalne pozwalają kompilatorowi wychwycić literówki.
 */

// Dozwolone są tylko trzy napisy
type Rozmiar = "S" | "M" | "L";

let koszulka: Rozmiar = "M"; // OK
// koszulka = "XL";          // Błąd: "XL" nie należy do typu Rozmiar

console.log(koszulka);
// Wynik: M

// Dozwolone metody płatności
type Platnosc = "gotowka" | "karta" | "blik";

/**
 * @description Zwraca opis wybranej metody płatności.
 * @architectural-note Parametr ogranicza się do zbioru typu Platnosc.
 * @inf04-relevance Pokazuje, jak typ literalny chroni parametry funkcji.
 */
function opisPlatnosci(metoda: Platnosc): string {
	return `Wybrano płatność: ${metoda}`;
}

console.log(opisPlatnosci("karta"));
// Wynik: Wybrano płatność: karta

// Błąd kompilacji: "bitcoin" nie należy do typu Platnosc
// opisPlatnosci("bitcoin");


/**
 * @description Funkcja sprawdza typ wartości operatorem typeof i zwraca opis.
 * @architectural-note Chroni przed wywołaniem metody niedostępnej dla danego typu.
 * @inf04-relevance Zawężanie typów jest kluczowe przy pracy z typami unii.
 */
function opisWartosci(wartosc: string | number): string {
	if (typeof wartosc === "string") {
		// Tutaj TypeScript wie, że wartosc to string
		return `Tekst o długości ${wartosc.length}`;
	}
	// Tutaj wartosc jest typu number
	return `Liczba: ${wartosc.toFixed(2)}`;
}

console.log(opisWartosci("Kot"));
// Wynik: Tekst o długości 3
console.log(opisWartosci(3.14159));
// Wynik: Liczba: 3.14

// Typy obiektów używane do zawężania operatorem in
type Kot = { imie: string; miauczy: boolean };
type Pies = { imie: string; szczeka: boolean };

/**
 * @description Funkcja rozpoznaje zwierzę na podstawie obecności pola.
 * @architectural-note Chroni przed odczytem pola, które nie istnieje w danym typie.
 * @inf04-relevance Operator in jest częstym sposobem zawężania typów obiektów.
 */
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


/**
 * @description Współrzędne punktu zapisujemy jako krotkę dwóch liczb.
 * @architectural-note Chroni przed pomyleniem współrzędnych x i y.
 * @inf04-relevance Krotki opisujące dane geometryczne często pojawiają się w zadaniach.
 */
type Punkt = [number, number];

/**
 * @description Przesuwa punkt o podany wektor i zwraca nowy punkt.
 * @architectural-note Funkcja nie modyfikuje oryginalnego punktu.
 * @inf04-relevance Funkcje czyste ułatwiają testowanie i rozumienie kodu.
 */
function przesun(punkt: Punkt, dx: number, dy: number): Punkt {
	// Destrukturyzacja krotki do zmiennych x i y
	const [x, y] = punkt;
	return [x + dx, y + dy];
}

const start: Punkt = [2, 3];
const koniec: Punkt = przesun(start, 4, -1);

console.log(koniec);
// Wynik: [ 6, 2 ]


/**
 * @description Kwadrat i koło opisane polem rodzaj o typie literalnym.
 * @architectural-note Pole rodzaj pełni rolę znacznika rozróżniającego typy w unii.
 * @inf04-relevance Znacznik w unii to popularny wzorzec w programach.
 */
type Kwadrat = { rodzaj: "kwadrat"; bok: number };
type Kolo = { rodzaj: "kolo"; promien: number };
type Figura = Kwadrat | Kolo;

/**
 * @description Oblicza pole figury w zależności od jej rodzaju.
 * @architectural-note Zawężenie przez pole rodzaj zapobiega błędnym obliczeniom.
 * @inf04-relevance Pokazuje praktyczne zastosowanie unii i zawężania typów.
 */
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
