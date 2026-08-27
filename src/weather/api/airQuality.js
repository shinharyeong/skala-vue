import { airQualityClient } from './http'

/**
 * Open-Meteo 대기질 API (API Key 불필요)
 * 요구사항: 기타 외부 API를 추가하여 기능 확장
 * https://open-meteo.com/en/docs/air-quality-api
 */
export async function getAirQuality(lat, lon) {
  const { data } = await airQualityClient.get('/air-quality', {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'european_aqi,pm2_5,pm10',
    },
  })

  const current = data.current
  return {
    europeanAqi: current.european_aqi,
    pm2_5: current.pm2_5,
    pm10: current.pm10,
    level: aqiLevel(current.european_aqi),
  }
}

function aqiLevel(aqi) {
  if (aqi == null) return '-'
  if (aqi <= 20) return '좋음'
  if (aqi <= 40) return '보통'
  if (aqi <= 60) return '나쁨'
  if (aqi <= 80) return '매우 나쁨'
  return '위험'
}
