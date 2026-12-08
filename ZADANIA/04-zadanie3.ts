/*

Zdefiniuj interfejs Uzytkownik z polem readonly login (tekst), polem email (tekst) oraz opcjonalnym polem telefon (tekst). Napisz funkcję opisUzytkownika, która zwraca tekst zawierający login oraz email, a jeśli telefon jest podany - także telefon. Wywołaj funkcję dla dwóch użytkowników: z telefonem i bez telefonu.

*/

interface Uzytkownik {
    readonly login: string;
    email: string;
    telefon?: string;
}

function opisUzytkownika(uzytkownik: Uzytkownik): string {
    let opis = `Login: ${uzytkownik.login}, Email: ${uzytkownik.email}`;

    if (uzytkownik.telefon) {
        opis += `, Telefon: ${uzytkownik.telefon}`;
    }   

    return opis;
}   

const uzytkownik1: Uzytkownik = {login: "user1", email: "user1@example.com"};
const uzytkownik2: Uzytkownik = {login: "user2", email: "user2@example.com", telefon: "123-456-789"};

console.log(opisUzytkownika(uzytkownik1));
console.log(opisUzytkownika(uzytkownik2));