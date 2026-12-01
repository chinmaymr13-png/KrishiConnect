
import React, { useState } from 'react';
import { Field } from '../components/Shared';

const translations = {
  en: {
    kicker: 'FROM HARVEST TO SALE',
    title: 'Mandi price explorer',
    desc: 'Try retrieving the Karnataka market report directly. If the source blocks browser access, use its official portal.',
    source: 'Source: Karnataka KRAMa',
    accuracyTitle: 'Price accuracy matters:',
    accuracy: 'Always compare commodity, variety, grade, district, market and the report date. Do not use old or unverified rates to decide when to sell.',
    commodity: 'Commodity',
    district: 'District',
    connecting: 'Connecting…',
    fetch: 'Fetch Karnataka market prices →',
    matching: 'Matching mandi records',
    reportDate: 'Report date:',
    min: 'Min ₹',
    modal: 'Modal ₹',
    max: 'Max ₹',
    arrival: 'Arrival',
    variety: 'Variety',
    market: 'Market',
    valuesNote: 'Values are displayed as published by the source. Verify units and report date before using them.',
    connectingStatus: 'Connecting to Karnataka KRAMa market report…',
    httpError: 'Market source returned HTTP',
    tableError: 'The page loaded, but its price table format was not recognised.',
    loaded: 'Loaded',
    matchingRows: 'matching rows from the Karnataka KRAMa page.',
    noRows: 'The source responded, but no rows matched the selected crop and district. Try another district or commodity.',
    fetchError: 'Could not load market data. This may be caused by browser CORS restrictions or a change to the source page. Use the official links below to verify current prices.',
    notIdentified: 'Not identified on source page',
    kramadesc: 'Karnataka state agricultural market report.',
    openReport: 'Open state report ↗',
    agmarknetdesc: 'Official agricultural marketing information and mandi price portal.',
    openPortal: 'Open official portal ↗',
    datadesc: 'Search the daily mandi price dataset and its API documentation.',
    openData: 'Open data.gov.in ↗',
    compareTitle: 'What to compare before selling',
    modalTitle: 'Modal price',
    modalDesc: 'Commonly reported central or representative market price.',
    minmaxTitle: 'Minimum & maximum',
    minmaxDesc: 'Understand the reported price range for the date.',
    arrivalTitle: 'Arrivals',
    arrivalDesc: 'Market arrivals can influence price movement.',
    qualityTitle: 'Quality & variety',
    qualityDesc: 'Compare like-for-like grade and variety before deciding.',
    crops: ['Tomato', 'Ragi', 'Maize', 'Onion', 'Rice', 'Groundnut', 'Cotton', 'Tur', 'Arecanut', 'Coconut']
  },

  kn: {
    kicker: 'ಬೆಳೆಯಿಂದ ಮಾರಾಟದವರೆಗೆ',
    title: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಪರಿಶೀಲನೆ',
    desc: 'ಕರ್ನಾಟಕ ಮಾರುಕಟ್ಟೆ ವರದಿಯನ್ನು ನೇರವಾಗಿ ಪಡೆಯಲು ಪ್ರಯತ್ನಿಸಿ. ಮೂಲವು ಬ್ರೌಸರ್ ಪ್ರವೇಶವನ್ನು ನಿರ್ಬಂಧಿಸಿದರೆ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಬಳಸಿ.',
    source: 'ಮೂಲ: ಕರ್ನಾಟಕ KRAMa',
    accuracyTitle: 'ಬೆಲೆಗಳ ನಿಖರತೆ ಮುಖ್ಯ:',
    accuracy: 'ಮಾರಾಟ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಬೆಳೆ, ತಳಿ, ಗುಣಮಟ್ಟ, ಜಿಲ್ಲೆ, ಮಾರುಕಟ್ಟೆ ಮತ್ತು ವರದಿ ದಿನಾಂಕವನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ. ಹಳೆಯ ಅಥವಾ ಪರಿಶೀಲಿಸದ ಬೆಲೆಗಳನ್ನು ಅವಲಂಬಿಸಬೇಡಿ.',
    commodity: 'ಬೆಳೆ',
    district: 'ಜಿಲ್ಲೆ',
    connecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…',
    fetch: 'ಕರ್ನಾಟಕ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಿರಿ →',
    matching: 'ಹೊಂದಾಣಿಕೆಯ ಮಾರುಕಟ್ಟೆ ದಾಖಲೆಗಳು',
    reportDate: 'ವರದಿ ದಿನಾಂಕ:',
    min: 'ಕನಿಷ್ಠ ₹',
    modal: 'ಸರಾಸರಿ ₹',
    max: 'ಗರಿಷ್ಠ ₹',
    arrival: 'ಆಗಮನ',
    variety: 'ತಳಿ',
    market: 'ಮಾರುಕಟ್ಟೆ',
    valuesNote: 'ಮೂಲದಲ್ಲಿ ಪ್ರಕಟಿಸಿದಂತೆ ಬೆಲೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಬಳಸುವ ಮೊದಲು ಅಳತೆ ಘಟಕ ಮತ್ತು ವರದಿ ದಿನಾಂಕವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    connectingStatus: 'ಕರ್ನಾಟಕ KRAMa ಮಾರುಕಟ್ಟೆ ವರದಿಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…',
    httpError: 'ಮಾರುಕಟ್ಟೆ ಮೂಲದಿಂದ HTTP ದೋಷ:',
    tableError: 'ಪುಟ ಲೋಡ್ ಆಗಿದೆ, ಆದರೆ ಬೆಲೆ ಪಟ್ಟಿಯ ಸ್ವರೂಪವನ್ನು ಗುರುತಿಸಲಾಗಲಿಲ್ಲ.',
    loaded: 'ಲೋಡ್ ಮಾಡಲಾಗಿದೆ:',
    matchingRows: 'ಹೊಂದಾಣಿಕೆಯ ದಾಖಲೆಗಳು ಕರ್ನಾಟಕ KRAMa ಪುಟದಿಂದ ಲೋಡ್ ಆಗಿವೆ.',
    noRows: 'ಮೂಲದಿಂದ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ, ಆದರೆ ಆಯ್ಕೆ ಮಾಡಿದ ಬೆಳೆ ಮತ್ತು ಜಿಲ್ಲೆಗೆ ಹೊಂದುವ ದಾಖಲೆಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಜಿಲ್ಲೆ ಅಥವಾ ಬೆಳೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
    fetchError: 'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ CORS ನಿರ್ಬಂಧ ಅಥವಾ ಮೂಲ ಪುಟದಲ್ಲಿನ ಬದಲಾವಣೆ ಇದಕ್ಕೆ ಕಾರಣವಾಗಿರಬಹುದು. ಪ್ರಸ್ತುತ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಕೆಳಗಿನ ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸಿ.',
    notIdentified: 'ಮೂಲ ಪುಟದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿಲ್ಲ',
    kramadesc: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ವರದಿ.',
    openReport: 'ರಾಜ್ಯ ವರದಿ ತೆರೆಯಿರಿ ↗',
    agmarknetdesc: 'ಅಧಿಕೃತ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ಮತ್ತು ಮಂಡಿ ಬೆಲೆಗಳ ಪೋರ್ಟಲ್.',
    openPortal: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ ↗',
    datadesc: 'ದೈನಂದಿನ ಮಂಡಿ ಬೆಲೆಗಳ ಡೇಟಾ ಮತ್ತು API ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಿ.',
    openData: 'data.gov.in ತೆರೆಯಿರಿ ↗',
    compareTitle: 'ಮಾರಾಟಕ್ಕೂ ಮೊದಲು ಹೋಲಿಕೆ ಮಾಡಬೇಕಾದ ಅಂಶಗಳು',
    modalTitle: 'ಸರಾಸರಿ ಬೆಲೆ',
    modalDesc: 'ಸಾಮಾನ್ಯವಾಗಿ ವರದಿಯಾಗುವ ಕೇಂದ್ರ ಅಥವಾ ಪ್ರತಿನಿಧಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ.',
    minmaxTitle: 'ಕನಿಷ್ಠ ಮತ್ತು ಗರಿಷ್ಠ',
    minmaxDesc: 'ಆ ದಿನದ ವರದಿಯಾದ ಬೆಲೆಗಳ ವ್ಯಾಪ್ತಿಯನ್ನು ತಿಳಿಯಿರಿ.',
    arrivalTitle: 'ಆಗಮನ',
    arrivalDesc: 'ಮಾರುಕಟ್ಟೆಗೆ ಬರುವ ಉತ್ಪನ್ನಗಳ ಪ್ರಮಾಣವು ಬೆಲೆ ಬದಲಾವಣೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು.',
    qualityTitle: 'ಗುಣಮಟ್ಟ ಮತ್ತು ತಳಿ',
    qualityDesc: 'ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಒಂದೇ ರೀತಿಯ ಗುಣಮಟ್ಟ ಮತ್ತು ತಳಿಯನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ.',
    crops: ['ಟೊಮೇಟೊ', 'ರಾಗಿ', 'ಮೆಕ್ಕೆಜೋಳ', 'ಈರುಳ್ಳಿ', 'ಅಕ್ಕಿ', 'ಕಡಲೆಕಾಯಿ', 'ಹತ್ತಿ', 'ತೊಗರಿ', 'ಅಡಿಕೆ', 'ತೆಂಗಿನಕಾಯಿ']
  },

  hi: {
    kicker: 'फसल से बिक्री तक',
    title: 'मंडी मूल्य जानकारी',
    desc: 'कर्नाटक की मंडी रिपोर्ट सीधे प्राप्त करने का प्रयास करें। यदि स्रोत ब्राउज़र एक्सेस को रोकता है, तो उसके आधिकारिक पोर्टल का उपयोग करें।',
    source: 'स्रोत: कर्नाटक KRAMa',
    accuracyTitle: 'कीमतों की सटीकता महत्वपूर्ण है:',
    accuracy: 'बेचने का निर्णय लेने से पहले फसल, किस्म, गुणवत्ता, जिला, बाजार और रिपोर्ट की तारीख की तुलना करें। पुरानी या अपुष्ट कीमतों पर भरोसा न करें।',
    commodity: 'फसल',
    district: 'जिला',
    connecting: 'कनेक्ट हो रहा है…',
    fetch: 'कर्नाटक मंडी की कीमतें प्राप्त करें →',
    matching: 'मेल खाते मंडी रिकॉर्ड',
    reportDate: 'रिपोर्ट की तारीख:',
    min: 'न्यूनतम ₹',
    modal: 'मॉडल ₹',
    max: 'अधिकतम ₹',
    arrival: 'आवक',
    variety: 'किस्म',
    market: 'बाजार',
    valuesNote: 'कीमतें स्रोत में प्रकाशित जानकारी के अनुसार दिखाई गई हैं। उपयोग करने से पहले इकाई और रिपोर्ट की तारीख जांचें।',
    connectingStatus: 'कर्नाटक KRAMa मंडी रिपोर्ट से कनेक्ट हो रहा है…',
    httpError: 'मंडी स्रोत ने HTTP त्रुटि दी:',
    tableError: 'पेज लोड हुआ, लेकिन कीमत तालिका का प्रारूप पहचाना नहीं जा सका।',
    loaded: 'लोड किए गए:',
    matchingRows: 'मेल खाते रिकॉर्ड कर्नाटक KRAMa पेज से लोड हुए।',
    noRows: 'स्रोत से जवाब मिला, लेकिन चुनी गई फसल और जिले के लिए कोई रिकॉर्ड नहीं मिला। कोई दूसरा जिला या फसल चुनें।',
    fetchError: 'मंडी की जानकारी प्राप्त नहीं हो सकी। इसका कारण ब्राउज़र CORS प्रतिबंध या स्रोत पेज में बदलाव हो सकता है। वर्तमान कीमतों की पुष्टि के लिए नीचे दिए गए आधिकारिक लिंक देखें।',
    notIdentified: 'स्रोत पेज पर पहचान नहीं हुई',
    kramadesc: 'कर्नाटक राज्य कृषि बाजार रिपोर्ट।',
    openReport: 'राज्य रिपोर्ट खोलें ↗',
    agmarknetdesc: 'आधिकारिक कृषि विपणन जानकारी और मंडी मूल्य पोर्टल।',
    openPortal: 'आधिकारिक पोर्टल खोलें ↗',
    datadesc: 'दैनिक मंडी मूल्य डेटा और API दस्तावेज़ खोजें।',
    openData: 'data.gov.in खोलें ↗',
    compareTitle: 'बेचने से पहले किन बातों की तुलना करें',
    modalTitle: 'मॉडल मूल्य',
    modalDesc: 'आमतौर पर रिपोर्ट की जाने वाली केंद्रीय या प्रतिनिधि बाजार कीमत।',
    minmaxTitle: 'न्यूनतम और अधिकतम',
    minmaxDesc: 'उस तारीख के लिए रिपोर्ट की गई कीमतों की सीमा समझें।',
    arrivalTitle: 'आवक',
    arrivalDesc: 'बाजार में आने वाली फसल की मात्रा कीमतों को प्रभावित कर सकती है।',
    qualityTitle: 'गुणवत्ता और किस्म',
    qualityDesc: 'निर्णय लेने से पहले समान गुणवत्ता और किस्म की तुलना करें।',
    crops: ['टमाटर', 'रागी', 'मक्का', 'प्याज', 'चावल', 'मूंगफली', 'कपास', 'अरहर', 'सुपारी', 'नारियल']
  }
};

