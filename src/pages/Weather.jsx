
import React, { useEffect, useState } from 'react';
import { PageIntro } from '../components/Shared';
import { dateISO } from '../utils';

const translations = {
  en: {
    kicker: 'WEATHER FOR FARM PLANNING',
    title: 'Local weather conditions',
    desc: 'Forecast data is retrieved directly from Open-Meteo. Always check official IMD warnings before critical farm operations.',
    live: 'LIVE API',
    placeholder: 'Enter village, town or district',
    loading: 'Loading…',
    getForecast: 'Get forecast →',
    locationFailed: 'Location search failed',
    notFound: 'Location not found. Try a nearby town or district name.',
    forecastFailed: 'Weather service did not return a forecast.',
    loadFailed: 'Unable to load weather. Check your internet connection.',
    india: 'India',
    humidity: 'Humidity',
    wind: 'Wind speed',
    feelsLike: 'Feels like current model output',
    updated: 'Updated',
    nextDays: 'NEXT SEVEN DAYS',
    outlook: 'Forecast outlook',
    rainChance: 'Rain chance',
    last30: 'LAST 30 DAYS · HISTORICAL',
    totalRain: 'Total recorded precipitation',
    avgTemp: 'Average daily temperature',
    farmNote: 'Farm planning note',
    advice: 'Use rainfall probability and temperature as planning signals, not as a substitute for field-level observations. Forecast models can change. For official weather warnings in India, visit',
    imd: 'India Meteorological Department (IMD)',
    source: 'Weather source: Open-Meteo · Forecast API · Data attribution: Open-Meteo',
    weather: {
      clear: 'Clear sky',
      cloudy: 'Cloudy intervals',
      fog: 'Fog',
      drizzle: 'Drizzle',
      rain: 'Rain',
      storm: 'Thunderstorm',
      variable: 'Variable conditions'
    },
    weekdays: 'en-IN'
  },

  kn: {
    kicker: 'ಕೃಷಿ ಯೋಜನೆಗಾಗಿ ಹವಾಮಾನ',
    title: 'ಸ್ಥಳೀಯ ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು',
    desc: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ನೇರವಾಗಿ Open-Meteo ನಿಂದ ಪಡೆಯಲಾಗುತ್ತದೆ. ಪ್ರಮುಖ ಕೃಷಿ ಚಟುವಟಿಕೆಗಳ ಮೊದಲು ಅಧಿಕೃತ IMD ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    live: 'ನೇರ API',
    placeholder: 'ಗ್ರಾಮ, ಪಟ್ಟಣ ಅಥವಾ ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
    getForecast: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ ಪಡೆಯಿರಿ →',
    locationFailed: 'ಸ್ಥಳವನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    notFound: 'ಸ್ಥಳ ಕಂಡುಬಂದಿಲ್ಲ. ಹತ್ತಿರದ ಪಟ್ಟಣ ಅಥವಾ ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
    forecastFailed: 'ಹವಾಮಾನ ಸೇವೆಯಿಂದ ಮುನ್ಸೂಚನೆ ಲಭ್ಯವಾಗಲಿಲ್ಲ.',
    loadFailed: 'ಹವಾಮಾನ ಮಾಹಿತಿ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ.',
    india: 'ಭಾರತ',
    humidity: 'ಆರ್ದ್ರತೆ',
    wind: 'ಗಾಳಿಯ ವೇಗ',
    feelsLike: 'ಪ್ರಸ್ತುತ ಮಾದರಿಯ ಅಂದಾಜು',
    updated: 'ನವೀಕರಿಸಿದ ಸಮಯ',
    nextDays: 'ಮುಂದಿನ ಏಳು ದಿನಗಳು',
    outlook: 'ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ',
    rainChance: 'ಮಳೆಯ ಸಾಧ್ಯತೆ',
    last30: 'ಕಳೆದ 30 ದಿನಗಳು · ಹಿಂದಿನ ದಾಖಲೆ',
    totalRain: 'ಒಟ್ಟು ದಾಖಲಾಗಿರುವ ಮಳೆ',
    avgTemp: 'ಸರಾಸರಿ ದೈನಂದಿನ ತಾಪಮಾನ',
    farmNote: 'ಕೃಷಿ ಯೋಜನೆ ಸಲಹೆ',
    advice: 'ಮಳೆಯ ಸಾಧ್ಯತೆ ಮತ್ತು ತಾಪಮಾನವನ್ನು ಯೋಜನೆಗಾಗಿ ಮಾತ್ರ ಬಳಸಿ. ಹೊಲದ ನೈಜ ಪರಿಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುವುದಕ್ಕೆ ಇವು ಪರ್ಯಾಯವಲ್ಲ. ಮುನ್ಸೂಚನೆಗಳು ಬದಲಾಗಬಹುದು. ಭಾರತದ ಅಧಿಕೃತ ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳಿಗಾಗಿ ಭೇಟಿ ನೀಡಿ:',
    imd: 'ಭಾರತೀಯ ಹವಾಮಾನ ಇಲಾಖೆ (IMD)',
    source: 'ಹವಾಮಾನ ಮೂಲ: Open-Meteo · ಮುನ್ಸೂಚನೆ API · ಡೇಟಾ ಮೂಲ: Open-Meteo',
    weather: {
      clear: 'ಆಕಾಶ ಶುಭ್ರವಾಗಿದೆ',
      cloudy: 'ಮೋಡ ಕವಿದ ವಾತಾವರಣ',
      fog: 'ಮಂಜು',
      drizzle: 'ತುಂತುರು ಮಳೆ',
      rain: 'ಮಳೆ',
      storm: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ',
      variable: 'ಬದಲಾಗುವ ಹವಾಮಾನ'
    },
    weekdays: 'kn-IN'
  },

  hi: {
    kicker: 'खेती की योजना के लिए मौसम',
    title: 'स्थानीय मौसम की स्थिति',
    desc: 'मौसम पूर्वानुमान सीधे Open-Meteo से प्राप्त किया जाता है। महत्वपूर्ण कृषि कार्यों से पहले IMD की आधिकारिक चेतावनियां अवश्य जांचें।',
    live: 'लाइव API',
    placeholder: 'गांव, कस्बे या जिले का नाम दर्ज करें',
    loading: 'लोड हो रहा है…',
    getForecast: 'पूर्वानुमान प्राप्त करें →',
    locationFailed: 'स्थान खोजने में समस्या हुई।',
    notFound: 'स्थान नहीं मिला। पास के कस्बे या जिले का नाम आजमाएं।',
    forecastFailed: 'मौसम सेवा पूर्वानुमान नहीं दे सकी।',
    loadFailed: 'मौसम जानकारी लोड नहीं हो सकी। अपना इंटरनेट कनेक्शन जांचें।',
    india: 'भारत',
    humidity: 'नमी',
    wind: 'हवा की गति',
    feelsLike: 'वर्तमान मॉडल का अनुमान',
    updated: 'अपडेट किया गया',
    nextDays: 'अगले सात दिन',
    outlook: 'मौसम पूर्वानुमान',
    rainChance: 'बारिश की संभावना',
    last30: 'पिछले 30 दिन · ऐतिहासिक रिकॉर्ड',
    totalRain: 'कुल दर्ज वर्षा',
    avgTemp: 'औसत दैनिक तापमान',
    farmNote: 'खेती की योजना के लिए सलाह',
    advice: 'बारिश की संभावना और तापमान को केवल योजना बनाने के संकेत के रूप में उपयोग करें। ये खेत की वास्तविक स्थिति देखने का विकल्प नहीं हैं। पूर्वानुमान बदल सकते हैं। भारत की आधिकारिक मौसम चेतावनियों के लिए देखें:',
    imd: 'भारत मौसम विज्ञान विभाग (IMD)',
    source: 'मौसम स्रोत: Open-Meteo · पूर्वानुमान API · डेटा श्रेय: Open-Meteo',
    weather: {
      clear: 'आसमान साफ',
      cloudy: 'आंशिक रूप से बादल',
      fog: 'कोहरा',
      drizzle: 'बूंदाबांदी',
      rain: 'बारिश',
      storm: 'आंधी और गरज',
      variable: 'बदलती मौसम स्थिति'
    },
    weekdays: 'hi-IN'
  }
};

