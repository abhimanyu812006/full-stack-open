// Modified from upstream to fix weather loading for typed searches and stale responses.
import { useEffect, useMemo, useState } from 'react'

import countryService from './services/countries'

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  80: 'Rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
}

const Country = ({ country, weather, weatherError }) => {
  const languages = Object.values(country.languages ?? {})
  const capital = country.capital?.[0] ?? 'Unknown'
  const current = weather?.current

  return (
    <section className="country">
      <h2>{country.name.common}</h2>
      <p>capital {capital}</p>
      <p>area {country.area.toLocaleString()} km²</p>

      <h3>languages</h3>
      <ul>
        {languages.map((language) => <li key={language}>{language}</li>)}
      </ul>

      <img className="flag" src={country.flags.svg ?? country.flags.png} alt={`Flag of ${country.name.common}`} />

      <h3>{country.capital?.[0] ? `Weather in ${capital}` : 'Capital weather'}</h3>
      {!country.capital?.[0] && <p>No capital is listed for this country.</p>}
      {weatherError && <p className="error">{weatherError}</p>}
      {country.capital?.[0] && !weather && !weatherError && <p>Loading weather...</p>}
      {current && (
        <div className="weather">
          <p>temperature {current.temperature_2m} °C</p>
          <p>wind {current.wind_speed_10m} km/h</p>
          <p>{weatherDescriptions[current.weather_code] ?? 'Current conditions'}</p>
        </div>
      )}
    </section>
  )
}

const CountryList = ({ countries, onShow }) => (
  <ul>
    {countries.map((country) => (
      <li key={country.cca3 ?? country.name.common}>
        {country.name.common}{' '}
        <button type="button" onClick={() => onShow(country)}>show</button>
      </li>
    ))}
  </ul>
)

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [weatherResult, setWeatherResult] = useState(null)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    countryService
      .getAll()
      .then(setCountries)
      .catch(() => setLoadError('Unable to load country data'))
  }, [])

  const normalizedQuery = query.trim().toLowerCase()
  const matches = useMemo(() => {
    if (!normalizedQuery) return []
    return countries.filter((country) => country.name.common.toLowerCase().includes(normalizedQuery))
  }, [countries, normalizedQuery])
  const selectedCountry = matches.length === 1
    ? matches[0]
    : matches.find((country) => country.name.common.toLowerCase() === normalizedQuery)

  useEffect(() => {
    const capital = selectedCountry?.capital?.[0]
    if (!capital) return

    let cancelled = false

    countryService
      .getWeather(capital, selectedCountry.capitalInfo?.latlng)
      .then((data) => {
        if (!cancelled) setWeatherResult({ country: selectedCountry, data })
      })
      .catch(() => {
        if (!cancelled) {
          setWeatherResult({ country: selectedCountry, error: 'Weather data is not available' })
        }
      })

    return () => { cancelled = true }
  }, [selectedCountry])

  const currentWeather = weatherResult?.country === selectedCountry ? weatherResult : null

  return (
    <main>
      <h1>Countries</h1>
      <label>
        Find countries <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>

      {loadError && <p className="error">{loadError}</p>}
      {!loadError && normalizedQuery && !selectedCountry && matches.length > 10 && (
        <p>Too many matches, specify another filter</p>
      )}
      {!loadError && !selectedCountry && matches.length > 1 && matches.length <= 10 && (
        <CountryList countries={matches} onShow={(country) => setQuery(country.name.common)} />
      )}
      {!loadError && normalizedQuery && matches.length === 0 && <p>No matching countries</p>}
      {selectedCountry && (
        <Country
          country={selectedCountry}
          weather={currentWeather?.data}
          weatherError={currentWeather?.error}
        />
      )}
    </main>
  )
}

export default App
