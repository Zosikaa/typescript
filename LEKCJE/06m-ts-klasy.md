# TypeScript: Klasy w TypeScript

## Cele lekcji

Na tej lekcji poznasz klasy w TypeScript. Nauczysz się definiować typowane właściwości,
używać modyfikatorów dostępu (public, private, protected), pisać konstruktor ze skróconą
deklaracją właściwości, implementować interfejsy oraz tworzyć klasy abstrakcyjne.
Klasy grupują dane i zachowania w jednym miejscu, co ułatwia pisanie czytelnego
i bezpiecznego kodu.

## Co będziesz umieć po tej lekcji?

- Zdefiniujesz klasę z typowanymi właściwościami.
- Dobierzesz odpowiedni modyfikator dostępu do właściwości i metody.
- Napiszesz konstruktor ze skróconą deklaracją właściwości.
- Zaimplementujesz interfejs w klasie.
- Utworzysz klasę abstrakcyjną i jej klasę potomną.

---

# Informacje

## Ogólne informacje

Klasa (class) to szablon, na podstawie którego tworzy się obiekty. TypeScript dodaje do
klas z JavaScriptu typowanie właściwości, modyfikatory dostępu oraz możliwość
implementacji interfejsów. Dzięki temu kompilator wykrywa błędy przed uruchomieniem
programu.

Przykłady:

- Klasa (class) - szablon opisujący właściwości i metody obiektu.
- Obiekt (object) - egzemplarz klasy utworzony za pomocą słowa kluczowego `new`.
- Właściwość (property) - zmienna należąca do klasy.
- Metoda (method) - funkcja należąca do klasy.

## Klasy z typowanymi właściwościami

W TypeScript każda właściwość klasy ma określony typ. Typ zapisujesz po nazwie
właściwości, po dwukropku. Właściwość bez wartości początkowej musi zostać ustawiona
w konstruktorze, inaczej kompilator zgłosi błąd.

```typescript
// Klasa opisująca ucznia z typowanymi właściwościami
class Uczen {
	// Każda właściwość ma jawnie podany typ
	imie: string;
	wiek: number;
	czyAktywny: boolean;

	constructor(imie: string, wiek: number) {
		// Przypisanie wartości do właściwości w konstruktorze
		this.imie = imie;
		this.wiek = wiek;
		// Właściwość logiczna ustawiona na stałe
		this.czyAktywny = true;
	}

	// Metoda zwracająca opis ucznia
	przedstawSie(): string {
		return `Mam na imię ${this.imie} i mam ${this.wiek} lat.`;
	}
}

// Utworzenie obiektu klasy Uczen
const jan = new Uczen("Jan", 17);

// Wynik: Mam na imię Jan i mam 17 lat.
console.log(jan.przedstawSie());
```

## Modyfikatory dostępu

Modyfikatory dostępu określają, skąd można odczytać lub zmienić właściwość albo metodę:

- `public` - dostęp z dowolnego miejsca (domyślnie, jeśli nic nie podano).
- `private` - dostęp tylko wewnątrz klasy.
- `protected` - dostęp wewnątrz klasy i w klasach potomnych.

```typescript
class Konto {
	// Dostęp publiczny - każdy może odczytać nazwę właściciela
	public wlasciciel: string;
	// Dostęp prywatny - saldo jest dostępne tylko wewnątrz klasy
	private saldo: number;

	constructor(wlasciciel: string, saldo: number) {
		this.wlasciciel = wlasciciel;
		this.saldo = saldo;
	}

	// Metoda publiczna, która może korzystać z prywatnego salda
	public pokazSaldo(): string {
		return `Saldo: ${this.saldo} zł`;
	}
}

const konto = new Konto("Anna", 100);

// Wynik: Anna
console.log(konto.wlasciciel);
// Wynik: Saldo: 100 zł
console.log(konto.pokazSaldo());
// Błąd kompilacji: właściwość "saldo" jest prywatna
// console.log(konto.saldo);
```

## Konstruktor i skrócona deklaracja właściwości

Modyfikator dostępu dodany do parametru konstruktora automatycznie tworzy właściwość
klasy i przypisuje do niej wartość. Dzięki temu nie musisz powtarzać kodu.

```typescript
class Produkt {
	// Parametry z modyfikatorami tworzą właściwości automatycznie
	constructor(
		public nazwa: string,
		// równoznaczne z wczesniejszym przykładem:
		//	1. definicja: `public nazwa: string;`
		//	2. przypisanie w konstruktorze: `this.nazwa = nazwa;`
		public cena: number,
		private ilosc: number = 0
	) {
		this.nazwa = 'Produkt ' + this.nazwa;
	}

	// Metoda obliczająca wartość magazynu dla produktu
	wartoscMagazynu(): number {
		return this.cena * this.ilosc;
	}
}

const chleb = new Produkt("Chleb", 5, 10);

// Wynik: Chleb
console.log(chleb.nazwa);
// Wynik: 50
console.log(chleb.wartoscMagazynu());
```

