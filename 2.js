const apiKey = "818415fa3073058538e95afc63c255b2"; // <---- Put your API key here

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const errorMsg = document.getElementById("error-message");
const weatherCard = document.getElementById("weather-card");
const modeToggle = document.getElementById("mode-toggle"); // FIXED

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(error.message);
  }
}

function displayWeather(data) {
  errorMsg.textContent = "";
  weatherCard.classList.remove("hidden");

  document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent = `${data.main.temp.toFixed(1)}°C`;
  document.getElementById("condition").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("wind").textContent = data.wind.speed;
  document.getElementById("weather-icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById("date-time").textContent = new Date().toLocaleString();
}

function showError(message) {
  weatherCard.classList.add("hidden");
  errorMsg.textContent = message;
  errorMsg.style.color = "yellow";
}

// DARK MODE FIXED
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  modeToggle.textContent =
    document.body.classList.contains("dark-mode") ? "☀️" : "🌞";
});
