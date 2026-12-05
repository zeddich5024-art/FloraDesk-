// Récupération de données plantes
import { dataplant } from "./fetchdata.js";

import {getCoordonnees,getIrrigationAdvice} from "./météo.js";
// fonction de validation de form ajouter plante;
import { formAjouter } from "./validation.js";

import {nomplante, scientifique, categorie,exposition,quantite,prix,lien_image,watering,Container,NombreTotal,QuantitéGlobale,ValeurFinancière,form,btnX,btnajouter,formjouter,confirmSupprimer,btnAnnuler,confirmDelete,search,categories,trier,searchVille,btnsearch,messageError,message,nomVille,temperature,precipitation,humidity,wind,dataMeteo} from "./DOM.js";
const key_local="plantes";
async function getplants(){
    const data=localStorage.getItem("plantes");
    if(data) return JSON.parse(data);
    return await dataplant();
}
function setplantes(){
    localStorage.setItem(key_local,JSON.stringify(plantes))
}
const plantes=await getplants();

let editingId=null;
let planteASupprimer = null;
// afficher les plantes
function Afficher_Plante(array){
    Container.innerHTML="";
    array.forEach(plante=>{
    const card=document.createElement("article");
    card.className="bg-white rounded-3xl overflow-hidden border-2 border-green-200 shadow-sm hover:shadow-lg";
    card.innerHTML=`
    <!-- Image -->

    <div class="relative h-64">
    <img src="${plante.image}"  alt="${plante.name}" class="w-full h-full object-cover">
    <!-- Catégorie -->
    <span class="absolute top-4 left-4 bg-white px-4 py-2 rounded-xl font-semibold text-gray-700 shadow">${plante.category}</span>

    <!-- Stock -->
    ${plante.quantity <= 5 ?` <span class="absolute top-4 right-4 bg-rose-600 text-white px-4 py-2 rounded-xl font-semibold">Stock critique</span>`:""}
    </div>

    <!-- Informations -->
    <div class="px-6 py-4">
    <h2 class="text-2xl font-bold text-gray-900">${plante.name}</h2>
    <p class="text-gray-500 ">${plante.scientificName}</p>
    <div class="flex justify-between">
    <span class="inline-block mt-5 bg-amber-100 text-amber-700 px-4 py-2 rounded-xl"><i class="fa-solid fa-sun"></i>${plante.exposition}</span>
    <span class="inline-block mt-5 bg-blue-100 text-blue-700 px-4 py-2 rounded-xl"><i class="fa-solid fa-droplet"></i>${plante.watering}</span>
    </div>
    </div>
    <div class="border-t border-gray-100 p-6 flex justify-between items-center">
    <div>                
    <p class="text-2xl font-bold text-green-700">${plante.price} DH</p>
    <p class="text-rose-600 font-semibold">Reste : ${plante.quantity} unités</p>
    </div>
    <div class="flex gap-4">
    <button id="modifierPlante" class="text-gray-600 hover:text-green-700" aria-label="Modifier ${plante.name}"><i class="fa-solid fa-pen"></i></button>
    <button id="supprimerPlante" class="text-gray-600 hover:text-red-600" aria-label="Supprimer ${plante.name}"><i class="fa-solid fa-trash-can"></i></button>
    </div>
    </div>
    `;
    Container.appendChild(card);
    
    // button Modifier 
    const btnmodifier=card.querySelector('#modifierPlante')
    btnmodifier.addEventListener("click",()=>{
        editingId=plante.id;
        nomplante.value=plante.name;
        scientifique.value=plante.scientificName;
        categorie.value=plante.category;
        exposition.value=plante.exposition;
        quantite.value=plante.quantity;
        console.log(quantite.value)
        prix.value=plante.price;
        lien_image.value=plante.image;
        watering.value=plante.watering;
        form.showModal();
    })

    // button suppremer 
    const btnsuppremer=card.querySelector('#supprimerPlante');
    
    btnsuppremer.addEventListener("click",()=>{
        planteASupprimer = plante.id;
        confirmSupprimer.showModal();
    })
  
})

}
function Tableau_bord(array){
    //Nombre total de références (espèces en stock).
    NombreTotal.textContent=array.filter(plante => plante.quantity > 0).length;

    //Quantité globale d'unités en stock.
    QuantitéGlobale.textContent=array.reduce((somme,plante) => somme+plante.quantity,0)
    
    // Valeur financière totale de l'inventaire (en DH).
    ValeurFinancière.textContent=array.reduce((somme,plante) => somme+(plante.price * plante.quantity),0)

}
// idex de card plante
let Index=plantes.length + 1;

