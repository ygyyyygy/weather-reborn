const api = {
  key: "08fc39fa7166a354dbcd0fc470a0ce1b",
  base: "https://api.openweathermap.org/data/2.5/"
}

const latInput = document.querySelector('.search-box-lat');
const lonInput = document.querySelector('.search-box-lon');
latInput.addEventListener('keypress', setQuery);
lonInput.addEventListener('keypress', setQuery);

function setQuery(evt) {
  if (evt.keyCode == 13) {
    const lat = latInput.value.trim();
    const lon = lonInput.value.trim();
    if (lat && lon) {
      getResultsByCoords(lat, lon);
      latInput.value = '';
      lonInput.value = '';
    }
  }
}

function getResultsByCoords(lat, lon) {
  fetch(`${api.base}weather?lat=${lat}&lon=${lon}&units=metric&lang=ru&APPID=${api.key}`)
    .then(weather => weather.json())
    .then(displayResults)
}

function displayResults(weather) {
  document.querySelector('.location .city').textContent = `${weather.name}${weather.sys.country ? ', ' + weather.sys.country : ''}`;
  document.querySelector('.location .date').textContent = dateBuilder(new Date());
  document.querySelector('.current .temp').innerHTML = `${Math.round(weather.main.temp)}<span>°C</span>`;
  document.querySelector('.current .weather').textContent = weather.weather[0].description;
  document.querySelector('.hi-low').textContent = `Мин: ${Math.floor(weather.main.temp_min)}°C / Макс: ${Math.ceil(weather.main.temp_max)}°C`;
  document.querySelector('.wind').textContent = `Ветер ${weather.wind.speed} м/с`;
}

function dateBuilder(d) {
  const months = ["Января","Февраля","Марта","Апреля","Мая","Июня","Июля","Августа","Сентября","Октября","Ноября","Декабря"];
  const days = ["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

window.addEventListener('load', () => getResultsByCoords('56.86', '60.61'));