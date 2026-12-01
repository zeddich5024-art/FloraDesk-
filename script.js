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
    ${plante.quantity <= 5 ?` <span class="absolute top-4 right-4 bg-rose-600 text-white px-4 py-2 rounded-xl font-semibold">&#11044 Stock critique</span>`:""}
    </div>

    <!-- Informations -->
    <div class="p-6">
    <h2 class="text-2xl font-bold text-gray-900">${plante.name}</h2>
    <p class="text-gray-500 ">${plante.scientificName}</p>
    <span class="inline-block mt-5 bg-white text-amber-700 px-4 py-2 rounded-xl">${plante.exposition}</span>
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
//Nombre total de références (espèces en stock).
const NombreTotal=document.querySelector("#Nombre-total")
NombreTotal.textContent=plantes.length;
//Quantité globale d'unités en stock.
const QuantitéGlobale=document.querySelector("#Quantité-globale");
QuantitéGlobale.textContent=plantes.reduce((somme,plante) => somme+plante.quantity,0)
// Valeur financière totale de l'inventaire (en DH).
const ValeurFinancière=document.querySelector("#Valeur-financière");
ValeurFinancière.textContent=plantes.reduce((somme,plante) => somme+(plante.price * plante.quantity),0)
Afficher_Plante();