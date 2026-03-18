const dataContainer = document.getElementById("display");
let fetchedData = null;

const search = document.getElementById("srchbtn");
const apikey = "KX9X73VSSV4S6L2DGD7U9JKLM";
async function Fetchingweather() {
  const Cityname = document.getElementById("input").value;
  dataContainer.innerHTML = "Loading...";
  try {
    const Request = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${Cityname}?unitGroup=metric&key=${apikey}`,
    );
    console.log(Request.status);
    if (Request.ok) {
      const Data = await Request.json();
      console.log(Data);
      const filtered = Processing(Data);
      fetchedData = filtered;
      Display(filtered);
      return fetchedData;
    } else {
      throw new Error(`City not found (${Request.status})`);
    }
  } catch (e) {
    dataContainer.innerHTML =
      "Sorry, data not found. Please enter a valid city name.";
    throw new Error(`Sorry data not found,${e}`);
  }
}
function Processing(Data) {
  const Filtereddata = {
    Temp: Math.round(Data.currentConditions.temp),
    condition: Data.currentConditions.conditions,
    Description: Data.description,
    cityname:Data.address,
  };
  return Filtereddata;
}
function Display(data) {
  if (!data) return;
  const isFahrenheit = document.getElementById("Fahrenheit").checked;
  const isCelsius = document.getElementById("celsius").checked;
  if (isFahrenheit) {
    Displayinfahrenheit(data);
  } else if (isCelsius) {
    dataContainer.innerHTML = `
                <div class="city-name">📍 ${data.cityname.charAt(0).toUpperCase() + data.cityname.slice(1)}</div>
                <div class="temp-main">${data.Temp}°C</div>
                <div class="weather-desc">☁️ ${data.condition}</div>
                <div class="extra-info">
                    <p style="font-size: 0.9rem; line-height: 1.6;">
                    <strong>Summary:</strong> <br> ${data.Description}
                    </p>
                </div>
        `;
  }
}
function Displayinfahrenheit(data) {
  dataContainer.innerHTML = `
     <div class="city-name">📍 ${data.cityname.charAt(0).toUpperCase() + data.cityname.slice(1)}</div>
                <div class="temp-main">${conversion(data.Temp)}°F</div>
                <div class="weather-desc">☁️ ${data.condition}</div>
                <div class="extra-info">
                    <p style="font-size: 0.9rem; line-height: 1.6;">
                    <strong>Summary:</strong> <br> ${data.Description}
                    </p>
                </div>
        `;
}
search.addEventListener("click", function (e) {
  e.preventDefault();
  Fetchingweather();
});
function conversion(temp) {
  temp = parseFloat(temp);

  const Fahrenheit = (temp * 9) / 5 + 32;
  return Fahrenheit;
}
document.getElementById("Fahrenheit").addEventListener("change", () => {
  if (fetchedData !== null) {
    Display(fetchedData);
  }
});

document.getElementById("celsius").addEventListener("change", () => {
  if (fetchedData !== null) {
    Display(fetchedData);
  }
});
