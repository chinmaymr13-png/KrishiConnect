
import React, { useState } from 'react';
import { schemes } from '../data.js';

const translations = {
  en: {
    kicker: 'FARMER SUPPORT & ENTITLEMENTS',
    title: 'Government schemes',
    desc: 'Explore scheme summaries and continue to the official portal to confirm current eligibility, deadlines and application status.',
    officialLinks: 'Official links',
    searchPlaceholder: 'Search schemes, benefits or categories',
    all: 'All',
    central: 'Central',
    karnataka: 'Karnataka',
    officialDetails: 'Official details and application',
    disclaimer: 'Scheme details, eligibility, benefits and application windows can change. This list is a navigation aid, not an eligibility determination.'
  },
  kn: {
    kicker: 'ರೈತರ ಬೆಂಬಲ ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
    title: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    desc: 'ಯೋಜನೆಗಳ ಸಾರಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ. ಅರ್ಹತೆ, ಕೊನೆಯ ದಿನಾಂಕ ಮತ್ತು ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
    officialLinks: 'ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು',
    searchPlaceholder: 'ಯೋಜನೆಗಳು, ಪ್ರಯೋಜನಗಳು ಅಥವಾ ವರ್ಗಗಳನ್ನು ಹುಡುಕಿ',
    all: 'ಎಲ್ಲಾ',
    central: 'ಕೇಂದ್ರ',
    karnataka: 'ಕರ್ನಾಟಕ',
    officialDetails: 'ಅಧಿಕೃತ ವಿವರಗಳು ಮತ್ತು ಅರ್ಜಿ',
    disclaimer: 'ಯೋಜನೆಯ ವಿವರಗಳು, ಅರ್ಹತೆ, ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಅವಧಿ ಬದಲಾಗಬಹುದು. ಈ ಪಟ್ಟಿಯು ಮಾಹಿತಿ ಪಡೆಯಲು ಮಾತ್ರ; ಇದು ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ.'
  },
  hi: {
    kicker: 'किसान सहायता और सुविधाएँ',
    title: 'सरकारी योजनाएँ',
    desc: 'योजनाओं का सारांश देखें। वर्तमान पात्रता, अंतिम तिथि और आवेदन की स्थिति की पुष्टि करने के लिए आधिकारिक पोर्टल पर जाएँ।',
    officialLinks: 'आधिकारिक लिंक',
    searchPlaceholder: 'योजनाएँ, लाभ या श्रेणियाँ खोजें',
    all: 'सभी',
    central: 'केंद्र',
    karnataka: 'कर्नाटक',
    officialDetails: 'आधिकारिक जानकारी और आवेदन',
    disclaimer: 'योजना का विवरण, पात्रता, लाभ और आवेदन की अवधि बदल सकती है। यह सूची केवल जानकारी पाने के लिए है; यह आपकी पात्रता का निर्धारण नहीं करती।'
  }
};

function SchemesPage({ language = 'en' }) {
  const t = translations[language] || translations.en;

  const [q, setQ] = useState('');
  const [level, setLevel] = useState('All');

  const filtered = schemes.filter(s =>
    (level === 'All' || s.level === level) &&
    `${s.name} ${s.summary} ${s.category}`
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  const getLevelLabel = (value) => {
    if (value === 'Central') return t.central;
    if (value === 'Karnataka') return t.karnataka;
    return t.all;
  };

  return (
    <>
      <div className="soil-hero">
  <div className="soil-hero-content">

    <span className="soil-hero-kicker">
      🏛️ {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.officialLinks}
    </span>

  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/government-schemes.png`}
    alt=""
  />
</div>
      <div className="search-bar panel-card">
        <span>⌕</span>

        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder={t.searchPlaceholder}
        />

        <select
          value={level}
          onChange={e => setLevel(e.target.value)}
        >
          <option value="All">{t.all}</option>
          <option value="Central">{t.central}</option>
          <option value="Karnataka">{t.karnataka}</option>
        </select>
      </div>

      <div className="scheme-grid">
        {filtered.map(s => (
          <article className="scheme-card" key={s.name}>
            <div className="scheme-top">
              <span className="scheme-icon">▣</span>
              <span className="status-pill">
                {getLevelLabel(s.level)}
              </span>
            </div>

            <span className="eyebrow">{s.category}</span>

            <h3>{s.name}</h3>

            <p>{s.summary}</p>

            <a
              href={s.link}
              target="_blank"
              rel="noreferrer"
              className="text-button"
            >
              {t.officialDetails} ↗
            </a>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="muted small-text mt-3">
          {language === 'kn'
            ? 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.'
            : language === 'hi'
              ? 'कोई योजना नहीं मिली।'
              : 'No schemes found.'}
        </p>
      )}

      <p className="muted small-text mt-3">
        {t.disclaimer}
      </p>
    </>
  );
}

export default SchemesPage;
