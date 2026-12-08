# TypeScript: Moduły i importy

## Cele lekcji

Na tej lekcji poznasz moduły w TypeScript. Dowiesz się, jak eksportować i importować
kod między plikami, jak podzielić program na kilka plików, jak przenosić typy do
osobnych plików oraz jak skonfigurować moduły w pliku `tsconfig.json`. Umiejętność
pracy z modułami jest podstawą pisania czytelnych i łatwych w utrzymaniu projektów.

## Co będziesz umieć po tej lekcji?

- Eksportować funkcje, klasy, zmienne i typy za pomocą `export`.
- Importować elementy z innych plików za pomocą `import`.
- Dzielić kod programu na logiczne pliki.
- Przenosić typy do osobnych plików i importować je.
- Ustawić opcje modułów w `tsconfig.json`.

---

# Informacje

## Ogólne informacje

Im większy program, tym trudniej utrzymać cały kod w jednym pliku. Moduł to plik,
który ma własny zakres nazw. Niczego z niego nie widać na zewnątrz, dopóki nie
zostanie to jawnie wyeksportowane. Dzięki temu możesz podzielić kod na części,
które są niezależne i wielokrotnie używane.

Przykłady:

- Moduł (module) - plik z kodem, który eksportuje i importuje elementy.
- Eksport (export) - udostępnienie elementu modułu innym plikom.
- Import (import) - pobranie udostępnionego elementu z innego modułu.

## Moduł

Moduł (module) - plik TypeScript, który zawiera przynajmniej jedną instrukcję `import`
lub `export`. Każdy taki plik ma własny zakres, więc zmienne z jednego modułu
nie kolidują z nazwami w innym module.

```typescript
// Plik: matematyka.ts
// Ten plik jest modułem, ponieważ zawiera słowo export.
export const pi = 3.14;
```

## Eksport

Eksport (export) - oznaczenie elementu słowem kluczowym `export`, dzięki czemu
inne pliki mogą go zaimportować. Bez `export` element jest widoczny tylko wewnątrz pliku.

```typescript
// Plik: ukryte.ts
// Ta funkcja nie jest eksportowana, więc nie da się jej użyć w innym pliku.
function pomocnicza(): string {
	return "tajne";
}
```

---

# Przydatne funkcje / składnia / itd

## Eksport i import (export, import)

### Opis

Słowo `export` udostępnia element na zewnątrz modułu. Słowo `import` pobiera element
z innego modułu. Ścieżka w `from` podaje plik bez rozszerzenia `.ts`. Ścieżka zaczyna
się od `./`, jeśli plik jest w tym samym katalogu.

### Składnia

```typescript
// Eksport nazwany
export const nazwa = "wartosc";
export function funkcja(): void {}

// Eksport zbiorczy na końcu pliku
export { nazwa, funkcja };

// Import nazwany
import { nazwa, funkcja } from "./plik";

// Import z zmianą nazwy
import { nazwa as inna } from "./plik";

// Import wszystkiego jako jednego obiektu
import * as plik from "./plik";
```

### Przykład

```typescript
// Plik: geometria.ts
// Eksportujemy stałą i funkcję, aby były widoczne w innych plikach.
export const bokKwadratu = 5;

export function poleKwadratu(bok: number): number {
	// Zwracamy pole kwadratu: bok * bok.
	return bok * bok;
}
```

```typescript
// Plik: main.ts
// Importujemy stałą i funkcję z modułu geometria.
import { bokKwadratu, poleKwadratu } from "./geometria";

// Wywołujemy funkcję z zaimportowaną wartością.
const pole = poleKwadratu(bokKwadratu);

// Wynik: Pole kwadratu: 25
console.log("Pole kwadratu:", pole);
```

Oczekiwany wynik:

```
Pole kwadratu: 25
```

### Ćwiczenie

Utwórz plik `kalkulator.ts`, który eksportuje funkcję `dodaj(a: number, b: number)`
zwracającą sumę dwóch liczb. Następnie w pliku `main.ts` zaimportuj tę funkcję
i wypisz wynik dodawania liczb `2` i `3` za pomocą `console.log`.

