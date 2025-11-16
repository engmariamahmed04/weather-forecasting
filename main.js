let input = document.getElementById("inputfield");

input.addEventListener("keydown", async function (e) {
  if (e.key === "Enter") {
    let field = input.value.trim();
    try {
      await getWeather(field);
      input.value = "";
    } catch (err) {
      console.log("Error fetching city:", err);
    }
  }
});


async function getWeather(city = "Alexandria") {
  let data = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=256996fc97104a3385e95434251509&q=${city}&days=3&aqi=yes&alerts=yes`
  );
  let response = await data.json();

  if (response.error) {
    document.getElementById("rowBody").innerHTML =
      `<div class="alert alert-danger">City not found!</div>`;
    return;
  }


  let today = response.forecast.forecastday[0];
  let tomorrow = response.forecast.forecastday[1];
  let dayAfter = response.forecast.forecastday[2];

  display([today, tomorrow, dayAfter], response.location.name);
}

function display(days, cityName) {
  let box = "";
  let labels = ["Today", "Tomorrow", "Day After"];

  days.forEach((day, index) => {
    let date = new Date(day.date);
    let dayName = date.toLocaleDateString("en-US", { weekday: "long" });

    box += `
      <div class="col-md-4 mb-4">
        <div class="p-4 card-style rounded-3 w-100 h-100 d1">
          <div class="d-flex justify-content-between">
            <p>${labels[index]} (${dayName})</p>
            <p>${day.date}</p>
          </div>
          <h5>${cityName}</h5>
          <h1>${day.day.avgtemp_c}°C</h1>
          <img src="https:${day.day.condition.icon}" alt="" class="my-3" />
          <p class="text-white">${day.day.condition.text}</p>
          <div class="d-flex justify-content-between text-white-50">
            <span><i class="fa-solid fa-umbrella"></i> ${day.day.daily_chance_of_rain}%</span>
            <span><i class="fa-solid fa-wind"></i> ${day.day.maxwind_kph} km/h</span>
            <span><i class="fa-solid fa-compass"></i> ${day.hour[12].wind_dir}</span>
            <span><i class="fa-regular fa-compass"></i> ${day.hour[12].wind_degree}</span>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("rowBody").innerHTML = box;
}

getWeather("Alexandria");
