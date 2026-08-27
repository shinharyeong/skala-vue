import axios from 'axios'

export const OWM_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

/* OpenWeatherMap: 위치(위도/경도) 검색, 현재 날씨, 5일 예보 등에 공통 사용 */
export const owmClient = axios.create({
  baseURL: 'https://api.openweathermap.org',
  timeout: 8000,
})

owmClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    appid: OWM_API_KEY,
  }
  return config
})

owmClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!OWM_API_KEY) {
      error.message = 'OpenWeatherMap API 키가 설정되지 않았습니다. .env 파일에 VITE_OPENWEATHER_API_KEY를 입력해 주세요.'
    } else if (error.response?.status === 401) {
      error.message = 'OpenWeatherMap API 키가 올바르지 않거나 아직 활성화되지 않았습니다. (발급 후 활성화까지 최대 2시간 소요될 수 있습니다)'
    } else if (error.response?.status === 404) {
      error.message = '요청한 지역 정보를 찾을 수 없습니다.'
    }
    return Promise.reject(error)
  },
)

/* Open-Meteo 대기질 API: API Key 없이 사용 가능한 외부 API (요구사항 3) */
export const airQualityClient = axios.create({
  baseURL: 'https://air-quality-api.open-meteo.com/v1',
  timeout: 8000,
})
