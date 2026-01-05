document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    let ele = document.getElementById("city").value;
    let api = "5a2101621fa43f3106d384f24940c088";

    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${ele}&appid=${api}&units=metric`)
        .then((result) => {
            console.log(result);
            let data = result.data.main;

            document.getElementById("result").innerHTML = `
                <h1>${data.temp}<sup>°C</sup></h1>
                <h2>${result.data.name}</h2>
                <h3>${result.data.weather[0].description}</h3>

                <div class="details">
                    <p>🤒 Feels Like: <b>${data.feels_like} °C</b></p>
                    <p>💧 Humidity: <b>${data.humidity}%</b></p>
                    <p>🌬 Pressure: <b>${data.pressure} hPa</b></p>
                    <p>🔺 Max Temp: <b>${data.temp_max} °C</b></p>
                    <p>🔻 Min Temp: <b>${data.temp_min} °C</b></p>
                    ${data.sea_level ? `<p>🌊 Sea Level: <b>${data.sea_level} hPa</b></p>` : ""}
                    ${data.grnd_level ? `<p>⛰ Ground Level: <b>${data.grnd_level} hPa</b></p>` : ""}
                </div>
            `;
        })
        .catch(() => {
            alert("❌ Enter a valid city name");
            console.log(result);
        });
});