const cropValues = [
  'Tomato', 'Ragi', 'Maize', 'Onion', 'Rice',
  'Groundnut', 'Cotton', 'Tur', 'Arecanut', 'Coconut'
];

function MarketPage({ farmer, language = 'en' }) {
  const t = translations[language] || translations.en;

  const [crop, setCrop] = useState('Tomato');
  const [district, setDistrict] = useState(farmer.district || 'Bengaluru Rural');
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [sourceDate, setSourceDate] = useState('');

  const loadPrices = async () => {
    setBusy(true);
    setStatus(t.connectingStatus);
    setRows([]);

    try {
      const response = await fetch(
        'https://krama.karnataka.gov.in/reports/state',
        {
          headers: {
            Accept: 'text/html,application/xhtml+xml'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`${t.httpError} ${response.status}.`);
      }

      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const tables = [...doc.querySelectorAll('table')];

      let found = [];

      for (const table of tables) {
        const trs = [...table.querySelectorAll('tr')];

        if (trs.length < 2) continue;

        const headers = [...trs[0].querySelectorAll('th,td')]
          .map(x =>
            x.textContent.trim().toLowerCase()
              .replace(/[^a-z0-9]+/g, ' ')
              .trim()
          );

        const pick = names => headers.findIndex(x => names.includes(x));

        const ix = {
          crop: pick(['commodity', 'crop']),
          market: pick(['market', 'market name', 'mandi']),
          district: pick(['district']),
          min: pick(['min price', 'minimum price']),
          max: pick(['max price', 'maximum price']),
          modal: pick(['modal price', 'model price']),
          variety: pick(['variety']),
          arrival: pick(['arrival', 'arrivals'])
        };

        if ([ix.crop, ix.market, ix.min, ix.max, ix.modal].some(x => x < 0)) {
          continue;
        }

        found = trs.slice(1)
          .map(tr => {
            const cells = [...tr.querySelectorAll('td,th')]
              .map(x => x.textContent.trim());

            const val = i => i >= 0 ? cells[i] || '' : '';

            return {
              crop: val(ix.crop),
              market: val(ix.market),
              district: val(ix.district),
              min: val(ix.min),
              max: val(ix.max),
              modal: val(ix.modal),
              variety: val(ix.variety),
              arrival: val(ix.arrival)
            };
          })
          .filter(x => x.crop && x.market);

        if (found.length) break;
      }

      if (!found.length) {
        throw new Error(t.tableError);
      }

      const filtered = found.filter(r =>
        r.crop.toLowerCase().includes(crop.toLowerCase()) &&
        (!district || r.district.toLowerCase().includes(district.toLowerCase()))
      );

      setRows(filtered);

      setSourceDate(
        (html.match(/(?:as on|report date|date)\s*[:\-]?\s*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/i) || [])[1] ||
        t.notIdentified
      );

      setStatus(
        filtered.length
          ? `${t.loaded} ${filtered.length} ${t.matchingRows}`
          : t.noRows
      );

    } catch (err) {
      setStatus(
        `${err.message || t.fetchError} ${t.fetchError}`
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="soil-hero">
  <div className="soil-hero-content">

    <span className="soil-hero-kicker">
      🛒 {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.source}
    </span>

  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/market.png`}
    alt=""
  />
</div>

      <div className="notice-card">
        <b>{t.accuracyTitle}</b> {t.accuracy}
      </div>

      <div className="market-search panel-card">
        <div className="form-grid">
          <Field label={t.commodity}>
            <select value={crop} onChange={e => setCrop(e.target.value)}>
              {cropValues.map((value, index) => (
                <option key={value} value={value}>
                  {t.crops[index]}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.district}>
            <input
              value={district}
              onChange={e => setDistrict(e.target.value)}
            />
          </Field>
        </div>

        <div className="form-actions">
          <button
            className="btn-primary"
            disabled={busy}
            onClick={loadPrices}
          >
            {busy ? t.connecting : t.fetch}
          </button>
        </div>

        {status && (
          <p className="muted small-text mt-3">{status}</p>
        )}

        {rows.length > 0 && (
          <>
            <div className="market-result-head">
              <b>{t.matching}</b>
              <span className="status-pill">
                {t.reportDate} {sourceDate}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table market-table">
                <thead>
                  <tr>
                    <th>{t.commodity}</th>
                    <th>{t.variety}</th>
                    <th>{t.district}</th>
                    <th>{t.market}</th>
                    <th>{t.min}</th>
                    <th>{t.modal}</th>
                    <th>{t.max}</th>
                    <th>{t.arrival}</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}>
                      <td>{r.crop}</td>
                      <td>{r.variety || '—'}</td>
                      <td>{r.district || '—'}</td>
                      <td>{r.market}</td>
                      <td>{r.min}</td>
                      <td><b>{r.modal}</b></td>
                      <td>{r.max}</td>
                      <td>{r.arrival || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <small className="muted">{t.valuesNote}</small>
          </>
        )}
      </div>

      <div className="market-links">
        <a
          className="market-source-card"
          href="https://krama.karnataka.gov.in/reports/state"
          target="_blank"
          rel="noreferrer"
        >
          <span>🌾</span>
          <div>
            <b>Karnataka KRAMa</b>
            <p>{t.kramadesc}</p>
            <small>{t.openReport}</small>
          </div>
        </a>

        <a
          className="market-source-card"
          href="https://agmarknet.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          <span>🇮🇳</span>
          <div>
            <b>AGMARKNET</b>
            <p>{t.agmarknetdesc}</p>
            <small>{t.openPortal}</small>
          </div>
        </a>

        <a
          className="market-source-card"
          href="https://data.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          <span>▤</span>
          <div>
            <b>Open Government Data Platform</b>
            <p>{t.datadesc}</p>
            <small>{t.openData}</small>
          </div>
        </a>
      </div>

      <div className="panel-card">
        <h3>{t.compareTitle}</h3>

        <div className="compare-grid">
          <div>
            <b>{t.modalTitle}</b>
            <p>{t.modalDesc}</p>
          </div>

          <div>
            <b>{t.minmaxTitle}</b>
            <p>{t.minmaxDesc}</p>
          </div>

          <div>
            <b>{t.arrivalTitle}</b>
            <p>{t.arrivalDesc}</p>
          </div>

          <div>
            <b>{t.qualityTitle}</b>
            <p>{t.qualityDesc}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default MarketPage;
