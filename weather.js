let cityinput = document.getElementById("cityinput");
let searchbtn = document.getElementById("searchbtn");
let errormsg = document.getElementById("errormsg")

let citydisplay = document.getElementById("cityname");
let temperature = document.getElementById("temperature");
let description = document.getElementById("description");

let feelslike = document.getElementById("feelslike");
let humidity = document.getElementById("humidity");
let windspeed = document.getElementById("windspeed");

let thembtn = document.getElementById("theambtn");
let refreshbtn = document.getElementById("refreshbtn")
let favorites = [];
let addfavoritebtn = document.getElementById("favoratbtn");
let favoratesList = document.getElementById("favorateslist");


const API_KEY = "f637903fdac67c55d917a9e7bdc8cc41"


thembtn.addEventListener("click", function () {

    let isDark = document.body.classList.toggle("dark-mode");

    if (isDark) {
        thembtn.textContent = "☀️ Light";
    } else {
        thembtn.textContent = "🌙 Dark";
    }

});
refreshbtn.addEventListener("click", function () {
    favorites = [];
    displayFavorites();
})
searchbtn.addEventListener("click", function () {
    let cityname = cityinput.value.trim();
    if (cityname === "") {
        errormsg.textContent = "please enter a city name..";
        return
    }
    errormsg.textContent = "";
    getweather(cityname);
})
function clearWeather() {
    citydisplay.textContent = "";
    temperature.textContent = "";
    description.textContent = "";
    feelslike.textContent = "";
    humidity.textContent = "";
    windspeed.textContent = "";
}
async function getweather(cityname) {
    clearWeather();
    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
            throw new Error("City Not Found");
        }
        let data = await response.json();

        citydisplay.textContent = data.name;
        temperature.textContent = data.main.temp;

        description.textContent = data.weather[0].description;

        feelslike.textContent = data.main.feels_like;

        humidity.textContent = data.main.humidity;

        windspeed.textContent = data.wind.speed;

    } catch (error) {
        console.log("Error", error.message)
        errormsg.textContent = error.message;
    }

}
addfavoritebtn.addEventListener("click", function () {

    let city = citydisplay.textContent;

    if (city === "" || city === "City Name") {
        alert("Please search a city first");
        return;
    }

    if (favorites.includes(city)) {
        alert("City already added");
        return;
    }

    favorites.push(city);

    displayFavorites();

});
function displayFavorites() {

    favoratesList.innerHTML = "";

    for (let i = 0; i < favorites.length; i++) {

        let p = document.createElement("p");

        p.textContent = favorites[i];

        favoratesList.appendChild(p);

    }

}
