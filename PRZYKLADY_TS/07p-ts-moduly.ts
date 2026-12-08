// TypeScript: Moduły i importy

// #region Plik: matematyka.ts
// Ten plik jest modułem, ponieważ zawiera słowo export.
export const liczbaPi: number = 3.14;

// Wynik: Wartosc pi: 3.14
console.log("Wartosc pi:", liczbaPi);
// #endregion


// #region Plik: ukryte.ts
// Ta funkcja nie jest eksportowana, więc nie da się jej użyć w innym pliku.
function pomocnicza(): string {
	return "tajne";
}

// Wynik: tajne
console.log(pomocnicza());
// #endregion


// #region Plik: geometria.ts
// Eksportujemy stałą i funkcję, aby były widoczne w innych plikach.
export const bokKwadratu: number = 5;

export function poleKwadratu(bok: number): number {
	// Zwracamy pole kwadratu: bok * bok.
	return bok * bok;
}
// #endregion


// #region Plik: main.ts
// Wywołujemy funkcję z wartością z modułu geometria.
const pole: number = poleKwadratu(bokKwadratu);

// Wynik: Pole kwadratu: 25
console.log("Pole kwadratu:", pole);
// #endregion


// #region Plik: uczen.ts
// Klasa eksportowana jako domyślna. Jest jedna na plik.
export default class Uczen {
	constructor(public imie: string) {}

	// Zwracamy powitanie z imieniem ucznia.
	przywitaj(): string {
		return `Witaj, ${this.imie}!`;
	}
}
// #endregion


// #region Plik: main.ts
// Tworzymy obiekt ucznia i wywołujemy metodę.
const uczen: Uczen = new Uczen("Anna");

// Wynik: Witaj, Anna!
console.log(uczen.przywitaj());
// #endregion


// #region Plik: typy.ts
// Interfejs opisuje kształt obiektu oceny. Plik zawiera tylko definicje typów.
export interface Ocena {
	przedmiot: string;
	wartosc: number;
}
// #endregion


// #region Plik: main.ts
// Obiekt musi spełniać strukturę interfejsu Ocena.
const ocenaMatematyka: Ocena = {
	przedmiot: "Matematyka",
	wartosc: 5,
};

// Wynik: Matematyka: 5
console.log(`${ocenaMatematyka.przedmiot}: ${ocenaMatematyka.wartosc}`);
// #endregion


// #region Plik: klasa.ts
// Moduł przechowuje dane klasy.
export const nazwaKlasy: string = "3A";

// Tablica ocen uczniów tej klasy.
export const oceny: number[] = [4, 5, 3, 5];
// #endregion


// #region Plik: statystyka.ts
// Moduł zawiera funkcję obliczającą średnią.
export function srednia(liczby: number[]): number {
	// Sumujemy wszystkie elementy tablicy.
	const sumaOcen: number = liczby.reduce((suma: number, liczba: number): number => suma + liczba, 0);

	// Dzielimy sumę przez liczbę elementów.
	return sumaOcen / liczby.length;
}
// #endregion


// #region Plik: main.ts
// Punkt startowy łączy elementy z różnych modułów.
// Wynik: Klasa 3A, srednia ocen: 4.25
console.log(`Klasa ${nazwaKlasy}, srednia ocen: ${srednia(oceny)}`);
// #endregion


// #region Plik: zwierze.ts
// Interfejs określa, że każde zwierzę musi mieć metodę dzwiek.
export interface Zwierze {
	dzwiek(): string;
}
// #endregion


// #region Plik: pies.ts
// Klasa Pies implementuje interfejs Zwierze z osobnego pliku.
export class Pies implements Zwierze {
	// Zwracamy dźwięk wydawany przez psa.
	dzwiek(): string {
		return "Hau";
	}
}
// #endregion


// #region Plik: main.ts
// Tworzymy obiekt psa i wywołujemy jego metodę.
const pies: Pies = new Pies();

// Wynik: Hau
console.log(pies.dzwiek());
// #endregion