## Eksport domyślny (export default)

### Opis

Moduł może mieć jeden eksport domyślny. Importuje się go bez nawiasów klamrowych
i możesz nadać mu dowolną nazwę. Zwykle używa się go dla pojedynczej klasy lub funkcji.

### Składnia

```typescript
// Eksport domyślny
export default function nazwa(): void {}

// Import domyślny
import dowolnaNazwa from "./plik";
```

### Przykład

```typescript
// Plik: uczen.ts
// Klasa eksportowana jako domyślna. Jest jedna na plik.
export default class Uczen {
	constructor(public imie: string) {}

	// Zwracamy powitanie z imieniem ucznia.
	przywitaj(): string {
		return `Witaj, ${this.imie}!`;
	}
}
```

```typescript
// Plik: main.ts
// Importujemy klasę bez nawiasów klamrowych i nadajemy jej nazwę po swojemu.
import Uczen from "./uczen";

// Tworzymy obiekt ucznia i wywołujemy metodę.
const uczen = new Uczen("Anna");

// Wynik: Witaj, Anna!
console.log(uczen.przywitaj());
```

Oczekiwany wynik:

```
Witaj, Anna!
```

### Ćwiczenie

Utwórz plik `nauczyciel.ts` z domyślnie eksportowaną klasą `Nauczyciel` z polem
`nazwisko` i metodą `przedstaw()`, która zwraca tekst z nazwiskiem. Zaimportuj klasę
w pliku `main.ts` i wypisz wynik metody dla dowolnego nazwiska.

## Typy w osobnych plikach (import type)

### Opis

Typy, interfejsy i aliasy można eksportować i importować tak samo jak wartości.
Słowo `import type` mówi TypeScript, że importujesz tylko typ. Takie importy nie
pojawiają się w kodzie JavaScript po kompilacji.

### Składnia

```typescript
// Eksport typu lub interfejsu
export interface Ocena {
	przedmiot: string;
	wartosc: number;
}

// Import tylko typu
import type { Ocena } from "./typy";
```

### Przykład

```typescript
// Plik: typy.ts
// Interfejs opisuje kształt obiektu oceny. Plik zawiera tylko definicje typów.
export interface Ocena {
	przedmiot: string;
	wartosc: number;
}
```

```typescript
// Plik: main.ts
// Importujemy tylko typ Ocena, bo nie tworzymy z niego żadnej wartości.
import type { Ocena } from "./typy";

// Obiekt musi spełniać strukturę interfejsu Ocena.
const ocenaMatematyka: Ocena = {
	przedmiot: "Matematyka",
	wartosc: 5,
};

// Wynik: Matematyka: 5
console.log(`${ocenaMatematyka.przedmiot}: ${ocenaMatematyka.wartosc}`);
```

Oczekiwany wynik:

```
Matematyka: 5
```

### Ćwiczenie

Utwórz plik `typy.ts` z interfejsem `Klasa` zawierającym pola `nazwa: string` i
`liczbaUczniow: number`. W pliku `main.ts` zaimportuj ten typ jako `import type`
i utwórz obiekt typu `Klasa`, a następnie wypisz jego nazwę.

## Ustawienia modułów w tsconfig (module, moduleResolution)

### Opis

Plik `tsconfig.json` określa, jak TypeScript traktuje moduły. Opcja `module` ustala
format wyjściowy, np. CommonJS lub esnext. Opcja `moduleResolution` ustala, jak szukać
plików przy imporcie. Opcja `outDir` wskazuje katalog z wynikowym kodem JavaScript.

### Składnia

```json
{
	"compilerOptions": {
		"target": "esnext",
		"module": "commonjs",
		"moduleResolution": "node",
		"outDir": "./dist",
		"rootDir": "./src",
		"strict": true
	},
	"include": ["src/**/*"]
}
```

### Przykład

