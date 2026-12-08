/*

Utwórz klasę KontoBankowe z prywatną właściwością saldo: number oraz metodami:

wplata(kwota: number): void - zwiększa saldo,
wyplata(kwota: number): void - zmniejsza saldo, jeśli jest wystarczająco pieniędzy,
pokazSaldo(): number - zwraca saldo.
Przetestuj działanie klasy na kilku operacjach.

*/


class KontoBankowe {
    private saldo: number;

    constructor() {
        this.saldo = 0;
    }

    wplata(kwota: number): void {
        this.saldo += kwota;
    }

    wyplata(kwota: number): void {
        if (kwota <= this.saldo) {
            this.saldo -= kwota;
        } else {
            console.log("Brak wystarczających środków na koncie.");
        }
    }

    pokazSaldo(): number {
        return this.saldo;
    }
}

const konto = new KontoBankowe();

konto.wplata(1000);
console.log(konto.pokazSaldo());

konto.wyplata(500);
console.log(konto.pokazSaldo());

konto.wyplata(1500);
console.log(konto.pokazSaldo());
