'use strict';
// A donation is an optional gift outside CityVia: no payment integration, ads, purchases or exclusive features.
// Browser close/unload cannot reliably display a custom dialog; offer explicit "Before leaving" and one desktop exit-intent hint.
const donateKeys=['supportApp','exitApp','donTitle','donText','donThanks','donPayPal','donSkip','donClose','donLeave'];
const donateCopy={
 it:['Dona','Prima di uscire','Sostieni CityVia','CityVia rimane gratuita e open source. Se vuoi, puoi sostenere volontariamente il progetto con una donazione esterna tramite PayPal, senza acquistare funzioni o vantaggi.','Grazie per aver viaggiato con CityVia!','Dona con PayPal','No, grazie','Chiudi','Puoi chiudere l’app quando vuoi. Nessuna donazione è richiesta.'],
 en:['Donate','Before leaving','Support CityVia','CityVia remains free and open source. You may voluntarily support the project with a donation via PayPal, without purchasing features or benefits.','Thank you for travelling with CityVia!','Donate via PayPal','No, thanks','Close','You can close the app whenever you like. No donation is required.'],
 de:['Spenden','Vor dem Verlassen','CityVia unterstützen','CityVia bleibt kostenlos und quelloffen. Du kannst das Projekt freiwillig über PayPal unterstützen, ohne Funktionen oder Vorteile zu kaufen.','Danke, dass du mit CityVia unterwegs warst!','Mit PayPal spenden','Nein, danke','Schließen','Du kannst die App jederzeit schließen. Eine Spende ist nicht erforderlich.'],
 es:['Donar','Antes de salir','Apoya CityVia','CityVia sigue siendo gratuita y de código abierto. Puedes apoyar voluntariamente el proyecto con una donación a través de PayPal, sin comprar funciones ni ventajas.','Gracias por viajar con CityVia.','Donar con PayPal','No, gracias','Cerrar','Puedes cerrar la aplicación cuando quieras. No se requiere una donación.'],
 fr:['Faire un don','Avant de quitter','Soutenir CityVia','CityVia reste gratuite et open source. Vous pouvez soutenir volontairement le projet par un don via PayPal, sans acheter de fonctions ni d’avantages.','Merci de voyager avec CityVia !','Faire un don via PayPal','Non merci','Fermer','Vous pouvez fermer l’application à tout moment. Aucun don n’est exigé.']
};
for(const [l,copy] of Object.entries(donateCopy))donateKeys.forEach((k,i)=>TEXT[l][k]=copy[i]);
let donationShown=false;
function donationEligible(e,elapsed,shown,interacted,visible){return !shown&&interacted&&visible&&elapsed>=30000&&e.pointerType==='mouse'&&e.relatedTarget===null&&e.clientY<=0}
function setupDonations(){
 const dlg=document.getElementById('donationDialog');if(!dlg||typeof dlg.showModal!=='function')return;
 const started=Date.now();let interacted=false;
 const open=()=>{if(dlg.open)return;donationShown=true;dlg.showModal();document.getElementById('donSkip').focus();};
 for(const id of ['supportApp','supportFooter','exitApp'])document.getElementById(id)?.addEventListener('click',open);
 for(const id of ['donSkip','donClose'])document.getElementById(id)?.addEventListener('click',()=>dlg.close());
 document.addEventListener('pointerdown',()=>{interacted=true},{once:true,passive:true});
 document.addEventListener('pointerout',e=>{if(donationEligible(e,Date.now()-started,donationShown,interacted,document.visibilityState==='visible'))open()},{passive:true});
}
document.addEventListener('DOMContentLoaded',setupDonations);
