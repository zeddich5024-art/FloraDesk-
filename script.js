// Récupération de données plantes
import { dataplant } from "./fetchdata.js";
const plantes= await dataplant();
// afficher les plantes
function Afficher_Plante(){
    const Container=document.querySelector("#plantsContainer");
    plantes.forEach(plante=>{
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
    <span class="inline-block mt-5 bg-amber-100 text-amber-700 px-4 py-2 rounded-xl">${plante.exposition}</span>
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
})
}
function Tableau_bord(){
    //Nombre total de références (espèces en stock).
    const NombreTotal=document.querySelector("#Nombre-total")
    NombreTotal.textContent=plantes.filter(plante => plante.quantity > 0).length;
    //Quantité globale d'unités en stock.
    const QuantitéGlobale=document.querySelector("#Quantité-globale");
    QuantitéGlobale.textContent=plantes.reduce((somme,plante) => somme+plante.quantity,0)
    
    // Valeur financière totale de l'inventaire (en DH).
    const ValeurFinancière=document.querySelector("#Valeur-financière");
    ValeurFinancière.textContent=plantes.reduce((somme,plante) => somme+(plante.price * plante.quantity),0)

}
// idex de card plante
let Index=plantes.length + 1;

// Afficher le formulaire Ajouter plante
const form=document.querySelector("#form-ajouter");
const btnajouter=document.querySelector("#btn-ajouter")
btnajouter.addEventListener("click",()=>{
    form.showModal();
})
 
// button annuler formulaire Ajouter plante
const btnX=document.querySelector("#btnX");
btnX.addEventListener("click",()=>{
    form.close();
})

// function Ajouter les plantes
function AjouterPlante(){
    const nomplante=document.querySelector("#nom");
    const scientifique=document.querySelector("#scientifique");
    const categorie=document.querySelector("#categorie");
    const exposition=document.querySelector("#exposition");
    const quantite=document.querySelector("#quantite");
    const prix=document.querySelector("#prix");
    const lien_image=document.querySelector("#image");
    const watering=document.querySelector("#watering");
    
    const messagenom=document.querySelector("#messagenom");
    const messagescientifique=document.querySelector("#messagescientifique");
    const messagecategorie=document.querySelector("#messagecategorie");
    const messageexposition=document.querySelector("#messageexposition");
    const messagequantite=document.querySelector("#messagequantite");
    const messageprix=document.querySelector("#messageprix");
    const messagewatering=document.querySelector("#messagewatering");
    const messagelien_image=document.querySelector("#messagelien_image");

    let valid=true;
    const regex=/^[a-zA-Z]+$/;
    if(!regex.test(nomplante.value.trim())){
        messagenom.textContent= "Le nom est obligatoire et doit contenir uniqement des lettres";
        console.log("eee")
        valid=false;
    }
    else{
        messagenom.textContent="";
    }
    if(!regex.test(scientifique.value.trim())){
        messagescientifique.textContent= "Le scientifique est obligatoire et doit contenir uniqement des lettres";
        valid=false;
    }
    else{
        messagescientifique.textContent="";

    }
    if(categorie.value.trim() === ""){
        messagecategorie.textContent= "Veuillez choisir une catégorie";
        valid=false;
    }
    else{
        messagecategorie.textContent="";
    }
    if(exposition.value.trim() === ""){
        messageexposition.textContent= "Veuillez choisir une exposition";
        valid=false;
    }
    else{
        messageexposition.textContent="";
    }
    const regexquantite = /^[0-9][0-9]*$/;
    if(quantite.value.trim() === "" || !regexquantite.test(Number(quantite.value.trim()))){
        messagequantite.textContent= "La quantité doit être un nombre entier positif.";
        valid=false;
    }
    else{
        messagequantite.textContent="";
    }
    const regexprix = /^[1-9][0-9]*$/;
    if(prix.value.trim() === "" || !regexprix.test(Number(prix.value.trim()))){
        messageprix.textContent= "Le prix doit être un nombre entier supérieur à 0.";
        valid=false;
    }
    else{
        messageprix.textContent="";
    }
   
    if(watering.value.trim() === ""){
        messagewatering.textContent= "Veuillez choisir une watering";
        valid=false;
    }
    else{
        messagewatering.textContent="";
    }
    if(lien_image.value.trim() === ""){
        messagelien_image.textContent= "Le lien image est obligatoire";
        valid=false;
    }
    else{
        messagelien_image.textContent="";
    }
    if(!valid){
        console.log("gggg")
        return;
    }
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
    plantes.push(plante);
    form.close();
    Index++;
}

// form ajouter plante
const formjouter=document.querySelector("#formjouter");
formjouter.addEventListener("submit",(e)=>{
    e.preventDefault();
    AjouterPlante();
    formjouter.reset(); 
    
    Tableau_bord();
    Afficher_Plante();
})
Tableau_bord()
Afficher_Plante();