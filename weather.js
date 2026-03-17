import axios from "axios";

const API_KEY = "d4187ce6169f5df5d76da344267a36a7";

function getWeatherData(city, weatherdata, errors) {

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
        .then((res) => res.json())
        .then((weatherData) => weatherdata(weatherData))
        .catch((error) => errors(error));

}


function weatherdata(data) {
    console.log("Description de la méteo à Sousse:", data.weather[0].description);
    console.log("Température :", data.main.temp + " °C");
    console.log("Humidité :", data.main.humidity + " %");
}
function errors(error) {
    console.log(" voici l'erreur dû au fetch")
    console.log(error);
}

//getWeatherData('Sousse', weatherdata, errors);




async function getWeatherDatawithAxios(city) {
    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`
        );

        const data = response.data;

        console.log("Description de la météo à Sousse :", data.weather[0].description);
        console.log("Température :", data.main.temp + " °C");
        console.log("Humidité :", data.main.humidity + " %");

    } catch (error) {
        console.log("Erreur a eu lieu :", error.message);
    }
}

getWeatherDatawithAxios('Sousse');
