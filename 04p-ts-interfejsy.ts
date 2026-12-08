// TypeScript: Obiekty i interfejsy

export {};


// #region Typy obiektowe

// Zmienna zadanie musi mieć pola tytul (tekst) i zrobione (wartość logiczna)
let zadanie: { tytul: string; zrobione: boolean } = {
tytul: "Kupić mleko",
zrobione: false,
};

// Wypisuje wartość pola tytul
// Wynik: Kupić mleko
console.log(zadanie.tytul);
// #endregion


// #region Interfejsy

/**
 * Interfejs opisuje zadanie na liście TODO.
 * architectural-note: chroni przed niezgodnym kształtem danych zadania.
 * inf04-relevance: opis struktury danych jest podstawą poprawnego kodu na egzaminie.
 */
interface Zadanie {
	tytul: string;
	zrobione: boolean;
}

interface ZadanieZPriorytetem extends Zadanie {
	priorytet: Priorytet;
}

// Funkcja przyjmuje obiekt zgodny z interfejsem Zadanie
function opisZadanie(zadanie: Zadanie): string {
	// Zwraca tekst z tytułem i statusem zadania
	return `${zadanie.tytul} - ${zadanie.zrobione ? "gotowe" : "do zrobienia"}`;
}

const pierwsze: Zadanie = { tytul: "Nauczyć się TypeScript", zrobione: false };
const pierwszeZPriorytetem: ZadanieZPriorytetem = { tytul: "Nauczyć się TypeScript (priorytet wysoki)", zrobione: false, priorytet: "wysoki" };

// Wypisuje opis zadania
console.log(opisZadanie(pierwsze));
// Wynik: Nauczyć się TypeScript - do zrobienia
console.log(opisZadanie(pierwszeZPriorytetem));
// Wynik: Nauczyć się TypeScript (priorytet wysoki) - do zrobienia
// #endregion


// #region Aliasy typów

// Alias opisuje obiekt zadania tak samo jak interfejs
type ZadanieTODO = {
	tytul: string;
	zrobione: boolean;
};

// Alias może też nazwać sumę typów - priorytet to jedna z tych wartości
type Priorytet = "niski" | "wysoki";

const zadanie: ZadanieTODO = { tytul: "Wynieść śmieci", zrobione: true };
const waznosc: Priorytet = "wysoki";

// Wypisuje tytuł zadania i jego priorytet
// Wynik: Wynieść śmieci wysoki
console.log(zadanie.tytul, waznosc);
// #endregion


// #region Pola opcjonalne i tylko do odczytu

interface Zadanie {
	// Pole tylko do odczytu - nie można go zmienić po utworzeniu
	readonly id: number;
	tytul: string;
	// Pole opcjonalne - może zostać pominięte
	termin?: string;
}

const zadanie: Zadanie = { id: 1, tytul: "Zrobić zakupy" };

// Zmienia tytuł zadania - to jest dozwolone
zadanie.tytul = "Zrobić duże zakupy";

// Poniższa linia spowodowałaby błąd kompilacji:
// zadanie.id = 2;

// Wypisuje tytuł, a termin jest undefined, bo nie został podany
// Wynik: Zrobić duże zakupy undefined
console.log(zadanie.tytul, zadanie.termin);
// #endregion


// #region Różnice między interfejsem a aliasem typu

// Interfejs rozszerzony przez extends
interface Zadanie {
	tytul: string;
}

interface ZadanieZTerminem extends Zadanie {
	termin: string;
}

// Alias może nazwać sumę typów
type Identyfikator = string | number;

const zadanie: ZadanieZTerminem = {
	tytul: "Oddać projekt",
	termin: "2024-06-01",
};
const id: Identyfikator = 7;

// Wypisuje tytuł zadania i identyfikator
// Wynik: Oddać projekt 7
console.log(zadanie.tytul, id);
// #endregion


// #region Typy obiektowe i interfejsy w funkcjach

interface Zadanie {
	tytul: string;
	zrobione: boolean;
}

// Funkcja zwraca nowy obiekt z zaznaczonym zadaniem jako wykonane
function oznaczJakoZrobione(zadanie: Zadanie): Zadanie {
	// Operator spread kopiuje pola, a zrobione zamienia na true
	return { ...zadanie, zrobione: true };
}

const zadanie: Zadanie = { tytul: "Umyć naczynia", zrobione: false };
const gotowe: Zadanie = oznaczJakoZrobione(zadanie);

// Wypisuje status nowego obiektu
// Wynik: true
console.log(gotowe.zrobione);
// #endregion


// #region Lista zadań TODO

interface Zadanie {
	readonly id: number;
	tytul: string;
	zrobione: boolean;
}

// Tablica zadań o typie Zadanie[]
const lista: Zadanie[] = [
	{ id: 1, tytul: "Kupić chleb", zrobione: true },
	{ id: 2, tytul: "Napisać raport", zrobione: false },
	{ id: 3, tytul: "Zadzwonić do mamy", zrobione: false },
];

// Zlicza zadania, które nie zostały jeszcze zrobione
function liczbaDoZrobienia(zadania: Zadanie[]): number {
	return zadania.filter((zadanie: Zadanie): boolean => !zadanie.zrobione).length;
}

// Wypisuje liczbę zadań do zrobienia
// Wynik: 2
console.log(liczbaDoZrobienia(lista));
// #endregion
