// fonction de validation de form ajouter plante;
export function formAjouter(nomplante,scientifique,categorie,exposition,quantite,prix,lien_image,watering){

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
        return false;
    }
}