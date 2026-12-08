# TypeScript: Obiekty i interfejsy

## Cele lekcji

W tej lekcji nauczysz się opisywać kształt obiektów w TypeScript. Na przykładzie
prostej listy zadań (TODO) poznasz typy obiektowe, interfejsy i aliasy typów.
Opisane kształty danych pozwalają kompilatorowi wykryć błędy, zanim program
zostanie uruchomiony.

## Co będziesz umieć po tej lekcji?

- Opisać obiekt za pomocą typu obiektowego
- Zdefiniować interfejs i użyć go w funkcjach
- Utworzyć alias typu za pomocą słowa `type`
- Wskazać różnice między interfejsem a aliasem typu
- Stosować pola opcjonalne (`?`) oraz pola tylko do odczytu (`readonly`)

---

# Informacje

## Ogólne informacje

TypeScript dodaje do JavaScriptu system typów. Dla obiektów oznacza to, że możesz
określić, jakie pola muszą istnieć i jakiego są typu. Edytor podpowiada wtedy
nazwy pól, a kompilator zgłasza literówki i brakujące dane.

Przykłady:

- Typ obiektowy (object type) - opis kształtu obiektu zapisany w nawiasach klamrowych
- Interfejs (interface) - nazwany typ obiektowy, który można rozszerzać
- Alias typu (type alias) - nazwa nadana dowolnemu typowi za pomocą słowa `type`

## Typy obiektowe

Typ obiektowy (object type) określa nazwy pól i ich typy. Zapisujesz go bezpośrednio
przy deklaracji zmiennej.

### Przykład

```ts
// Zmienna zadanie musi mieć pola tytul (tekst) i zrobione (wartość logiczna)
let zadanie: { tytul: string; zrobione: boolean } = {
	tytul: "Kupić mleko",
	zrobione: false,
};

// Wypisuje wartość pola tytul
console.log(zadanie.tytul);
```

Wynik:

```
Kupić mleko
```

## Interfejsy

Interfejs (interface) to nazwany typ obiektowy zapisany słowem kluczowym `interface`.
Taki opis można użyć w wielu miejscach programu.

### Składnia

```ts
interface NazwaInterfejsu {
	pole: typ;
}
```

### Przykład

```ts
// Interfejs opisuje zadanie na liście TODO
interface Zadanie {
	tytul: string;
	zrobione: boolean;
}

// Funkcja przyjmuje obiekt zgodny z interfejsem Zadanie
function opisZadanie(zadanie: Zadanie): string {
	// Zwraca tekst z tytułem i statusem zadania
	return `${zadanie.tytul} - ${zadanie.zrobione ? "gotowe" : "do zrobienia"}`;
}

const pierwsze: Zadanie = { tytul: "Nauczyć się TypeScript", zrobione: false };

// Wypisuje opis zadania
console.log(opisZadanie(pierwsze));
```

Wynik:

```
Nauczyć się TypeScript - do zrobienia
```

### Zadanie

Napisz interfejs `Uzytkownik` z polami `imie` (tekst) i `wiek` (liczba). Następnie
utwórz obiekt tego typu i wypisz jego imię.

## Rozszerzanie interfejsów

Interfejsy można rozszerzać za pomocą słowa kluczowego `extends`. Pozwala to tworzyć nowy interfejs na podstawie istniejącego, dodając nowe pola.

### Składnia

```ts
interface Bazowy {
	pole: typ;
}

interface Rozszerzony extends Bazowy {
	nowePole: typ;
}
```

### Przykład

```ts
interface ZadanieZPriorytetem extends Zadanie {
	priorytet: Priorytet;
}

const pierwszeZPriorytetem: ZadanieZPriorytetem = { tytul: "Nauczyć się TypeScript (priorytet wysoki)", zrobione: false, priorytet: "wysoki" };

// Wypisuje opis zadania
console.log(opisZadanie(pierwszeZPriorytetem));
```

Wynik:

```
Nauczyć się TypeScript (priorytet wysoki) - do zrobienia
```

### Zadanie

Rozszerz interfejs `Uzytkownik` o pole opcjonalne `email` typu `string`. Utwórz obiekt tego typu, który nie będzie zawierał pola `email`.

## Aliasy typów

Alias typu (type alias) to nazwa nadana typowi za pomocą słowa kluczowego `type`.
Może opisywać obiekty, ale też dowolne inne typy, np. sumy wartości.

### Składnia

```ts
type NazwaTypu = typ;
```

### Przykład

```ts
// Alias opisuje obiekt zadania tak samo jak interfejs
type ZadanieTODO = {
	tytul: string;
	zrobione: boolean;
};

// Alias może też nazwać sumę typów - priorytet może być tylko jedną z tych wartości
type Priorytet = "niski" | "wysoki";

const zadanie: ZadanieTODO = { tytul: "Wynieść śmieci", zrobione: true };
const waznosc: Priorytet = "wysoki";

// Wypisuje tytuł zadania i jego priorytet
console.log(zadanie.tytul, waznosc);
```

Wynik:

```
Wynieść śmieci wysoki
```

### Zadanie

Utwórz alias `Ocena` będący sumą liczb `1 | 2 | 3 | 4 | 5`. Zadeklaruj zmienną tego
typu i przypisz do niej wartość `4`.

## Pola opcjonalne i tylko do odczytu

Pole opcjonalne oznaczasz znakiem `?` po nazwie pola. Pole tylko do odczytu oznaczasz
słowem `readonly`. Takiego pola nie można zmienić po utworzeniu obiektu.

### Przykład

```ts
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
console.log(zadanie.tytul, zadanie.termin);
```

Wynik:

