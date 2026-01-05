async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "9d246f1ea86bd77cde0c4e000997882a"; 

  const result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = "<p>Please enter city name</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},PK&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (response.status !== 200) {
      result.innerHTML = "<p>City not found or API error</p>";
      return;
    }

    result.innerHTML = `
      <h3>${data.name}</h3>
      <p>🌡 Temperature: ${data.main.temp} °C</p>
      <p>🌥 Weather: ${data.weather[0].description}</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (error) {
    result.innerHTML = "<p>Network error</p>";
  }
}