## Klasy implementujące interfejsy

Interfejs (interface) określa kontrakt, czyli właściwości i metody, które musi mieć klasa.
Klasa implementuje interfejs za pomocą słowa kluczowego `implements`. Jeśli klasa nie
spełnia kontraktu, kompilator zgłasza błąd.

```typescript
// Interfejs opisujący obiekty, które można odtworzyć
interface OdtwarzalnyInterface {
	odtworz(): void;
}

// Klasa implementuje interfejs, więc musi mieć metodę odtworz
class Piosenka implements OdtwarzalnyInterface {
	constructor(public tytul: string) {}

	odtworz(): void {
		console.log(`Odtwarzam: ${this.tytul}`);
	}
}

const piosenka = new Piosenka("Sen o Warszawie");

// Wynik: Odtwarzam: Sen o Warszawie
piosenka.odtworz();
```

## Klasy abstrakcyjne

Klasa abstrakcyjna (abstract class) nie może być utworzona bezpośrednio za pomocą `new`.
Służy jako wzorzec dla klas potomnych. Metody abstrakcyjne nie mają ciała i muszą
zostać zaimplementowane w klasie potomnej.

```typescript
// Klasa abstrakcyjna - nie można utworzyć jej obiektu
abstract class Figura {
	constructor(public nazwa: string) {}

	// Metoda abstrakcyjna - klasa potomna musi ją zaimplementować
	abstract obliczPole(): number;

	// Zwykła metoda dziedziczona przez klasy potomne
	opis(): string {
		return `${this.nazwa} o polu ${this.obliczPole()}`;
	}
}

// Klasa potomna rozszerza klasę abstrakcyjną
class Kwadrat extends Figura {
	constructor(private bok: number) {
		super("Kwadrat");
	}

	obliczPole(): number {
		return this.bok * this.bok;
	}
}

const kwadrat = new Kwadrat(4);

// Wynik: Kwadrat o polu 16
console.log(kwadrat.opis());
// Błąd kompilacji: nie można utworzyć obiektu klasy abstrakcyjnej
// const figura = new Figura("Test");
```

---

# Przydatne funkcje / składnia / itd

## Modyfikatory dostępu

### Opis

Modyfikatory `public`, `private` i `protected` kontrolują dostęp do składowych klasy.

### Składnia

```typescript
class NazwaKlasy {
	public wlasciwosc: typ;
	private wlasciwosc: typ;
	protected wlasciwosc: typ;
}
```

### Przykład

```typescript
class Pracownik {
	protected stanowisko: string;
	private pensja: number;

	constructor(stanowisko: string, pensja: number) {
		this.stanowisko = stanowisko;
		this.pensja = pensja;
	}

	// Metoda publiczna zwracająca stanowisko
	public pokazStanowisko(): string {
		return this.stanowisko;
	}
}

const pracownik = new Pracownik("Programista", 8000);

// Wynik: Programista
console.log(pracownik.pokazStanowisko());
```

### Ćwiczenie

Utwórz klasę `Samochod` z prywatną właściwością `przebieg` oraz publiczną metodą
`pokazPrzebieg()`, która zwraca wartość tej właściwości. Sprawdź, czy z zewnątrz klasy
nie da się odczytać właściwości `przebieg`.

## Konstruktor ze skróconą deklaracją właściwości

### Opis

Parametr konstruktora z modyfikatorem dostępu automatycznie staje się właściwością klasy.

### Składnia

```typescript
class NazwaKlasy {
	constructor(public wlasciwosc: typ) {}
}
```

### Przykład

```typescript
class Ksiazka {
	constructor(
		public tytul: string,
		public rokWydania: number
	) {}
}

const ksiazka = new Ksiazka("Lalka", 1890);

// Wynik: Lalka 1890
console.log(`${ksiazka.tytul} ${ksiazka.rokWydania}`);
```

### Ćwiczenie

Utwórz klasę `Film` z publicznymi właściwościami `tytul` i `rok` ustawianymi
w konstruktorze przy użyciu skróconej deklaracji. Utwórz obiekt i wypisz jego tytuł.

---

# Przykłady

## Klasa z interfejsem i klasą abstrakcyjną

### Opis

Przykład łączy klasę abstrakcyjną z interfejsem. Klasa potomna musi spełnić kontrakt
interfejsu oraz zaimplementować metody abstrakcyjne.

### Składnia