```jsonc
{
	"compilerOptions": {
		// Wersja JavaScript w kodzie wynikowym.
		"target": "esnext",
		// Format modułów: commonjs to klasyczny require w Node.js.
		"module": "commonjs",
		// Sposób szukania modułów, zgodny z Node.js.
		"moduleResolution": "node",
		// Katalog z plikami JavaScript po kompilacji.
		"outDir": "./dist",
		// Katalog z plikami źródłowymi TypeScript.
		"rootDir": "./src",
		// Włącza ścisłe sprawdzanie typów.
		"strict": true
	},
	// Pliki, które mają zostać skompilowane.
	"include": ["src/**/*"]
}
```

Po uruchomieniu polecenia `npx tsc` pliki `.js` pojawią się w katalogu `dist`.

### Ćwiczenie

Utwórz plik `tsconfig.json`, w którym ustawisz `outDir` na `./build`, `rootDir` na
`./src` oraz `module` na `commonjs`. Dodaj także `"include": ["src/**/*"]`, aby
kompilator znał pliki źródłowe. Następnie uruchom kompilację poleceniem `npx tsc`
i sprawdź, czy w katalogu `build` pojawiły się pliki `.js`. (W przykładzie powyżej
użyto katalogu `dist`; w zadaniu wynik trafia do `build`.)

---

# Przykłady

## Podział kodu na pliki

### Opis

Program można podzielić na pliki według odpowiedzialności. Przykład rozdziela dane
ucznia, logikę obliczania średniej i punkt startowy aplikacji.

### Składnia

```typescript
// Plik modułu z danymi
export const nazwa = "wartosc";

// Plik z logiką
import { nazwa } from "./dane";
```

### Przykład

```typescript
// Plik: klasa.ts
// Moduł przechowuje dane klasy.
export const nazwaKlasy = "3A";

// Tablica ocen uczniów tej klasy.
export const oceny: number[] = [4, 5, 3, 5];
```

```typescript
// Plik: statystyka.ts
// Moduł zawiera funkcję obliczającą średnią.
export function srednia(liczby: number[]): number {
	// Sumujemy wszystkie elementy tablicy.
	const suma = liczby.reduce((sumaDotychczasowa, liczba) => sumaDotychczasowa + liczba, 0);
	// Dzielimy sumę przez liczbę elementów.
	return suma / liczby.length;
}
```

```typescript
// Plik: main.ts
// Punkt startowy łączy elementy z różnych modułów.
import { nazwaKlasy, oceny } from "./klasa";
import { srednia } from "./statystyka";

// Wynik: Klasa 3A, srednia ocen: 4.25
console.log(`Klasa ${nazwaKlasy}, srednia ocen: ${srednia(oceny)}`);
```

Oczekiwany wynik:

```
Klasa 3A, srednia ocen: 4.25
```

### Ćwiczenie

Utwórz plik `dane.ts` z tablicą `liczby` z wartościami `[10, 20, 30]` oraz plik
`narzedzia.ts` z funkcją `maksimum`, która zwraca największą liczbę w tablicy.
W `main.ts` wypisz wynik funkcji dla tablicy z pliku `dane.ts`.

## Eksport i import interfejsów z klasą

### Opis

Klasa i interfejs mogą być w różnych plikach. Klasa implementuje interfejs,
a oba są eksportowane i importowane osobno.

### Składnia

```typescript
// Interfejs w osobnym pliku
export interface Zwierze {
	dzwiek(): string;
}

// Klasa implementująca interfejs
import type { Zwierze } from "./zwierze";
export class Pies implements Zwierze {
	dzwiek(): string {
		return "Hau";
	}
}
```

### Przykład

```typescript
// Plik: zwierze.ts
// Interfejs określa, że każde zwierzę musi mieć metodę dzwiek.
export interface Zwierze {
	dzwiek(): string;
}
```

