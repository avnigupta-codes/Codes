async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "⚠️ Please enter a city name.";
    return;
  }

  const apiKey = "8a48c8c7a9cbf7e6284be89abe8a7417"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    console.log("Response status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API Data:", data);

    if (data.cod === "404") {
      resultDiv.innerHTML = "❌ City not found!";
    } else {
      resultDiv.innerHTML = `
        
        <h3>${data.name}, ${data.sys.country}</h3>
      

        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>☁ Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;
    }
  } catch (error) {
    console.error("Error:", error);
    resultDiv.innerHTML = "⚠️ Error fetching weather data.";
  }
}
