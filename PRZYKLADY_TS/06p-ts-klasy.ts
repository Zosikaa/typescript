// TypeScript: Klasy w TypeScript

export {};


/**
 * @description Klasa opisująca ucznia z typowanymi właściwościami.
 * Odpowiada za przechowanie danych ucznia i ich prezentację.
 * @architectural-note Typowane właściwości chronią przed przypadkowym
 * przypisaniem wartości o niewłaściwym typie, np. tekstu do wieku.
 * @inf04-relevance Klasy z typowanymi właściwościami są podstawą
 * modelowania danych w aplikacjach oceniane na egzaminie INF.04.
 */
class Uczen {
	imie: string;
	wiek: number;
	czyAktywny: boolean;

	constructor(imie: string, wiek: number) {
		this.imie = imie;
		this.wiek = wiek;
		this.czyAktywny = true;
	}

	/**
	 * @description Zwraca tekst z opisem ucznia.
	 * @architectural-note Metoda nie modyfikuje stanu obiektu.
	 * @inf04-relevance Zachowanie zapisane w klasie upraszcza kod.
	 */
	przedstawSie(): string {
		return `Mam na imię ${this.imie} i mam ${this.wiek} lat.`;
	}
}

const uczenJan: Uczen = new Uczen("Jan", 17);

// Wynik: Mam na imię Jan i mam 17 lat.
console.log(uczenJan.przedstawSie());


/**
 * @description Klasa konta bankowego z publicznym właścicielem
 * i prywatnym saldem.
 * @architectural-note Modyfikator private nie pozwala na bezpośrednią
 * zmianę salda z zewnątrz klasy.
 * @inf04-relevance Ukrywanie danych za pomocą private jest kluczowym
 * zagadnieniem jakości kodu na egzaminie INF.04.
 */
class Konto {
	public wlasciciel: string;
	private saldo: number;

	constructor(wlasciciel: string, saldo: number) {
		this.wlasciciel = wlasciciel;
		this.saldo = saldo;
	}

	/**
	 * @description Zwraca tekst z aktualnym saldem konta.
	 * @architectural-note Dostęp do prywatnego salda odbywa się przez
	 * metodę publiczną.
	 * @inf04-relevance Udostępnianie danych przez metody to wzorzec
	 * projektowania klas.
	 */
	public pokazSaldo(): string {
		return `Saldo: ${this.saldo} zł`;
	}
}

const kontoAnny: Konto = new Konto("Anna", 100);

// Wynik: Anna
console.log(kontoAnny.wlasciciel);
// Wynik: Saldo: 100 zł
console.log(kontoAnny.pokazSaldo());
// Błąd kompilacji: właściwość "saldo" jest prywatna
// console.log(kontoAnny.saldo);


/**
 * @description Klasa produktu z właściwościami tworzonymi przez konstruktor.
 * Oblicza wartość magazynu produktu.
 * @architectural-note Skrócona deklaracja właściwości eliminuje
 * powtarzalny kod przypisań.
 * @inf04-relevance Skrócona deklaracja to nowoczesny zapis klas
 * w TypeScript.
 */
class Produkt {
	constructor(
		public nazwa: string,
		public cena: number,
		private ilosc: number = 0
	) {}

	/**
	 * @description Oblicza wartość magazynu jako iloczyn ceny i ilości.
	 * @architectural-note Obliczenie jest w klasie, więc logika
	 * pozostaje w jednym miejscu.
	 * @inf04-relevance Łączenie danych i logiki w jednej klasie to
	 * podstawa programowania obiektowego.
	 */
	wartoscMagazynu(): number {
		return this.cena * this.ilosc;
	}
}

const produktChleb: Produkt = new Produkt("Chleb", 5, 10);

// Wynik: Chleb
console.log(produktChleb.nazwa);
// Wynik: 50
console.log(produktChleb.wartoscMagazynu());