function weatherKey(code) {
  if (code === 0) return 'clear';
  if ([1, 2, 3].includes(code)) return 'cloudy';
  if ([45, 48].includes(code)) return 'fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'drizzle';
  if ([61, 63, 65, 80, 81, 82].includes(code)) return 'rain';
  if ([95, 96, 99].includes(code)) return 'storm';
  return 'variable';
}

function weatherIcon(code) {
  if (code === 0) return '☀️';
  if ([1, 2, 3].includes(code)) return '⛅';
  if ([45, 48].includes(code)) return '🌫️';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 80, 81, 82].includes(code)) return '🌧️';
  if ([95, 96, 99].includes(code)) return '⛈️';
  return '🌤️';
}

function WeatherPage({ farmer, language = 'en' }) {
  const t = translations[language] || translations.en;

  const [location, setLocation] = useState(
    [farmer.village, farmer.district].filter(Boolean).join(', ') || 'Bengaluru'
  );
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const getWeatherText = (code) => t.weather[weatherKey(code)];

  const load = async (e) => {
    e?.preventDefault();

    setBusy(true);
    setError('');
    setData(null);

    try {
      const g = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&language=${language}&format=json`
      );

      if (!g.ok) throw new Error(t.locationFailed);

      const gj = await g.json();
      const place = gj.results?.[0];

      if (!place) throw new Error(t.notFound);

      const u = new URL('https://api.open-meteo.com/v1/forecast');

      u.search = new URLSearchParams({
        latitude: place.latitude,
        longitude: place.longitude,
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum',
        forecast_days: '7',
        timezone: 'auto'
      }).toString();

      const f = await fetch(u);

      if (!f.ok) throw new Error(t.forecastFailed);

      const fj = await f.json();

      let history = null;

      try {
        const end = new Date();
        end.setDate(end.getDate() - 1);

        const begin = new Date(end);
        begin.setDate(begin.getDate() - 29);

        const hu = new URL('https://archive-api.open-meteo.com/v1/archive');

        hu.search = new URLSearchParams({
          latitude: place.latitude,
          longitude: place.longitude,
          daily: 'temperature_2m_mean,precipitation_sum',
          start_date: dateISO(begin),
          end_date: dateISO(end),
          timezone: 'auto'
        }).toString();

        const hr = await fetch(hu);

        if (hr.ok) {
          const hj = await hr.json();

          const temps = hj.daily?.temperature_2m_mean?.filter(Number.isFinite) || [];
          const rain = hj.daily?.precipitation_sum?.filter(Number.isFinite) || [];

          history = {
            avgTemp: temps.length
              ? temps.reduce((a, b) => a + b, 0) / temps.length
              : null,
            totalRain: rain.length
              ? rain.reduce((a, b) => a + b, 0)
              : null,
            days: temps.length || rain.length
          };
        }
      } catch {
        // Historical data is optional.
      }

      setData({
        place,
        current: fj.current,
        daily: fj.daily,
        history
      });

    } catch (err) {
      setError(err.message || t.loadFailed);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <PageIntro
        kicker={t.kicker}
        title={t.title}
        desc={t.desc}
        action={
          <span className="status-pill live">
            <i /> {t.live}
          </span>
        }
      />

      <form className="search-bar panel-card" onSubmit={load}>
        <span>⌖</span>

        <input
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder={t.placeholder}
        />

        <button className="btn-primary" disabled={busy}>
          {busy ? t.loading : t.getForecast}
        </button>
      </form>

      {error && (
        <div className="notice-card warning">
          {error}
        </div>
      )}

      {data && (
        <>
          <div className="weather-hero">
            <div>
              <span className="weather-place">
                {data.place.name}, {data.place.admin1 || t.india}
              </span>

              <div className="weather-temp">
                {Math.round(data.current.temperature_2m)}°<small>C</small>
              </div>

              <b>{getWeatherText(data.current.weather_code)}</b>

              <p>
                {t.feelsLike} · {t.updated}{' '}
                {new Date(data.current.time).toLocaleString(t.weekdays)}
              </p>
            </div>

            <div className="weather-symbol">
              {weatherIcon(data.current.weather_code)}
            </div>

            <div className="weather-metrics">
              <div>
                <span>{t.humidity}</span>
                <b>{data.current.relative_humidity_2m}%</b>
              </div>

              <div>
                <span>{t.wind}</span>
                <b>{data.current.wind_speed_10m} km/h</b>
              </div>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.nextDays}</span>
              <h3>{t.outlook}</h3>
            </div>
          </div>

          <div className="forecast-grid">
            {data.daily.time.map((d, i) => (
              <div className="forecast-card" key={d}>
                <b>
                  {new Date(`${d}T12:00:00`).toLocaleDateString(
                    t.weekdays,
                    { weekday: 'short' }
                  )}
                </b>

                <span>
                  {weatherIcon(data.daily.weather_code[i])}
                </span>

                <small>
                  {getWeatherText(data.daily.weather_code[i])}
                </small>

                <strong>
                  {Math.round(data.daily.temperature_2m_max[i])}° /{' '}
                  {Math.round(data.daily.temperature_2m_min[i])}°
                </strong>

                <em>
                  {t.rainChance}{' '}
                  {data.daily.precipitation_probability_max?.[i] ?? '—'}%
                </em>
              </div>
            ))}
          </div>

          {data.history && (
            <div className="history-grid">
              <div className="panel-card history-card">
                <span className="eyebrow">{t.last30}</span>

                <strong>
                  {data.history.totalRain === null
                    ? '—'
                    : `${data.history.totalRain.toFixed(1)} mm`}
                </strong>

                <small>{t.totalRain}</small>
              </div>

              <div className="panel-card history-card">
                <span className="eyebrow">{t.last30}</span>

                <strong>
                  {data.history.avgTemp === null
                    ? '—'
                    : `${data.history.avgTemp.toFixed(1)}°C`}
                </strong>

                <small>{t.avgTemp}</small>
              </div>
            </div>
          )}

          <div className="panel-card weather-advice">
            <b>{t.farmNote}</b>

            <p>
              {t.advice}{' '}
              <a
                href="https://mausam.imd.gov.in/"
                target="_blank"
                rel="noreferrer"
              >
                {t.imd}
              </a>.
            </p>

            <small>{t.source}</small>
          </div>
        </>
      )}
    </>
  );
}

export default WeatherPage;
