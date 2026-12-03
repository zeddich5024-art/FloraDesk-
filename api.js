// Apporter le nom de ville
export async function getCoordonnees(ville){
    try{
        const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&format=json`);
        if(!response.ok) throw new Error (`Erreur ${response.status}`);
        const coordonnees=await response.json();
        const object=coordonnees.results[0];
        console.log(object)
        const latitude=object.latitude;
        const longitude=object.longitude;
        const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code`)
        if(!res.ok) throw new Error (`Erreur ${res.status}`);
        const data=await res.json();
        console.log(data.current)
    }catch(e){
      
        console.log(e);
    }
}