```
Zrobić duże zakupy undefined
```

### Zadanie

Dodaj do interfejsu `Zadanie` pole opcjonalne `priorytet` typu `string` i utwórz
obiekt, który nie będzie zawierał tego pola.

## Różnice między interfejsem a aliasem typu

Interfejs i alias typu często zastępują się nawzajem, ale mają kilka różnic:

- Interfejs może być rozszerzony przez `extends` oraz przez ponowne deklarowanie
  o tej samej nazwie (scalanie deklaracji)
- Alias typu może nazwać dowolny typ, np. sumę `string | number`
- Interfejsy są preferowane do opisu kształtu obiektów, aliasy do złożonych typów

### Przykład

```ts
// Interfejs rozszerzony przez extends
interface Zadanie {
	tytul: string;
}

interface ZadanieZTerminem extends Zadanie {
	termin: string;
}

// Alias może nazwać sumę typów
type Identyfikator = string | number;

const zadanie: ZadanieZTerminem = { tytul: "Oddać projekt", termin: "2024-06-01" };
const id: Identyfikator = 7;

// Wypisuje tytuł zadania i identyfikator
console.log(zadanie.tytul, id);
```

Wynik:

```
Oddać projekt 7
```

### Zadanie

Utwórz interfejs `ZadanieZPriorytetem` rozszerzający `Zadanie` o pole `priorytet`
typu `string`. Utwórz obiekt tego typu i wypisz jego priorytet.

---

# Przydatne funkcje / składnia / itd

## Typy obiektowe i interfejsy w funkcjach

### Opis

Interfejsy służą do opisu parametrów i wartości zwracanych przez funkcje.

### Składnia

```ts
function nazwa(parametr: NazwaInterfejsu): typ {
	// ciało funkcji
}
```

### Przykład

```ts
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
const gotowe = oznaczJakoZrobione(zadanie);

// Wypisuje status nowego obiektu
console.log(gotowe.zrobione);
```

Wynik:

```
true
```

### Zadanie

Napisz funkcję `zmienTytul`, która przyjmuje zadanie i nowy tytuł, a zwraca nowy
obiekt zadania z zaktualizowanym tytułem.

---

# Przykłady

## Lista zadań TODO

### Opis

Przykład pokazuje listę zadań opisaną interfejsem i funkcję liczącą zadania do zrobienia.

### Składnia

```ts
const lista: Zadanie[] = [];
```

### Przykład

```ts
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
	return zadania.filter((zadanie) => !zadanie.zrobione).length;
}

// Wypisuje liczbę zadań do zrobienia
console.log(liczbaDoZrobienia(lista));
```

Wynik:

```
2
```

### Zadanie

Dodaj do tablicy `lista` nowe zadanie z `id` równym `4` i wypisz łączną liczbę zadań.

---

# Zadania

## Zadanie 1: [ŁATWE] Opis produktu

Zdefiniuj interfejs `Produkt` z polami `nazwa` (tekst), `cena` (liczba) i `dostepny`
(wartość logiczna). Utwórz obiekt tego typu i wypisz jego nazwę oraz cenę.

## Zadanie 2: [ŚREDNIE] Alias statusu

Utwórz alias `Status` będący sumą tekstów `"nowe" | "w trakcie" | "zakonczone"`.
Zdefiniuj interfejs `Projekt` z polami `nazwa` i `status` typu `Status`. Utwórz dwa
projekty i wypisz ich statusy.

## Zadanie 3: [TRUDNE] Pola opcjonalne i tylko do odczytu

Zdefiniuj interfejs `Uzytkownik` z polem `readonly login` (tekst), polem `email`
(tekst) oraz opcjonalnym polem `telefon` (tekst). Napisz funkcję `opisUzytkownika`,
która zwraca tekst zawierający login oraz email, a jeśli telefon jest podany - także
telefon. Wywołaj funkcję dla dwóch użytkowników: z telefonem i bez telefonu.

## Zadanie 4: [EXPERT] Rozszerzanie interfejsów

Zdefiniuj interfejs `Element` z polem `id` (liczba) i interfejs `Zadanie` rozszerzający
`Element` o pola `tytul` i `zrobione`. Utwórz tablicę zadań typu `Zadanie[]`, napisz
funkcję `filtrujZrobione`, która zwraca tylko wykonane zadania, a następnie wypisz
identyfikatory zadań, które zostały zrobione.

---

# Podsumowanie

## Kluczowe wnioski

- Typ obiektowy opisuje nazwy i typy pól obiektu
- Interfejs jest nazwanym typem obiektowym, który można rozszerzać przez `extends`
- Alias typu `type` może nazwać dowolny typ, w tym sumy typów
- Pola opcjonalne oznacza się `?`, a pola tylko do odczytu `readonly`

## Najczęstsze błędy

- Brak pola wymaganego przez interfejs w tworzonym obiekcie
- Próba zmiany pola `readonly` po utworzeniu obiektu
- Literówka w nazwie pola, którą kompilator wykrywa jako błąd
- Mylenie składni `interface` z `type` przy sumach typów

## Dobre praktyki

- Używaj interfejsów do opisu kształtu obiektów
- Oznaczaj jako `readonly` pola, które nie powinny się zmieniać
- Nazywaj typy w sposób opisowy, np. `Zadanie`, `Uzytkownik`
- Korzystaj z podpowiedzi edytora (VS Code), aby poznać pola obiektu

## Co dalej?

Sprawdź w dokumentacji TypeScript sekcje o typach użytkowych (utility types), takie jak
`Partial` i `Readonly`, oraz spróbuj przerobić listę TODO z tej lekcji na własny projekt.