// Afficher le formulaire Ajouter plante
btnajouter.addEventListener("click",()=>{
    form.showModal();
})
 
// button annuler formulaire Ajouter plante

btnX.addEventListener("click",()=>{
    form.close();
})

// function Ajouter les plantes
function AjouterPlante(){

    if(!formAjouter(nomplante,scientifique,categorie,exposition,quantite,prix,lien_image,watering)){
        return;
    }
    if(editingId !== null){
        //form modifier
        const index=plantes.findIndex(plante=> plante.id === editingId)
        plantes[index]={
            id: "plt-" + Index,
            name: nomplante.value,
            scientificName: scientifique.value,
            category: categorie.value,
            exposition: exposition.value,
            watering: watering.value,
            quantity: Number(quantite.value),
            price: Number(prix.value),
            image: lien_image.value
        }
        console.log("eeee")
        editingId=null;
    }
    else{
    const plante={
      id: "plt-" + Index,
      name: nomplante.value,
      scientificName: scientifique.value,
      category: categorie.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(quantite.value),
      price: Number(prix.value),
      image: lien_image.value
    }  
    console.log("dddd")
    plantes.push(plante); 
   
    Index++;
    } 
    setplantes();
    formjouter.reset(); 
    Tableau_bord(plantes)
    Afficher_Plante(plantes);
    form.close();   
   
}

// form ajouter plante
formjouter.addEventListener("submit",(e)=>{
    e.preventDefault();
    AjouterPlante();
    Tableau_bord();
    Afficher_Plante();
})
// function confirmer la function suppremer
function confirmer(){
    // Annuler
    btnAnnuler.addEventListener("click", () => {
        confirmSupprimer.close();
        planteASupprimer = null;
    });
    // Confirmer
    confirmDelete.addEventListener("click", () => {
        const index = plantes.findIndex(p => p.id === planteASupprimer);
        if (index !== -1) {plantes.splice(index, 1);}
        setplantes();
        Afficher_Plante(plantes);
        Tableau_bord(plantes);
        confirmSupprimer.close();
        planteASupprimer = null;
});
}

// function de search et filter et trier
function search_filter_trier(){
    const text=search.value.trim().toLowerCase();
    console.log(text)
    const resultat = plantes.filter(plante =>{
        
        const correspondcatig= categories.value ==="Toutes" || plante.category === categories.value;
        const correspondRecherche=plante.name.toLowerCase().includes(text) ;
        return correspondcatig && correspondRecherche;
    })
    
    if(trier.value ==="nom-asc"){
        resultat.sort((a, b) => a.name.localeCompare(b.name)) 
    }
    if(trier.value ==="nom-desc"){
        resultat.sort((a, b) => b.name.localeCompare(a.name)) 
    }
    if(trier.value ==="prix-asc"){
        resultat.sort((a, b) => a.price-b.price) 
    }
    if(trier.value ==="prix-desc"){
        resultat.sort((a, b) => b.price-a.price) 
    }
    if(trier.value ==="stock-asc"){
        resultat.sort((a, b) => a.quantity-b.quantity) 
    }
    if(trier.value ==="stock-desc"){
        resultat.sort((a, b) => b.quantity-a.quantity) 
    }
    Tableau_bord(resultat)
    Afficher_Plante(resultat)
}
categories.addEventListener('change',search_filter_trier)

search.addEventListener("input",search_filter_trier)

trier.addEventListener("change",search_filter_trier)

// function de Apporter le nom de ville
function NomVille(){
    btnsearch.addEventListener('click',()=>{
        const ville= searchVille.value.trim().toLowerCase();
        // Vérifier le champ
        if(ville === ""){
            dataMeteo.classList.add("hidden");
            messageError.classList.remove("hidden")
            message.textContent="Veuillez saisir une ville.";
            return;
        }
        messageError.classList.add("hidden")
         getCoordonnees(ville);
      
    })
   
}
function AfficherDerniereVille() {

    const derniereVille = JSON.parse(
        localStorage.getItem("stock_meteolocal")
    );

    if (!derniereVille) return;

    nomVille.textContent = derniereVille[0].nom_ville;
    temperature.textContent = derniereVille[0].temperature;
    precipitation.textContent = derniereVille[0].precipitation;
    humidity.textContent = derniereVille[0].humidity;
    wind.textContent = derniereVille[0].wind;
    getIrrigationAdvice(derniereVille[0].temperature, derniereVille[0].precipitation)
    dataMeteo.classList.remove("hidden");
}
AfficherDerniereVille()
//const datalocalmeteo= await getCoordonnees(ville);
NomVille();
confirmer();
Tableau_bord(plantes)
Afficher_Plante(plantes);

