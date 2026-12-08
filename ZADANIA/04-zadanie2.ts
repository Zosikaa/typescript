/*

Utwórz alias Status będący sumą tekstów "nowe" | "w trakcie" | "zakonczone". Zdefiniuj interfejs Projekt z polami nazwa i status typu Status. Utwórz dwa projekty i wypisz ich statusy.

*/

type Status = "nowe" | "w trakcie" | "zakonczone";

interface Projekt {
    nazwa: string;
    status: Status;
}

const projekt1: Projekt = {nazwa: "Projekt 1", status: "nowe"};
const projekt2: Projekt = {nazwa: "Projekt 2", status: "w trakcie"};

console.log(projekt1.status);
console.log(projekt2.status);