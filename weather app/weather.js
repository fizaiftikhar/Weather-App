const API_KEY = "9212fe3ab87a4c9abaf45210241802";


async function getWeather(){


let city = document.getElementById("city").value;


if(city === ""){

alert("Please enter city name");
return;

}


let url =
`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`;



try{


let response = await fetch(url);


let data = await response.json();



document
.getElementById("weatherBox")
.classList.remove("hidden");



document
.getElementById("cityName")
.innerHTML =
`${data.location.name}, ${data.location.country}`;



document
.getElementById("temperature")
.innerHTML =
`${data.current.temp_c}°C`;



document
.getElementById("condition")
.innerHTML =
`☁ ${data.current.condition.text}`;



document
.getElementById("humidity")
.innerHTML =
`Humidity<br>${data.current.humidity}%`;



document
.getElementById("wind")
.innerHTML =
`Wind<br>${data.current.wind_kph} km/h`;



}

catch(error){

alert("City not found");

}


}