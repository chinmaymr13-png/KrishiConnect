
import React, { useState } from 'react';
import { LANGUAGES } from '../i18n';

const copy = {
  en: {
    tag: 'VOICE-FIRST FARMING SUPPORT',
    title: 'Your farm deserves a smarter companion.',
    desc: 'Soil understanding, crop care and better farming decisions — in a language you are comfortable with.',
    login: 'Login',
    register: 'Farmer registration',
    welcome: 'Welcome back',
    create: 'Create your farmer account',
    name: 'Full name',
    mobile: 'Mobile number',
    district: 'District',
    village: 'Village / Taluk',
    language: 'Choose your language',
    submit: 'Continue to KrishiConnect',
    switchLogin: 'Already registered?',
    switchRegister: 'New to KrishiConnect?',
    note: 'Frontend demo only. No OTP or secure account service is connected yet.',
    subtitleRegister: 'Enter a few details to set up your farmer profile.',
    subtitleLogin: 'Continue with your registered mobile number.',
    noProfile: 'No farmer profile is registered on this browser. Please register first.',
    mobileMismatch: 'This mobile number does not match the saved demo profile.',
    benefit1: 'Talk to your farming assistant',
    benefit2: 'Understand soil and crop choices',
    benefit3: 'Keep your crop journey organised',
    err: 'Please enter your name and a valid 10-digit mobile number.',
    errMobile: 'Please enter your registered mobile number.',
    mobilePlaceholder: '10-digit mobile number',
    brandTag: 'CONNECTING FARMERS · EMPOWERING AGRICULTURE',
    access: 'KRISHICONNECT / FARMER ACCESS',
    footer: 'A farming companion you can simply talk to',
    pause: 'Pause animation',
    play: 'Play animation'
  },

  kn: {
    tag: 'ಧ್ವನಿ ಆಧಾರಿತ ಕೃಷಿ ಸಹಾಯ',
    title: 'ನಿಮ್ಮ ಕೃಷಿಗೆ ಬುದ್ಧಿವಂತ ಸಹಾಯಕ ಬೇಕು.',
    desc: 'ಮಣ್ಣಿನ ಮಾಹಿತಿ, ಬೆಳೆ ಆರೈಕೆ ಮತ್ತು ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳು — ನಿಮಗೆ ಅನುಕೂಲವಾದ ಭಾಷೆಯಲ್ಲಿ.',
    login: 'ಲಾಗಿನ್',
    register: 'ರೈತರ ನೋಂದಣಿ',
    welcome: 'ಮತ್ತೆ ಸ್ವಾಗತ',
    create: 'ನಿಮ್ಮ ರೈತ ಖಾತೆ ರಚಿಸಿ',
    name: 'ಪೂರ್ಣ ಹೆಸರು',
    mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    district: 'ಜಿಲ್ಲೆ',
    village: 'ಗ್ರಾಮ / ತಾಲೂಕು',
    language: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    submit: 'ಕೃಷಿ ಕನೆಕ್ಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ',
    switchLogin: 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?',
    switchRegister: 'ಕೃಷಿ ಕನೆಕ್ಟ್‌ಗೆ ಹೊಸಬರೇ?',
    note: 'ಇದು ಮುಂಭಾಗದ ಡೆಮೋ ಮಾತ್ರ. OTP ಅಥವಾ ಸುರಕ್ಷಿತ ಖಾತೆ ಸೇವೆ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.',
    subtitleRegister: 'ನಿಮ್ಮ ರೈತ ಪ್ರೊಫೈಲ್ ಸಿದ್ಧಪಡಿಸಲು ಕೆಲವು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    subtitleLogin: 'ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಮುಂದುವರಿಯಿರಿ.',
    noProfile: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ರೈತ ಪ್ರೊಫೈಲ್ ಇಲ್ಲ. ಮೊದಲು ನೋಂದಣಿ ಮಾಡಿ.',
    mobileMismatch: 'ಈ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಉಳಿಸಿದ ಡೆಮೋ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.',
    benefit1: 'ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ',
    benefit2: 'ಮಣ್ಣು ಮತ್ತು ಬೆಳೆ ಆಯ್ಕೆಗಳನ್ನು ತಿಳಿಯಿರಿ',
    benefit3: 'ನಿಮ್ಮ ಬೆಳೆ ಪ್ರಯಾಣವನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿಡಿ',
    err: 'ದಯವಿಟ್ಟು ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    errMobile: 'ದಯವಿಟ್ಟು ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    mobilePlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    brandTag: 'ರೈತರ ಸಂಪರ್ಕ · ಕೃಷಿಯ ಸಬಲೀಕರಣ',
    access: 'ಕೃಷಿ ಕನೆಕ್ಟ್ / ರೈತರ ಪ್ರವೇಶ',
    footer: 'ನೀವು ಸುಲಭವಾಗಿ ಮಾತನಾಡಬಹುದಾದ ಕೃಷಿ ಸಹಾಯಕ',
    pause: 'ಅನಿಮೇಷನ್ ನಿಲ್ಲಿಸಿ',
    play: 'ಅನಿಮೇಷನ್ ಚಾಲನೆ ಮಾಡಿ'
  },

  hi: {
    tag: 'आवाज़ से खेती सहायता',
    title: 'आपके खेत को एक स्मार्ट साथी चाहिए।',
    desc: 'मिट्टी की जानकारी, फसल की देखभाल और बेहतर खेती के फैसले — आपकी पसंदीदा भाषा में।',
    login: 'लॉगिन',
    register: 'किसान पंजीकरण',
    welcome: 'वापसी पर स्वागत है',
    create: 'अपना किसान खाता बनाएँ',
    name: 'पूरा नाम',
    mobile: 'मोबाइल नंबर',
    district: 'ज़िला',
    village: 'गाँव / तालुका',
    language: 'अपनी भाषा चुनें',
    submit: 'कृषि कनेक्ट पर जाएँ',
    switchLogin: 'पहले से पंजीकृत हैं?',
    switchRegister: 'कृषि कनेक्ट पर नए हैं?',
    note: 'यह केवल फ्रंटएंड डेमो है। OTP या सुरक्षित खाता सेवा अभी जुड़ी नहीं है।',
    subtitleRegister: 'किसान प्रोफ़ाइल बनाने के लिए कुछ विवरण भरें।',
    subtitleLogin: 'अपने पंजीकृत मोबाइल नंबर से आगे बढ़ें।',
    noProfile: 'इस ब्राउज़र में किसान प्रोफ़ाइल नहीं है। पहले पंजीकरण करें।',
    mobileMismatch: 'यह मोबाइल नंबर सहेजी गई डेमो प्रोफ़ाइल से मेल नहीं खाता।',
    benefit1: 'अपने खेती सहायक से बात करें',
    benefit2: 'मिट्टी और फसल विकल्प समझें',
    benefit3: 'अपनी फसल यात्रा व्यवस्थित रखें',
    err: 'कृपया नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    errMobile: 'कृपया पंजीकृत मोबाइल नंबर दर्ज करें।',
    mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
    brandTag: 'किसानों को जोड़ना · कृषि को सशक्त बनाना',
    access: 'कृषि कनेक्ट / किसान प्रवेश',
    footer: 'खेती का साथी जिससे आप आसानी से बात कर सकते हैं',
    pause: 'एनीमेशन रोकें',
    play: 'एनीमेशन चलाएँ'
  }
};

