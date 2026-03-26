/*# Gioco dei dadi
Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto.

Prima di partire a scrivere codice poniamoci qualche domanda:
Che ci sia un array da qualche parte?
Se dobbiamo confrontare qualcosa che "cosa" ci serve?*/

// creo un array per il dado, con valori da 1 a 6
const dadoSei = ['1', '2', '3', '4', '5', '6']; 
// console.log(dadoSei);


const vai = prompt('Lancia un dado','Vai!') // comando per innescare la chain
let lancioPlayer = false; // aggiungo valore booleano per uscire dal loop
let tiroSortePlayer = 0; // aggiungo variabile che mi serve poi in questo scope

let indiceTiroPlayer = Math.floor(Math.random() * 10 )  // simulo il tiro con Math.random
        // se Math.random genera un numero da 0 a 1, aggiuingendo 1 e * 10 lo fa da 1 a 10
        // lo useremo per scorrere l'array

if (vai === 'Vai!') { 
    //do {// se l'utente ci da il comando, fai
        // ora devo rendere usare l'indice tiro per scorrere l'array e leggere il valore
        // se il valore e'maggiore di 6, bisogna usare il modulo di 6 per assegnare valore
        if (indiceTiroPlayer > 5 ) { 
            indiceTiroPlayer = indiceTiroPlayer % 5;
            // SCOMMENTA PER CHECK console.log(indiceTiro); // funziona!!!!!!!!
        }

            tiroSortePlayer = Number(dadoSei[indiceTiroPlayer]); //il tiro ha il valore che 
            // si trova all'indiceTiro nellárray del dado
            console.log(`Il risultato del giocatore è ${tiroSortePlayer}!`)
            lancioPlayer = true;
    // } while (lancioPlayer === false); // esci dal ciclo
} 

const ok = prompt('Ora tocca a cpu!','Ok!') // comando per innescare la chain
let lancioCpu = false; // aggiungo valore booleano per uscire dal loop
let tiroSorteCpu = 0; // aggiungo variabile che mi serve poi in questo scope

let indiceTiroCpu = Math.floor(Math.random() * 10 )  // simulo un nuovo tiro con Math.random

if (ok === 'Ok!') { 
    // do {// se l'utente ci da il comando, fai
        // ora devo rendere usare l'indice tiro per scorrere l'array e leggere il valore
        // se il valore e'maggiore di 6, bisogna usare il modulo di 6 per assegnare valore
        if (indiceTiroCpu > 5 ) { 
            indiceTiroCpu = indiceTiroCpu % 5;
            // SCOMMENTA PER CHECK console.log(indiceTiroDue); // funziona!!!!!!!!
        }

            tiroSorteCpu = Number(dadoSei[indiceTiroCpu]); //il tiro ha il valore che 
            // si trova all'indiceTiro nellárray del dado
            console.log(`Il risultato di cpu è ${tiroSorteCpu}!`)
            lancioCpu = true;
   //  } while (lancioCpu === false); // esci dal ciclo
} 
console.log('player:',tiroSortePlayer, typeof(tiroSortePlayer))
console.log('cpu:',tiroSorteCpu,typeof(tiroSorteCpu))



if (tiroSorteCpu > tiroSortePlayer) {
    console.log('Hai perso...');
} else if (tiroSortePlayer > tiroSorteCpu) {
    console.log('Hai vinto!');
} else {
    console.log('Un pareggio!');
}

