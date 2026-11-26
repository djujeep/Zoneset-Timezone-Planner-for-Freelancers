import {
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudMoonIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudSunIcon,
  MoonIcon,
  SunIcon,
} from '@phosphor-icons/react'

export function describeWeather(code, isDay) {
  if (code === 0) return { label: isDay ? 'Clear' : 'Clear night', Icon: isDay ? SunIcon : MoonIcon }
  if (code === 1) return { label: 'Mostly clear', Icon: isDay ? CloudSunIcon : CloudMoonIcon }
  if (code === 2) return { label: 'Partly cloudy', Icon: isDay ? CloudSunIcon : CloudMoonIcon }
  if (code === 3) return { label: 'Cloudy', Icon: CloudIcon }
  if (code === 45 || code === 48) return { label: 'Foggy', Icon: CloudFogIcon }
  if (code >= 51 && code <= 57) return { label: 'Drizzle', Icon: CloudRainIcon }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: 'Rain', Icon: CloudRainIcon }
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snow', Icon: CloudSnowIcon }
  }
  if (code >= 95) return { label: 'Thunderstorm', Icon: CloudLightningIcon }
  return { label: 'Weather unknown', Icon: CloudIcon }
}