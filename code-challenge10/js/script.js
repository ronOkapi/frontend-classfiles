getWeather();

async function getWeather() {
    const respons = await fetch("https://api.open-meteo.com/v1/forecast?latitude=60&longitude=25&current_weather=true&windspeed_unit=ms", {
        headers: {"Accept": "application/json"}
    });

    const weather = await respons.json();

    console.log(weather.current_weather.temperature);
    console.log(weather.current_weather.windspeed);

    document.getElementById("display").innerHTML = `<p>It's ${weather.current_weather.temperature}C and the wind speed is ${weather.current_weather.windspeed} m/s</p>`;
}
