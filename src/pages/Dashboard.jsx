
import React, { useRef, useState } from 'react';
import { PageIntro, Stat, Service, Empty } from '../components/Shared';

function Dashboard({ farmer, soil, plans, diary, nav, language = 'en' }) {
  const active = plans[0];
  const recognitionRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');

  const [voiceStatus, setVoiceStatus] = useState(
    language === 'kn'
      ? 'ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕ ಸಿದ್ಧವಾಗಿದೆ.'
      : language === 'hi'
      ? 'आपका खेती सहायक तैयार है।'
      : 'Your farming assistant is ready.'
  );

  const isKn = language === 'kn';
  const isHi = language === 'hi';

  const t = (en, kn, hi) => isKn ? kn : isHi ? hi : en;

  const speechCode = isKn ? 'kn-IN' : isHi ? 'hi-IN' : 'en-IN';

  const dateLocale = isKn ? 'kn-IN' : isHi ? 'hi-IN' : 'en-IN';

  const formatDate = (date) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(dateLocale);

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SR) {
      setVoiceStatus(t(
        'Voice input is not supported in this browser. Try Chrome or type your question.',
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. Chrome ಬಳಸಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.',
        'इस ब्राउज़र में आवाज़ से इनपुट उपलब्ध नहीं है। Chrome आज़माएँ या अपना सवाल टाइप करें।'
      ));
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const rec = new SR();
    recognitionRef.current = rec;
    rec.lang = speechCode;
    rec.continuous = false;
    rec.interimResults = true;

    rec.onstart = () => {
      setListening(true);
      setVoiceStatus(t(
        'Listening... Speak now.',
        'ಕೇಳುತ್ತಿದ್ದೇನೆ... ಮಾತನಾಡಿ.',
        'सुन रहा हूँ... बोलिए।'
      ));
    };

    rec.onresult = (e) => {
      let text = '';

      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }

      if (text) setVoiceText(text);

      if (e.results[e.results.length - 1].isFinal) {
        localStorage.setItem('kc2_pendingQuestion', text);

        setVoiceStatus(t(
          'Opening your question...',
          'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ...',
          'आपका सवाल खोला जा रहा है...'
        ));

        setListening(false);
        nav('assistant');
      }
    };

    rec.onerror = (e) => {
      setListening(false);

      setVoiceStatus(
        e.error === 'not-allowed'
          ? t(
              'Microphone permission was denied. Please allow microphone access.',
              'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಅನುಮತಿ ನೀಡಿ.',
              'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया माइक्रोफ़ोन की अनुमति दें।'
            )
          : t(
              'Voice input could not start. Please try again or type your question.',
              'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.',
              'आवाज़ से इनपुट शुरू नहीं हो सका। फिर कोशिश करें या सवाल टाइप करें।'
            )
      );
    };

    rec.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    try {
      rec.start();
    } catch {
      setListening(false);
      setVoiceStatus(t(
        'Unable to start the microphone. Please try again.',
        'ಮೈಕ್ರೊಫೋನ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        'माइक्रोफ़ोन शुरू नहीं हो सका। फिर कोशिश करें।'
      ));
    }
  };

  const speakWelcome = () => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const text = t(
      'Namaste! Your farming assistant is ready. Ask your question.',
      'ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕ ಸಿದ್ಧವಾಗಿದೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ.',
      'नमस्ते! आपका खेती सहायक तैयार है। अपना सवाल पूछें।'
    );

    const u = new SpeechSynthesisUtterance(text);
    u.lang = speechCode;
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  return (
    <>
      {/* Voice-first welcome section */}
      <section className="voice-first-home">
        <div className="voice-first-copy">

          <span className="welcome-tag">
            🎙️ {t(
              'VOICE-FIRST FARMING COMPANION',
              'ಧ್ವನಿ ಆಧಾರಿತ ಕೃಷಿ ಸಹಾಯಕ',
              'आवाज़ आधारित खेती सहायक'
            )}
          </span>

          <h2>
            {t(
              `Namaste, ${farmer.name || 'Farmer'}!`,
              `ನಮಸ್ಕಾರ, ${farmer.name || 'ರೈತರೆ'}!`,
              `नमस्ते, ${farmer.name || 'किसान'}!`
            )} 🙏
          </h2>

          <p>
            {t(
              'Ask your farming question in your own language. KrishiConnect is ready to help.',
              'ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ. ಕೃಷಿ ಕನೆಕ್ಟ್ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧವಾಗಿದೆ.',
              'अपनी भाषा में खेती का सवाल पूछें। KrishiConnect आपकी मदद के लिए तैयार है।'
            )}
          </p>

          <div className="voice-home-status">
            <i className={listening ? 'pulse-dot' : ''} />
            {voiceStatus}
          </div>

          {voiceText && (
            <div className="voice-transcript">“{voiceText}”</div>
          )}

          <div className="voice-home-actions">

            <button
              className={`voice-home-mic ${listening ? 'is-listening' : ''}`}
              onClick={startVoice}
            >
              <span>{listening ? '◼' : '🎙️'}</span>
              <b>
                {listening
                  ? t('Stop listening', 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ', 'सुनना बंद करें')
                  : t('Tap to speak', 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ', 'बोलने के लिए दबाएँ')}
              </b>
            </button>

            <button className="voice-home-speak" onClick={speakWelcome}>
              🔊 {t('Hear welcome', 'ಸ್ವಾಗತ ಕೇಳಿ', 'स्वागत संदेश सुनें')}
            </button>

            <button
              className="voice-home-type"
              onClick={() => nav('assistant')}
            >
              {t('Type instead', 'ಟೈಪ್ ಮಾಡಿ', 'टाइप करें')} →
            </button>

          </div>
        </div>

        <div className="voice-orbit">
          <div className="orbit-ring ring-a" />
          <div className="orbit-ring ring-b" />
          <div className="voice-orbit-core">🌾</div>
          <span className="orbit-leaf leaf-a">🌱</span>
          <span className="orbit-leaf leaf-b">☀️</span>
          <span className="orbit-leaf leaf-c">💧</span>
        </div>
      </section>

      {/* Dashboard statistics */}
      <div className="stats-grid">

        <Stat
          icon="🧪"
          label={t('Soil report', 'ಮಣ್ಣಿನ ವರದಿ', 'मिट्टी की रिपोर्ट')}
          value={soil
            ? t('Saved', 'ಉಳಿಸಲಾಗಿದೆ', 'सहेजा गया')
            : t('Not added', 'ಸೇರಿಸಿಲ್ಲ', 'नहीं जोड़ा गया')}
          sub={soil
            ? `pH ${soil.ph}`
            : t('Enter soil-test values', 'ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ', 'मिट्टी परीक्षण के मान दर्ज करें')}
          tone="green"
        />

        <Stat
          icon="🌱"
          label={t('Active crop plans', 'ಸಕ್ರಿಯ ಬೆಳೆ ಯೋಜನೆಗಳು', 'सक्रिय फसल योजनाएँ')}
          value={plans.length}
          sub={active
            ? `${active.crop} · ${formatDate(active.harvest)}`
            : t('No plan created', 'ಯಾವುದೇ ಯೋಜನೆ ರಚಿಸಿಲ್ಲ', 'कोई योजना नहीं बनाई गई')}
          tone="gold"
        />

        <Stat
          icon="📒"
          label={t('Farm records', 'ಕೃಷಿ ದಾಖಲೆಗಳು', 'खेत के रिकॉर्ड')}
          value={diary.length}
          sub={t('Saved on this device', 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ', 'इस डिवाइस पर सहेजे गए')}
          tone="blue"
        />

        <Stat
          icon="📍"
          label={t('Farm location', 'ಕೃಷಿ ಸ್ಥಳ', 'खेत का स्थान')}
          value={farmer.district || t('Not set', 'ಹೊಂದಿಸಿಲ್ಲ', 'तय नहीं है')}
          sub={farmer.state || t('India', 'ಭಾರತ', 'भारत')}
          tone="purple"
        />

      </div>

      {/* Quick access */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            {t('QUICK ACCESS', 'ತ್ವರಿತ ಪ್ರವೇಶ', 'त्वरित पहुँच')}
          </span>
          <h3>
            {t('What would you like to do?', 'ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?', 'आप क्या करना चाहेंगे?')}
          </h3>
        </div>

        <button className="text-button" onClick={() => nav('assistant')}>
          {t('Talk to Farmer AI', 'ರೈತ AI ಜೊತೆ ಮಾತನಾಡಿ', 'Farmer AI से बात करें')} →
        </button>
      </div>

      {/* Services */}
      <div className="service-grid">

        <Service
          icon="✦"
          image="images/farmer-ai.png"
          color="green"
          title={t('Farmer AI', 'ರೈತ AI', 'किसान AI')}
          text={t(
            'Ask farming questions, explore soil and crop guidance.',
            'ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ, ಮಣ್ಣು ಮತ್ತು ಬೆಳೆಗಳ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
            'खेती के सवाल पूछें और मिट्टी व फसल की सलाह पाएँ।'
          )}
          onClick={() => nav('assistant')}
          tag={t('CORE ASSISTANT', 'ಮುಖ್ಯ ಸಹಾಯಕ', 'मुख्य सहायक')}
        />

        <Service
          icon="🧪"
          image="images/soil-analysis.png"
          color="blue"
          title={t('Soil analysis', 'ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ', 'मिट्टी का विश्लेषण')}
          text={t(
            'Enter your soil report and understand its key values.',
            'ನಿಮ್ಮ ಮಣ್ಣಿನ ವರದಿಯನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಅದರ ಮುಖ್ಯ ಮೌಲ್ಯಗಳನ್ನು ತಿಳಿಯಿರಿ.',
            'अपनी मिट्टी की रिपोर्ट दर्ज करें और उसके मुख्य मान समझें।'
          )}
          onClick={() => nav('soil')}
        />

        <Service
          icon="🌿"
          image="images/crop-health.png"
          color="gold"
          title={t('Crop Diary', 'ಬೆಳೆ ಆರೋಗ್ಯ', 'फसल स्वास्थ्य')}
          text={t(
            'Track crop stages, care tasks and harvest dates.',
            'ಬೆಳೆಯ ಹಂತಗಳು, ಆರೈಕೆ ಕೆಲಸಗಳು ಮತ್ತು ಕೊಯ್ಲಿನ ದಿನಾಂಕಗಳನ್ನು ಗಮನಿಸಿ.',
            'फसल के चरण, देखभाल के काम और कटाई की तारीखें देखें।'
          )}
          onClick={() => nav('crops')}
        />

        <Service
          icon="⚕"
          image="images/disease-diagnosis.png"
          color="orange"
          title={t('Disease diagnosis', 'ರೋಗ ಪತ್ತೆ', 'रोग की जाँच')}
          text={t(
            'Record crop symptoms, attach a photo and follow a guided check.',
            'ಬೆಳೆಯ ಲಕ್ಷಣಗಳನ್ನು ದಾಖಲಿಸಿ, ಫೋಟೋ ಸೇರಿಸಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿತ ಪರಿಶೀಲನೆ ಮಾಡಿ.',
            'फसल के लक्षण दर्ज करें, फोटो जोड़ें और निर्देशित जाँच करें।'
          )}
          onClick={() => nav('diagnosis')}
        />

        <Service
          icon="▦"
          image="images/input-suggestion.png"
          color="blue"
          title={t('Input suggestions', 'ಕೃಷಿ ಪರಿಕರ ಸಲಹೆಗಳು', 'कृषि इनपुट सुझाव')}
          text={t(
            'Estimate seed and input planning quantities for your land area.',
            'ನಿಮ್ಮ ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಬೇಕಾದ ಬೀಜ ಮತ್ತು ಕೃಷಿ ಪರಿಕರಗಳ ಪ್ರಮಾಣವನ್ನು ಅಂದಾಜಿಸಿ.',
            'अपने खेत के क्षेत्रफल के अनुसार बीज और कृषि सामग्री की मात्रा का अनुमान लगाएँ।'
          )}
          onClick={() => nav('inputs')}
        />

        <Service
          icon="☼"
          image="images/weather.png"
          color="sky"
          title={t('Weather', 'ಹವಾಮಾನ', 'मौसम')}
          text={t(
            'View current conditions and a seven-day forecast.',
            'ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಮತ್ತು ಏಳು ದಿನಗಳ ಮುನ್ಸೂಚನೆಯನ್ನು ನೋಡಿ.',
            'वर्तमान मौसम और सात दिनों का पूर्वानुमान देखें।'
          )}
          onClick={() => nav('weather')}
          tag={t('LIVE DATA', 'ನೇರ ಮಾಹಿತಿ', 'लाइव जानकारी')}
        />

        <Service
          icon="↗"
          image="images/market.png"
          color="purple"
          title={t('Market', 'ಮಾರುಕಟ್ಟೆ', 'बाज़ार')}
          text={t(
            'Explore mandi information and official price sources.',
            'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ಮತ್ತು ಅಧಿಕೃತ ಬೆಲೆ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
            'मंडी की जानकारी और आधिकारिक मूल्य स्रोत देखें।'
          )}
          onClick={() => nav('market')}
        />

        <Service
          icon="▣"
          image="images/government-schemes.png"
          color="orange"
          title={t('Government schemes', 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', 'सरकारी योजनाएँ')}
          text={t(
            'Find useful central and Karnataka scheme links.',
            'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಉಪಯುಕ್ತ ಯೋಜನೆಗಳ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಿ.',
            'केंद्र और कर्नाटक सरकार की उपयोगी योजनाओं की जानकारी पाएँ।'
          )}
          onClick={() => nav('schemes')}
        />

      </div>

      {/* Crop and soil panels */}
      <div className="two-col lower-grid">

        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">
                {t('Crop Diary', 'ಬೆಳೆ ಆರೋಗ್ಯ', 'फसल स्वास्थ्य')}
              </span>
              <h3>{t('Your crop plans', 'ನಿಮ್ಮ ಬೆಳೆ ಯೋಜನೆಗಳು', 'आपकी फसल योजनाएँ')}</h3>
            </div>
          </div>

          {active ? (
            <div className="active-plan">
              <div className="crop-emoji">🌾</div>
              <div>
                <b>{active.crop}</b>
                <p>
                  {t('Harvest estimate', 'ಕೊಯ್ಲಿನ ಅಂದಾಜು', 'कटाई का अनुमान')}{' '}
                  {formatDate(active.harvest)}
                </p>
              </div>
            </div>
          ) : (
            <Empty
              text={t(
                "You haven't created a crop plan yet.",
                'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಬೆಳೆ ಯೋಜನೆಯನ್ನು ರಚಿಸಿಲ್ಲ.',
                'आपने अभी तक कोई फसल योजना नहीं बनाई है।'
              )}
              button={t('Create crop plan', 'ಬೆಳೆ ಯೋಜನೆ ರಚಿಸಿ', 'फसल योजना बनाएँ')}
              onClick={() => nav('crops')}
            />
          )}
        </div>

        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">
                {t('SOIL', 'ಮಣ್ಣು', 'मिट्टी')}
              </span>
              <h3>{t('Your soil report', 'ನಿಮ್ಮ ಮಣ್ಣಿನ ವರದಿ', 'आपकी मिट्टी की रिपोर्ट')}</h3>
            </div>
          </div>

          {soil ? (
            <p>
              {t('Soil report saved', 'ಮಣ್ಣಿನ ವರದಿ ಉಳಿಸಲಾಗಿದೆ', 'मिट्टी की रिपोर्ट सहेजी गई')} · pH {soil.ph}
            </p>
          ) : (
            <Empty
              text={t(
                'Add values from an actual soil test report.',
                'ನಿಜವಾದ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯ ಮೌಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ.',
                'मिट्टी की वास्तविक जाँच रिपोर्ट के मान जोड़ें।'
              )}
              button={t('Add soil details', 'ಮಣ್ಣಿನ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ', 'मिट्टी का विवरण जोड़ें')}
              onClick={() => nav('soil')}
            />
          )}
        </div>

      </div>
    </>
  );
}

export default Dashboard;
