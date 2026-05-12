/*1. Trova i Promossi
Dato un array di voti, crea un nuovo array chiamato promossi che contenga solo i voti superiori o uguali a 18.*/

const voti = [12, 25, 18, 14, 30, 28, 16];

voti.filter(voto => voto >= 18); 
console.log(voto);

/*2. Allarme Intruso
Scrivi un ciclo che scorra l'array utenti. Se trovi il nome "Malware", stampa in console "Intruso trovato!" e interrompi il ciclo immediatamente*/
const utenti = ["Luca", "Marco", "Malware", "Anna"];
// Risultato atteso: Stampa "Intruso trovato!" una sola volta.
 for (let i = 0; i < utenti.length; i++) {
        if (utenti[i] === "Malware") {
            return "Intruso trovato!"; 
        }
    }

    //ho sbaglito la chiusura e il termini della del ciclo
   
/*3. Somma i Numeri Positivi
Calcola la somma totale solo dei numeri positivi presenti nell'array.*/
const bilancio = [100, -50, 200, -20, 30];
// Risultato atteso: 330

let somma = 0; // ho usato const apposto di let 

for (let i = 0 ; i < bilancio.length ; i++ ){
    if(bilancio[i] > 0 ){ // ho dimenticato index per controllare ogni singolo elemento 
        somma += bilancio[i]; // per sommare tutti e aggiungere il valore della somma 
    }
}
console.log(somma);

/*4. Conta i Booleani
Dato un array misto, conta quante volte compare il valore booleano true.*/
const feedback = [true, false, "ok", true, 10, true];
// Risultato atteso: 3
let contatore = 0;
for (let i = 0 ; i < feedback.length; i++){
    if(feedback[i] === true){
        contatore++;
        console.log(contatore)
    }


}

/*6. Formattazione Prezzi
Dato un array di numeri, usa .map() per trasformarli in stringhe formattate con il simbolo dell'Euro (€).*/
const prezzi = [10, 25, 50, 100];
// Risultato atteso: ["10€", "25€", "50€", "100€"]

prezzi.map((prezzo)=>{
    prezzo + "$";
    console.log(prezzo)
})

/*7. Stato Account
Hai un array di oggetti che rappresentano degli utenti. Usa .map() per restituire un array di stringhe che dica "Attivo" se l'utente è online, altrimenti "Offline".*/
const sessioni = [
    { user: "Leo", online: true },
    { user: "Sara", online: false },
    { user: "Paolo", online: true }
];
// Risultato atteso: ["Attivo", "Offline", "Attivo"]

sessioni.map((sessione)=>{
    if(sessione.online === true ){
        return "attivo";
    }
    else{
        return "offline";

    } 
    
});
console.log(sessione);

/*8. Calcolo Quadrati
Dato un array di numeri, restituisci un nuovo array dove ogni numero è elevato al quadrato.*/
const base = [2, 4, 6, 8];
// Risultato atteso: [4, 16, 36, 64]

base.map((quadrato)=> {
    return(quadrato * quadrato );
    
});

console.log(quadrato);

/*9. Lista Nomi (Uppercase)
Dato un array di nomi, usa .map() per trasformarli tutti in MAIUSCOLO.*/
const nomi = ["mario", "luigi", "peach"];
// Risultato atteso: ["MARIO", "LUIGI", "PEACH"]

nomi.map((maiuscolo)=>{
    return (maiuscolo.toLocaleUpperCase());
}):
console.log(maiuscolo);


/*10. Validazione Password
Dato un array di password (stringhe), usa .map() per restituire un array di booleani: true se la password è più lunga di 8 caratteri, false se è più corta.*/


const passwords = ["12345", "passwordSicura2024", "qwerty", "booleanLover"];
// Risultato atteso: [false, true, false, true]

 passwords.map((validazione)=>{
    if(validazione.length > 8){
        return (true);
    } else {
        return (false);
    }
    console.log(validazione);
});
