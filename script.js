// Récupération de données plantes
import { dataplant } from "./fetchdata.js";
// fonction de validation de form ajouter plante;
import { formAjouter } from "./validation.js";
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
    if(!formAjouter(nomplante,scientifique,categorie,exposition,quantite,prix,lien_image,watering)){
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