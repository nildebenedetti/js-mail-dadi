/*# Gioco dei dadi
Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto.

Prima di partire a scrivere codice poniamoci qualche domanda:
Che ci sia un array da qualche parte?
Se dobbiamo confrontare qualcosa che "cosa" ci serve?*/

// creo un array per il dado, con valori da 1 a 6
const dadoSei = ['1', '2', '3', '4', '5', '6']; 
console.log(dadoSei);

// simulo il tiro con Math.random
// se Math.random genera un numero da 0 a 1, aggiuingendo 1 e * 10 lo fa da 1 a 10
// lo useremo per scorrere l'array

let indiceTiro = Math.floor(Math.random() * 10 );
console.log(tiroRandom);

// ora devo rendere usare l'indice tiro per scorrere l'array e leggere il valore



// chiedo all'utente di lanciare il dado tramite prompt

// lo registro in const

        // genero messaggio `` il tuo punteggio e'
// chiedo allútente di passare turno alla cpu e registro in variabile computer
        // genero messaggio ``il punteggio di cpu e'
    // SE punteggio player > punteggio cpu
        // mostra messaggio hai vinto
    // SE punteggio cpu > playr
         // mostra messaggio game over
    // ALTRIMENTI messaggio `` e un pareggio
    
