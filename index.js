const apiKey = "b7cd9d00997542b2a6b143905253004";

const searchBtn = document.querySelector(".search-btn"); 
const searchInput = document.querySelector(".search-input");
const cityName = document.querySelector(".city");
const temp = document.querySelector(".temp");
const desc = document.querySelector(".desc");
const cloudy = document.querySelector(".cloudy");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const forecastContainer = document.querySelector(".forecast-container");

function getWeatherData(city = "Assiut") {

  fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      console.log(data);
      cityName.textContent = data.location.name;
      temp.textContent = `${data.current.temp_c}°`;
      desc.textContent = data.current.condition.text;
      cloudy.textContent = `${data.current.cloud}%`;
      humidity.textContent = `${data.current.humidity}%`;
      wind.textContent = `${data.current.wind_kph} kph`;
    
      forecastContainer.innerHTML = "";

      for (let i = 0; i < data.forecast.forecastday.length; i++) {
        const dayData = data.forecast.forecastday[i];
        const date = new Date(dayData.date);
        const options = { weekday: 'long' };
        const dayName = date.toLocaleDateString("en-US", options);

 const dayHTML = `
   <div class="col-md-4  text-white mb-3">
     <div class="bg-dark p-3 rounded text-center">
       <div class="day">${dayName}</div>
       <img src="https:${dayData.day.condition.icon}" 
       alt="${dayData.day.condition.text}" class="my-2">
       <div class="degree">
         <div>${dayData.day.maxtemp_c}<sup>°</sup>C / ${dayData.day.mintemp_c}
         <sup>°</sup>C</div>
       </div>
       <div class="condition">${dayData.day.condition.text}</div>
     </div>
   </div>
 `;
 forecastContainer.innerHTML += dayHTML;
      }
    })
    .catch(error => {
      alert("City not found or API error.");
      console.error(error);
    });
}
searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) {
    getWeatherData(city);
  }
});
window.onload = () => {
  getWeatherData();
};