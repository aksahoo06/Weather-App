// Search section
const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');
const locationBtn = document.querySelector('.location-btn');

// Current weather info
const cityNameEl = document.querySelector('.city-name');
const dateEl = document.querySelector('.date');
const tempEl = document.querySelector('.temp');
const conditionEl = document.querySelector('.condition');

// Weather details (specific)
const humidityEl = document.querySelector('.detail.humidity .value');
const windEl = document.querySelector('.detail.wind .value');
const feelsLikeEl = document.querySelector('.detail.feels .value');

// Forecast section
const tempF = document.querySelectorAll('.day-temp');
const dayn= document.querySelectorAll('.day-name');
const dayi= document.querySelectorAll('.day-icon');

// Unit toggle buttons
const unitBtns = document.querySelectorAll('.unit-btn');

// Footer message
const messageEl = document.querySelector('.message');
let inp="";
let forar = [];

let currentUnit="imperial";
function updateUnitUI() {
    unitBtns.forEach(btn => {
        btn.classList.remove("active");

        const unit = btn.textContent === "°C" ? "metric" : "imperial";

        if (unit === currentUnit) {
            btn.classList.add("active");
        }
    });
}
unitBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const newUnit = btn.textContent === "°C" ? "metric" : "imperial";

    if (currentUnit === newUnit) return;
    if (!inp && !data.name) {
        messageEl.textContent = "Search a city first";
        return;
    }
    currentUnit = newUnit;
    
    updateUnitUI();
    getData();
  });
});


searchBtn.addEventListener("click",function(){
        inp=cityInput.value;
        getData();
});

locationBtn.addEventListener("click",handleLocationClick);

function handleLocationClick() {
    if (!navigator.geolocation) {
        messageEl.textContent = "Geolocation is not supported by your browser";
        return;
    }

    messageEl.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;

            getDataB(latitude, longitude);
        },
        ()=>{
            messageEl.textContent = "Unable to retrieve your location";
        });
}

let apikey="fac06d384e36bb4b56114eb27a421e38";
let BASE_URL="https://api.openweathermap.org/data/2.5/weather";
let BASE_URLF="https://api.openweathermap.org/data/2.5/forecast";
let data={};
let forecast={};
async function getData() {
    const url = `${BASE_URL}?q=${inp}&units=${currentUnit}&appid=${apikey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        data = await response.json();
        await getDataF();
        updateDat();

    } catch (error) {
        messageEl.textContent = error.message;
        alert("city not found");
    }
}

async function getDataB(lat,lon) {
    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${apikey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        data = await response.json();
        await getDataF();
        updateDat();

    } catch (error) {
        messageEl.textContent = error.message;
        alert("city not found");
    }
}



async function getDataF() {
    const url = `${BASE_URLF}?q=${inp}&units=${currentUnit}&appid=${apikey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        forecast = await response.json();

    } catch (error) {
        messageEl.textContent = error.message;
        alert("city not found");
    }
}


function updateDat() {
    cityNameEl.innerText = data.name;
    conditionEl.innerText = data.weather[0].main;
    humidityEl.innerText = `${data.main.humidity}%`;

    if (currentUnit === "metric") {
        tempEl.innerText = `${data.main.temp}°C`;
        feelsLikeEl.innerText = `${data.main.feels_like}°C`;
        windEl.innerText = `${data.wind.speed} m/s`;
    } else {
        tempEl.innerText = `${data.main.temp}°F`;
        feelsLikeEl.innerText = `${data.main.feels_like}°F`;
        windEl.innerText = `${data.wind.speed} mph`;
    }

    messageEl.innerText = "Weather Details Updated";

    
    const firstDay = forecast.list[0].dt_txt.slice(0, 10);
    forar=[];
    for (const dat of forecast.list) {
        const date = dat.dt_txt.slice(0, 10);
        const time = dat.dt_txt.slice(11);
        if (time === "12:00:00" && date !== firstDay) {
            forar.push(dat);
        }

        if (forar.length === 5) break;
    }
    for(let i=0;i<5;i=i+1){
        if(currentUnit==="metric"){
            tempF[i].innerText=`${forar[i].main.temp}°C`;
            dayn[i].innerText=`${forar[i].dt_txt.slice(5,10)}`;

        }
        else{
            tempF[i].innerText=`${forar[i].main.temp}°F`;
            dayn[i].innerText=`${forar[i].dt_txt.slice(5,10)}`;
        }
    }
    for (let i = 0; i < dayi.length; i++) {
        const type = forar[i].weather[0].main;

        if (type === "Clear") {
            dayi[i].innerText = "☀️";
        } 
        else if (type === "Clouds") {
            dayi[i].innerText = "☁️";
        } 
        else if (type === "Rain") {
            dayi[i].innerText = "🌧️";
        } 
        else if (type === "Drizzle") {
            dayi[i].innerText = "🌦️";
        } 
        else if (type === "Thunderstorm") {
            dayi[i].innerText = "⛈️";
        } 
        else if (type === "Snow") {
            dayi[i].innerText = "❄️";
        } 
        else if (type === "Mist" || type === "Fog" || type === "Haze") {
            dayi[i].innerText = "🌫️";
        } 
        else {
            dayi[i].innerText = "🌈";
        }
    }


}