function Login({
  language,
  setLanguage,
  farmer,
  setFarmer,
  onLogin
}) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState(farmer.district || '');
  const [village, setVillage] = useState(farmer.village || '');
  const [error, setError] = useState('');

  const [videoFailed, setVideoFailed] = useState(false);

  const [animationEnabled, setAnimationEnabled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const t = copy[language] || copy.en;
  const register = mode === 'register';

  const base = import.meta.env.BASE_URL;

  const farmerImage = `${base}images/farmer-login.png`;
  const farmerVideo = `${base}videos/farmer-login.mp4`;
  const logo = `${base}krishiconnect-logo.png`;

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');

    if (!/^\d{10}$/.test(mobile)) {
      setError(register ? t.err : t.errMobile);
      return;
    }

    if (register && !name.trim()) {
      setError(t.err);
      return;
    }

    if (!register && !farmer.mobile) {
      setError(t.noProfile);
      return;
    }

    if (!register && farmer.mobile !== mobile) {
      setError(t.mobileMismatch);
      return;
    }

    const next = {
      ...farmer,
      name: register
        ? name.trim()
        : farmer.name || 'Farmer',
      mobile,
      district: district || farmer.district,
      village: village || farmer.village,
      language
    };

    setFarmer(next);
    onLogin(next);
  };

  return (
    <div className="login-screen" data-no-translate>

      {/* LEFT SIDE — BRAND AND FARMER ANIMATION */}

      <div className="login-visual">

        <div className="login-brand">

          <img
            className="login-brand-logo"
            src={logo}
            alt="KrishiConnect"
          />

          <span>
            <b>KrishiConnect</b>
            <small>{t.brandTag}</small>
          </span>

        </div>

        {/* FARMER VIDEO */}

        <div
          className="login-farmer-animation"
          style={{
            backgroundImage: `url("${farmerImage}")`
          }}
        >

          {animationEnabled && !videoFailed && (
            <video
              className="login-farmer-video"
              src={farmerVideo}
              poster={farmerImage}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
            />
          )}

          {!videoFailed && (
            <button
              type="button"
              aria-label={animationEnabled ? t.pause : t.play}
              title={animationEnabled ? t.pause : t.play}
              onClick={() => setAnimationEnabled(
                previous => !previous
              )}
              style={{
                position: 'absolute',
                right: '12px',
                bottom: '12px',
                zIndex: 3,
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,.5)',
                background: 'rgba(15,50,30,.8)',
                color: '#ffffff',
                fontSize: '18px',
                cursor: 'pointer'
              }}
            >
              {animationEnabled ? 'Ⅱ' : '▶'}
            </button>
          )}

        </div>

        {/* WELCOME MESSAGE */}

        <div className="login-message">

          <span className="login-kicker">
            🌾 {t.tag}
          </span>

          <h1>{t.title}</h1>

          <p>{t.desc}</p>

          <div className="login-benefits">

            <div>
              🎙️ <span>{t.benefit1}</span>
            </div>

            <div>
              🌱 <span>{t.benefit2}</span>
            </div>

            <div>
              📒 <span>{t.benefit3}</span>
            </div>

          </div>

        </div>

        <small className="login-foot">
          KrishiConnect · {t.footer}
        </small>

      </div>

      {/* RIGHT SIDE — LOGIN AND REGISTRATION */}

      <div className="login-form-side">

        {/* LANGUAGE SELECTOR */}

        <div className="language-top">

          <label htmlFor="login-language">
            🌐 {t.language}
          </label>

          <select
            id="login-language"
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setError('');
            }}
          >
            {LANGUAGES.map((l) => (
              <option
                value={l.code}
                key={l.code}
              >
                {l.label}
              </option>
            ))}
          </select>

        </div>

        {/* LOGIN CARD */}

        <form
          className="login-card"
          onSubmit={submit}
        >

          <div className="login-card-icon">
            🌿
          </div>

          {/* LOGIN AND REGISTER TABS */}

          <div className="login-tabs">

            <button
              type="button"
              className={!register ? 'selected' : ''}
              onClick={() => changeMode('login')}
            >
              {t.login}
            </button>

            <button
              type="button"
              className={register ? 'selected' : ''}
              onClick={() => changeMode('register')}
            >
              {t.register}
            </button>

          </div>

          <span className="login-eyebrow">
            {t.access}
          </span>

          <h2>
            {register ? t.create : t.welcome}
          </h2>

          <p className="login-subtitle">
            {register
              ? t.subtitleRegister
              : t.subtitleLogin}
          </p>

          {/* FULL NAME */}

          {register && (
            <label>
              {t.name}

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.name}
                autoComplete="name"
              />
            </label>
          )}

          {/* MOBILE NUMBER */}

          <label>
            {t.mobile}

            <input
              type="tel"
              inputMode="numeric"
              maxLength="10"
              value={mobile}
              onChange={(e) =>
                setMobile(
                  e.target.value
                    .replace(/\D/g, '')
                    .slice(0, 10)
                )
              }
              placeholder={t.mobilePlaceholder}
              autoComplete="tel"
            />

          </label>

          {/* REGISTRATION DETAILS */}

          {register && (
            <>

              <label>
                {t.district}

                <input
                  value={district}
                  onChange={(e) =>
                    setDistrict(e.target.value)
                  }
                  placeholder={t.district}
                />

              </label>

              <label>
                {t.village}

                <input
                  value={village}
                  onChange={(e) =>
                    setVillage(e.target.value)
                  }
                  placeholder={t.village}
                />

              </label>

            </>
          )}

          {/* SUBMIT BUTTON */}

          <button
            className="login-submit"
            type="submit"
          >
            {t.submit} <span>→</span>
          </button>

          {/* ERROR MESSAGE */}

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          {/* SWITCH LOGIN / REGISTER */}

          <p className="login-switch">

            {register
              ? t.switchLogin
              : t.switchRegister}{' '}

            <button
              type="button"
              onClick={() =>
                changeMode(
                  register ? 'login' : 'register'
                )
              }
            >
              {register ? t.login : t.register}
            </button>

          </p>

          {/* FRONTEND DEMO DISCLAIMER */}

          <p className="login-demo-note">
            ⓘ {t.note}
          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;
