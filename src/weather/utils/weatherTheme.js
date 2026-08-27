/* OpenWeatherMap 아이콘 코드(01~50) 기준 날씨별 배경 그라데이션 */
const GRADIENTS = {
  '01': ['#fff3d6', '#ffffff'], // 맑음
  '02': ['#eaf3fe', '#ffffff'], // 구름 조금
  '03': ['#e7ecf3', '#ffffff'], // 구름
  '04': ['#dce3ec', '#ffffff'], // 흐림
  '09': ['#d8e8fb', '#ffffff'], // 소나기
  '10': ['#cfe0fa', '#ffffff'], // 비
  '11': ['#dcd3f5', '#ffffff'], // 뇌우
  '13': ['#eaf6fe', '#ffffff'], // 눈
  '50': ['#e9e9ec', '#ffffff'], // 안개
}

const DEFAULT_GRADIENT = ['#eaf3fe', '#ffffff']

export function weatherGradient(icon) {
  const [from, to] = GRADIENTS[icon?.slice(0, 2)] ?? DEFAULT_GRADIENT
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`
}
