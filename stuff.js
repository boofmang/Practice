// Weather App JavaScript
document.getElementById('getWeatherBtn').addEventListener('click', async function() {
	const city = document.getElementById('cityInput').value.trim();
	const resultDiv = document.getElementById('weatherResult');
	if (!city) {
		resultDiv.textContent = 'Please enter a city name.';
		return;
	}
	resultDiv.textContent = 'Loading...';
	try {
		// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
		const apiKey = 'YOUR_API_KEY';
		const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
		const response = await fetch(url);
		if (!response.ok) throw new Error('City not found');
		const data = await response.json();
		resultDiv.innerHTML = `
			<h2>${data.name}, ${data.sys.country}</h2>
			<p><strong>Weather:</strong> ${data.weather[0].main} (${data.weather[0].description})</p>
			<p><strong>Temperature:</strong> ${data.main.temp} °C</p>
			<p><strong>Humidity:</strong> ${data.main.humidity}%</p>
			<p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
		`;
	} catch (err) {
		resultDiv.textContent = 'Could not get weather. Please check the city name.';
	}
});
