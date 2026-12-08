import {messageChargement,messageError,message,dataMeteo,weatherIcon,temperature,status,precipitation,humidity,wind,nomVille,messageConseil}from "./DOM.js"
// Apporter le nom de ville
export async function getCoordonnees(ville){
    // vérifier Internet
    if(!navigator.onLine){
        messageError.classList.remove("hidden");
        message.textContent="Aucune connexion Internet";
        return;
    }
    messageError.classList.add("hidden")
    messageChargement.textContent="Chargement...";
    try{
        const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`);
        if(!response.ok) throw new Error (`Erreur ${response.status}`);
        const coordonnees=await response.json();
        if(!coordonnees.results || coordonnees.results.length===0){
           throw new Error('Ville introuvable')
        }
        const object=coordonnees.results[0];
        const latitude=object.latitude;
        const longitude=object.longitude;
        const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code`)
        if(!res.ok) throw new Error (`Erreur ${res.status}`);
        const data=await res.json();
        dataMeteo.classList.remove("hidden")
        const current=data.current;
        
            for(let [code,weatherState] of Object.entries(weatherStates)){
                if(current.weather_code == code){
                    weatherIcon.className=`fa-solid ${weatherState.icon} text-4xl`;
                    status.textContent=weatherState.name;
                }
            }
            nomVille.textContent=object.name;
            temperature.textContent=current.temperature_2m;
            precipitation.textContent=current.precipitation;
            humidity.textContent=current.relative_humidity_2m;
            wind.textContent=current.wind_speed_10m;
            getIrrigationAdvice(current.temperature_2m, current.precipitation)
            messageChargement.textContent="";
        const meteolocal={
            nom_ville:object.name,
            temperature:current.temperature_2m,
            precipitation:current.precipitation,
            humidity:current.relative_humidity_2m,
            wind:current.wind_speed_10m,
        }
        const stock_meteolocal = JSON.parse(localStorage.getItem('stock_meteolocal')) || [];
        stock_meteolocal.unshift(meteolocal)
        localStorage.setItem('stock_meteolocal',JSON.stringify(stock_meteolocal));
        return localStorage.getItem('stock_meteolocal'); 
    }catch(e){
        messageChargement.textContent="";
        dataMeteo.classList.add("hidden")
        messageError.classList.remove("hidden");
        message.textContent=e.message;
    }
}
const weatherStates = {
    0: { name: "Clear sky", icon: "fa-sun" },
    1: { name: "Mainly clear", icon: "fa-sun" },
    2: { name: "Partly cloudy", icon: "fa-cloud-sun" },
    3: { name: "Overcast", icon: "fa-cloud" },
    45: { name: "Fog", icon: "fa-smog" },
    48: { name: "Depositing rime fog", icon: "fa-smog" },
    51: { name: "Light drizzle", icon: "fa-cloud-rain" },
    53: { name: "Moderate drizzle", icon: "fa-cloud-rain" },
    55: { name: "Dense drizzle", icon: "fa-cloud-showers-heavy" },
    56: { name: "Light freezing drizzle", icon: "fa-cloud-rain" },
    57: { name: "Dense freezing drizzle", icon: "fa-cloud-showers-heavy" },
    61: { name: "Slight rain", icon: "fa-cloud-rain" },
    63: { name: "Moderate rain", icon: "fa-cloud-showers-heavy" },
    65: { name: "Heavy rain", icon: "fa-cloud-showers-heavy" },
    66: { name: "Light freezing rain", icon: "fa-cloud-rain" },
    67: { name: "Heavy freezing rain", icon: "fa-cloud-showers-heavy" },
    71: { name: "Slight snowfall", icon: "fa-snowflake" },
    73: { name: "Moderate snowfall", icon: "fa-snowflake" },
    75: { name: "Heavy snowfall", icon: "fa-snowflake" },
    77: { name: "Snow grains", icon: "fa-snowflake" },
    80: { name: "Slight rain showers", icon: "fa-cloud-rain" },
    81: { name: "Moderate rain showers", icon: "fa-cloud-showers-heavy" },
    82: { name: "Violent rain showers", icon: "fa-cloud-showers-heavy" },
    85: { name: "Slight snow showers", icon: "fa-snowflake" },
    86: { name: "Heavy snow showers", icon: "fa-snowflake" },
    95: { name: "Thunderstorm", icon: "fa-cloud-bolt" },
    96: { name: "Thunderstorm with slight hail", icon: "fa-cloud-bolt" },
    97: { name: "Heavy thunderstorm", icon: "fa-cloud-bolt" },
    99: { name: "Thunderstorm with heavy hail", icon: "fa-cloud-bolt" }
};
export function getIrrigationAdvice(temperature, precipitation) {
  if (precipitation > 0) {
    messageConseil.textContent= "Des précipitations sont enregistrées actuellement. Vérifiez l'humidité du sol avant d'arroser.";
  }

  if (temperature >= 30) {
    messageConseil.textContent= "Temps chaud : surveillez l'humidité du sol. Si nécessaire, privilégiez un arrosage tôt le matin ou en soirée.";
  }

  messageConseil.textContent= "Aucune précipitation enregistrée actuellement. Vérifiez l'humidité du sol avant d'arroser.";
}