```typescript
// Plik: pies.ts
// Klasa Pies implementuje interfejs Zwierze z osobnego pliku.
import type { Zwierze } from "./zwierze";

export class Pies implements Zwierze {
	// Zwracamy dźwięk wydawany przez psa.
	dzwiek(): string {
		return "Hau";
	}
}
```

```typescript
// Plik: main.ts
// Importujemy klasę Pies i wywołujemy jej metodę.
import { Pies } from "./pies";

const burek = new Pies();

// Wynik: Hau
console.log(burek.dzwiek());
```

Oczekiwany wynik:

```
Hau
```

### Ćwiczenie

Utwórz interfejs `Pojazd` z metodą `jedz(): string` w pliku `pojazd.ts`. Następnie
utwórz klasę `Rower` w pliku `rower.ts`, która implementuje ten interfejs i zwraca
tekst `Jade rowerem`. Wypisz wynik metody w `main.ts`.

---

# Zadania

## Zadanie 1: Eksport i import funkcji [ŁATWE]

Utwórz plik `powitania.ts` z funkcją `powitaj(imie: string): string`, która zwraca
tekst `Cześć, <imie>!`. Zaimportuj funkcję w pliku `main.ts` i wypisz powitanie
dla dowolnego imienia.

## Zadanie 2: Podział danych na moduły [ŚREDNIE]

Utwórz plik `produkty.ts` z eksportowaną tablicą obiektów z polami `nazwa: string`
i `cena: number`. Utwórz plik `koszyk.ts` z funkcją `sumaCen`, która zwraca sumę cen
produktów. W `main.ts` wypisz sumę cen dla wszystkich produktów z tablicy.

## Zadanie 3: Typy i klasy w osobnych plikach [TRUDNE]

Utwórz plik `typy.ts` z interfejsem `Uczen` (pola `imie: string`, `ocena: number`)
oraz typem `Klasa` jako tablicą elementów `Uczen`. Utwórz plik `klasa.ts` z funkcją
`najlepszyUczen`, która przyjmuje `Klasa` i zwraca ucznia z najwyższą oceną.
Użyj `import type` tam, gdzie to możliwe. W `main.ts` wypisz imię najlepszego ucznia.

## Zadanie 4: Konfiguracja projektu wielomodułowego [EXPERT]

Utwórz strukturę projektu z katalogiem `src` zawierającym co najmniej trzy pliki:
`typy.ts`, `obliczenia.ts` i `main.ts`. Skonfiguruj `tsconfig.json` tak, aby
kompilacja trafiała do katalogu `dist`, a pliki były szukane w `src`. Dodaj
eksport domyślny w jednym z modułów i import nazwany w drugim. Uruchom kompilację
poleceniem `npx tsc` i uruchom wynikowy plik `dist/main.js` poleceniem `node`.

---

# Podsumowanie

## Kluczowe wnioski

- Plik z `export` lub `import` jest modułem i ma własny zakres nazw.
- Elementy eksportujesz słowem `export`, a importujesz słowem `import`.
- Typy można przenosić do osobnych plików i importować przez `import type`.
- Opcje `module`, `moduleResolution`, `outDir` i `rootDir` w `tsconfig.json`
  sterują kompilacją modułów.

## Najczęstsze błędy i pułapki

- Brak słowa `export` przy elemencie, który ma być używany w innym pliku.
- Błędna ścieżka w `from`, np. brak `./` lub zła nazwa pliku.
- Import domyślny zapisany z nawiasami klamrowymi lub odwrotnie.
- Brak pliku `tsconfig.json` lub zły katalog `include`.

## Dobre praktyki

- Dziel kod według odpowiedzialności, np. dane, logika, typy.
- Używaj `import type` dla importów samych typów.
- Trzymaj ustawienia kompilatora w `tsconfig.json` i włącz `strict`.
- Zwracaj uwagę na to, co edytor VS Code podkreśla na czerwono.

## Co dalej?

Sprawdź dokumentację TypeScript dotyczącą modułów i spróbuj zbudować własny,
kilkuplikowy projekt, np. prostą aplikację do zarządzania listą zadań.
