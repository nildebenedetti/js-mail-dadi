console.log("hello!");

/* Mail
Crea una lista di email di invitati ad una festa.
Chiedi all utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.
Nota: 
Non è necessario provvedere alla validazione delle email, però se volete è una feature ben accetta. */



       // se mail si trova in array, allora stampa messaggio di benvenuto
       

const listaInvitati = ['capitan.jacksparrow@aruba.it', 'roxasXIII@live.it', 'pippo-forever@yahoo.it',
     'omino.pandi@zenzero.net', 'u.focaccina@forno.com', 'cappuccetto.red67@gmail.com'] 
     // creo array con dentro 7 mail inventate
console.log(listaInvitati);

const mailUtente = prompt('Inserisci la tua mail','tuamail@dovetipare.com')
// chiedo mail a utente e salvo in variabile 
let invitato = false; //inserisco la condizione invitato che mi serve
                      // per check con valori booleani

for (let i = 0; i < listaInvitati.length; i++) { // scorriamo tutto l'array e proponiamo ad ogni ciclo un if
    let currentMail = listaInvitati[i]; // creo variabile per confrontare la mail del ciclo 
                                        // con la mail utente
    
    
    if (mailUtente === currentMail) { // se la mail utente coincide con una delle mail del ciclo
        invitato = true; // e stato invitato, quindi stampo messaggio
        console.log(` 
            Weila!
            Che piacere vederti.
            Sei pronto per la festa sovversiva del secolo?
            Ti aspettiamo sull'Isola di Javascript il 01/04/2026
            alle ore 17:30.
            Non mancare!`);
    }  
   
}

 if (invitato === false) {  // se non e stato invitato, quindi nel ciclo non e stato trovato
                            //il valore rimane su false, quindi
        console.error("Ops, non sei stato invitato..."); // lo salutiamo..
        
    }