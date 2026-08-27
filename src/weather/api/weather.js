import { owmClient } from './http'
import { normalizeWeatherStatus } from '@/weather/utils/weatherStatus'

/**
 * 도시 이름 -> 위도/경도 변환 (OpenWeatherMap Geocoding API)
 * https://openweathermap.org/api/geocoding-api
 */
export async function geocodeCity(cityName) {
  const { data } = await owmClient.get('/geo/1.0/direct', {
    params: { q: cityName, limit: 1 },
  })

  if (!data.length) {
    throw new Error(`'${cityName}'에 해당하는 도시를 찾을 수 없습니다.`)
  }

  const [place] = data
  return {
    name: place.local_names?.kr ?? place.name,
    country: place.country,
    lat: place.lat,
    lon: place.lon,
  }
}

/**
 * 위도/경도 기준 현재 날씨 조회 (Current Weather Data API)
 * https://openweathermap.org/current
 */
export async function getCurrentWeather(lat, lon) {
  const { data } = await owmClient.get('/data/2.5/weather', {
    params: { lat, lon, units: 'metric', lang: 'kr' },
  })

  return {
    name: data.name,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    status: normalizeWeatherStatus(data.weather[0]?.id),
    icon: data.weather[0]?.icon,
    windSpeed: data.wind.speed,
    windDeg: data.wind.deg,
    observedAt: new Date(data.dt * 1000),
  }
}

/**
 * 위도/경도 기준 5일치(3시간 간격) 예보 조회 (5 Day / 3 Hour Forecast API)
 * 요구사항: OpenWeatherMap에서 제공되는 API를 추가하여 기능 확장
 * https://openweathermap.org/forecast5
 */
export async function getForecast(lat, lon) {
  const { data } = await owmClient.get('/data/2.5/forecast', {
    params: { lat, lon, units: 'metric', lang: 'kr' },
  })

  return data.list.slice(0, 8).map((entry) => ({
    dt: new Date(entry.dt * 1000),
    temp: Math.round(entry.main.temp),
    status: normalizeWeatherStatus(entry.weather[0]?.id),
    icon: entry.weather[0]?.icon,
  }))
}

export function iconUrl(icon) {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}
