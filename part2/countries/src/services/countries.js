import axios from 'axios'

const countriesUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'
const weatherUrl = 'https://api.open-meteo.com/v1/forecast'
const geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search'

const getAll = () => axios.get(countriesUrl).then((response) => response.data)

const getWeather = async (capital, coordinates) => {
  let latitude = coordinates?.[0]
  let longitude = coordinates?.[1]

  if (latitude === undefined || longitude === undefined) {
    const geocoding = await axios.get(geocodingUrl, {
      params: { name: capital, count: 1, language: 'en', format: 'json' },
    })
    const location = geocoding.data.results?.[0]
    latitude = location?.latitude
    longitude = location?.longitude
  }

  if (latitude === undefined || longitude === undefined) {
    throw new Error('Weather coordinates are unavailable')
  }

  const response = await axios.get(weatherUrl, {
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,wind_speed_10m,weather_code',
      timezone: 'auto',
    },
  })

  return response.data
}

export default { getAll, getWeather }
