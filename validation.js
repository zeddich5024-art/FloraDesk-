// les elements dans dom
import {messagenom,messagescientifique,messagecategorie,messageexposition,messagequantite,messageprix,messagewatering,messagelien_image} from "./DOM.js";
// fonction de validation de form ajouter plante;
export function formAjouter(nomplante,scientifique,categorie,exposition,quantite,prix,lien_image,watering){
    let valid=true;
    const regex=/^[a-zA-ZÀ-ÿ]+( [a-zA-ZÀ-ÿ]+)*$/;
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
    const regexprix = /^\d+(\.\d+)?$/;
    const value = prix.value.trim().replace(",", ".");
    if(value === "" || !regexprix.test(value) || Number(value) <= 0){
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
        return false;
    }
    return true;
}