/**
 * @description Interfejs opisujący obiekty, które można odtworzyć.
 * Określa kontrakt, czyli metody wymagane od klasy.
 * @architectural-note Interfejs oddziela wymagania od implementacji.
 * @inf04-relevance Interfejsy to podstawowe narzędzie projektowania
 * kodu na egzaminie INF.04.
 */
interface Odtwarzalny {
	odtworz(): void;
}

/**
 * @description Klasa piosenki implementująca interfejs Odtwarzalny.
 * @architectural-note Implements wymusza obecność metody odtworz.
 * @inf04-relevance Implementacja interfejsu pokazuje kontrakt sprawdzany
 * przez kompilator.
 */
class Piosenka implements Odtwarzalny {
	constructor(public tytul: string) {}

	/**
	 * @description Wypisuje informację o odtwarzaniu piosenki.
	 * @architectural-note Metoda realizuje wymaganie z interfejsu.
	 * @inf04-relevance Spełnienie kontraktu interfejsu jest częste
	 * w zadaniach programistycznych.
	 */
	odtworz(): void {
		console.log(`Odtwarzam: ${this.tytul}`);
	}
}

const piosenkaSenOWarszawie: Piosenka = new Piosenka("Sen o Warszawie");

// Wynik: Odtwarzam: Sen o Warszawie
piosenkaSenOWarszawie.odtworz();


/**
 * @description Klasa abstrakcyjna figury. Nie można utworzyć jej obiektu
 * bezpośrednio. Definiuje wspólną metodę opis oraz abstrakcyjną obliczPole.
 * @architectural-note Klasa abstrakcyjna wymusza implementację obliczania
 * pola w każdej klasie potomnej.
 * @inf04-relevance Klasy abstrakcyjne i dziedziczenie są typowym
 * zagadnieniem projektowania obiektowego w egzaminie INF.04.
 */
abstract class Figura {
	constructor(public nazwa: string) {}

	/**
	 * @description Metoda abstrakcyjna, która musi zostać zaimplementowana
	 * w klasie potomnej.
	 * @architectural-note Brak ciała metody wymusza konkretną implementację.
	 * @inf04-relevance Metody abstrakcyjne wymuszają kontrakt w hierarchii.
	 */
	abstract obliczPole(): number;

	/**
	 * @description Zwraca tekst z nazwą figury i jej polem.
	 * @architectural-note Metoda dziedziczona korzysta z metody abstrakcyjnej.
	 * @inf04-relevance Użycie metody abstrakcyjnej w zwykłej metodzie to
	 * częsty wzorzec w dziedziczeniu.
	 */
	opis(): string {
		return `${this.nazwa} o polu ${this.obliczPole()}`;
	}
}

/**
 * @description Klasa kwadratu dziedziczącą po klasie Figura.
 * @architectural-note Konstruktor wywołuje super, aby zainicjalizować
 * część odziedziczoną po klasie bazowej.
 * @inf04-relevance Dziedziczenie i wywołanie super to kluczowe elementy
 * programowania obiektowego.
 */
class Kwadrat extends Figura {
	constructor(private bok: number) {
		super("Kwadrat");
	}

	/**
	 * @description Oblicza pole kwadratu jako iloczyn boku przez siebie.
	 * @architectural-note Implementacja metody abstrakcyjnej jest wymagana.
	 * @inf04-relevance Implementacja metody abstrakcyjnej jest częstym
	 * zadaniem na egzaminie INF.04.
	 */
	obliczPole(): number {
		return this.bok * this.bok;
	}
}

const kwadratOBoku4: Kwadrat = new Kwadrat(4);

// Wynik: Kwadrat o polu 16
console.log(kwadratOBoku4.opis());
// Błąd kompilacji: nie można utworzyć obiektu klasy abstrakcyjnej
// const figura = new Figura("Test");


/**
 * @description Interfejs opisujący zwierzęta, które potrafią się opisać.
 * @architectural-note Interfejs określa wymagania bez narzucania
 * hierarchii dziedziczenia.
 * @inf04-relevance Łączenie interfejsu z klasą abstrakcyjną to częsty
 * wzorzec w projektach obiektowych.
 */