```typescript
interface NazwaInterfejsu {
	metoda(): typ;
}

abstract class NazwaKlasyAbstrakcyjnej {
	abstract metoda(): typ;
}

class NazwaKlasy extends NazwaKlasyAbstrakcyjnej implements NazwaInterfejsu {}
```

### Przykład

```typescript
// Interfejs wymagający metody zwracającej opis
interface Opisywalny {
	opisz(): string;
}

// Klasa abstrakcyjna z właściwością i metodą abstrakcyjną
abstract class Zwierze implements Opisywalny {
	constructor(public gatunek: string) {}

	abstract dajGlos(): string;

	opisz(): string {
		return `${this.gatunek} mówi: ${this.dajGlos()}`;
	}
}

class Pies extends Zwierze {
	constructor() {
		super("Pies");
	}

	dajGlos(): string {
		return "Hau";
	}
}

const pies = new Pies();

// Wynik: Pies mówi: Hau
console.log(pies.opisz());
```

### Ćwiczenie

Utwórz klasę abstrakcyjną `Pojazd` z właściwością `marka` i metodą abstrakcyjną
`liczbaKol(): number`. Następnie utwórz klasę `Rower` dziedziczącą po `Pojazd`,
która zwraca wartość 2. Wypisz liczbę kół roweru.

---

# Zadania

## Zadanie 1: [ŁATWE] Klasa Ksiazka

Utwórz klasę `Ksiazka` z właściwościami `tytul: string`, `autor: string` oraz
`strony: number`, ustawianymi w konstruktorze. Dodaj metodę `opis(): string`, która
zwraca tekst w formie: `Tytuł: ..., autor: ..., stron: ...`. Utwórz dwa obiekty
i wypisz ich opisy.

## Zadanie 2: [ŚREDNIE] Konto bankowe

Utwórz klasę `KontoBankowe` z prywatną właściwością `saldo: number` oraz metodami:

- `wplata(kwota: number): void` - zwiększa saldo,
- `wyplata(kwota: number): void` - zmniejsza saldo, jeśli jest wystarczająco pieniędzy,
- `pokazSaldo(): number` - zwraca saldo.

Przetestuj działanie klasy na kilku operacjach.

## Zadanie 3: [TRUDNE] Interfejs i klasa

Utwórz interfejs `Platny` z metodą `cena(): number`. Utwórz klasę abstrakcyjną
`Produkt` z właściwością `nazwa` oraz metodą abstrakcyjną `obliczCene(): number`.
Utwórz klasy `Ksiazka` i `Plyta`, które dziedziczą po `Produkt` i implementują `Platny`.
Każda z nich powinna mieć inną logikę obliczania ceny. Utwórz tablicę obiektów
typu `Platny` i wypisz sumę ich cen.

## Zadanie 4: [EXPERT] System zamówień

Zaprojektuj system zamówień. Utwórz klasę abstrakcyjną `Pozycja` z właściwościami
`nazwa` i `cena` (dostępnymi w klasach potomnych, modyfikator `protected`).
Dodaj interfejs `Rabatowalny` z metodą `zastosujRabat(procent: number): void`.
Utwórz klasę `Zamowienie`, która przechowuje prywatną tablicę pozycji, pozwala dodawać
pozycje metodą `dodaj()` oraz zwraca sumę wartości zamówienia metodą `suma(): number`.
Przetestuj działanie systemu na kilku pozycjach.

---

# Podsumowanie

## Kluczowe wnioski

- Klasy w TypeScript mają typowane właściwości i metody.
- Modyfikatory `public`, `private` i `protected` kontrolują dostęp do składowych.
- Skrócona deklaracja właściwości w konstruktorze ogranicza ilość kodu.
- Klasa implementująca interfejs musi spełniać jego kontrakt.
- Klasa abstrakcyjna służy jako wzorzec dla klas potomnych.

## Najczęstsze błędy

- Próba odczytu właściwości `private` lub `protected` spoza klasy.
- Brak implementacji metody abstrakcyjnej w klasie potomnej.
- Próba utworzenia obiektu klasy abstrakcyjnej za pomocą `new`.
- Brak wywołania `super()` w konstruktorze klasy potomnej.

## Dobre praktyki

- Domyślnie ukrywaj dane za pomocą `private` i udostępniaj je przez metody.
- Używaj skróconej deklaracji właściwości, gdy jest czytelna.
- Dodawaj jawne typy do właściwości i parametrów.
- Używaj interfejsów do opisu wymagań wobec klas.

## Co dalej?

Spróbuj samodzielnie zaprojektować klasy dla prostej aplikacji, np. sklepu lub biblioteki,
z wykorzystaniem dziedziczenia, interfejsów i klas abstrakcyjnych.
