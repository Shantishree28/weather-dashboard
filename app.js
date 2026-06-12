const API_KEY = "168f31180077d3939eb1e93d83b28f64";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const errorText = document.getElementById("error");
const loading = document.getElementById("loading");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");

// MAIN FUNCTION (ASYNC/AWAIT + ERROR HANDLING)
async function getWeather(city) {
  try {
    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    errorText.textContent = "";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    // PARSE JSON
    cityName.textContent = data.name;
    temp.textContent = data.main.temp;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    condition.textContent = data.weather[0].description;

    weatherCard.classList.remove("hidden");

  } catch (error) {
    errorText.textContent = error.message;
  } finally {
    loading.classList.add("hidden");
  }
}

// CLICK EVENT
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

// ENTER KEY SUPPORT
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather(cityInput.value.trim());
  }
});