interface Opisywalny {
	opisz(): string;
}

/**
 * @description Klasa abstrakcyjna zwierzęcia implementująca Opisywalny.
 * @architectural-note Klasa abstrakcyjna nie może być utworzona bezpośrednio.
 * @inf04-relevance Połączenie klasy abstrakcyjnej z interfejsem pokazuje
 * dwa mechanizmy wymuszania kontraktu.
 */
abstract class Zwierze implements Opisywalny {
	constructor(public gatunek: string) {}

	/**
	 * @description Metoda abstrakcyjna zwracająca głos zwierzęcia.
	 * @architectural-note Każdy gatunek musi określić własny głos.
	 * @inf04-relevance Metody abstrakcyjne wymuszają spójność hierarchii.
	 */
	abstract dajGlos(): string;

	/**
	 * @description Zwraca tekst z gatunkiem i głosem zwierzęcia.
	 * @architectural-note Zachowanie zależy od klasy potomnej.
	 * @inf04-relevance Ten schemat pokazuje polimorfizm w praktyce.
	 */
	opisz(): string {
		return `${this.gatunek} mówi: ${this.dajGlos()}`;
	}
}

/**
 * @description Klasa psa dziedziczącą po klasie Zwierze.
 * @architectural-note Konstruktor przekazuje gatunek do klasy bazowej.
 * @inf04-relevance Dziedziczenie z przekazaniem parametrów przez super
 * to częste zagadnienie egzaminacyjne.
 */
class Pies extends Zwierze {
	constructor() {
		super("Pies");
	}

	/**
	 * @description Zwraca głos psa.
	 * @architectural-note Implementacja metody abstrakcyjnej jest obowiązkowa.
	 * @inf04-relevance Implementacja metod abstrakcyjnych jest kluczowa
	 * w projektowaniu hierarchii klas.
	 */
	dajGlos(): string {
		return "Hau";
	}
}

const psiPies: Pies = new Pies();

// Wynik: Pies mówi: Hau
console.log(psiPies.opisz());


/**
 * @description Klasa pracownika z chronionym stanowiskiem i prywatną pensją.
 * @architectural-note Modyfikator protected pozwala klasom potomnym na dostęp
 * do stanowiska, a private chroni pensję przed dostępem z zewnątrz.
 * @inf04-relevance Dobór modyfikatorów dostępu jest często oceniany
 * w zadaniach egzaminacyjnych INF.04.
 */
class Pracownik {
	protected stanowisko: string;
	private pensja: number;

	constructor(stanowisko: string, pensja: number) {
		this.stanowisko = stanowisko;
		this.pensja = pensja;
	}

	/**
	 * @description Zwraca nazwę stanowiska pracownika.
	 * @architectural-note Metoda publiczna jest jedynym punktem dostępu
	 * do stanowiska z zewnątrz klasy.
	 * @inf04-relevance Publiczne metody jako interfejs klasy to standard.
	 */
	public pokazStanowisko(): string {
		return this.stanowisko;
	}
}

const pracownikProgramista: Pracownik = new Pracownik("Programista", 8000);

// Wynik: Programista
console.log(pracownikProgramista.pokazStanowisko());


/**
 * @description Klasa książki z publicznymi właściwościami ustawianymi
 * przez skróconą deklarację w konstruktorze.
 * @architectural-note Skrócona deklaracja ogranicza duplikację kodu.
 * @inf04-relevance Skrócona deklaracja właściwości to nowoczesny zapis
 * klas w TypeScript.
 */
class Ksiazka {
	constructor(
		public tytul: string,
		public rokWydania: number
	) {}
}

const ksiazkaLalka: Ksiazka = new Ksiazka("Lalka", 1890);

// Wynik: Lalka 1890
console.log(`${ksiazkaLalka.tytul} ${ksiazkaLalka.rokWydania}`);
