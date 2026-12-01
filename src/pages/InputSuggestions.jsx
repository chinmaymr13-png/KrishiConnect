
import React, { useState } from 'react';
import { Stat, Field } from '../components/Shared';

const inputReference = {
  rice: {
    seed: 25, seedUnit: 'kg',
    seedExamples: ['MTU 1010', 'BPT 5204', 'IR 64'],
    fertilizer: 100, fertilizerUnit: 'kg',
    fertilizerExamples: ['DAP', 'Urea', 'NPK formulation based on soil test']
  },
  ragi: {
    seed: 8, seedUnit: 'kg',
    seedExamples: ['GPU 28', 'ML 365', 'KMR 301'],
    fertilizer: 50, fertilizerUnit: 'kg',
    fertilizerExamples: ['19-19-19', 'DAP', 'Potash, if soil test indicates need']
  },
  maize: {
    seed: 8, seedUnit: 'kg',
    seedExamples: ['Pioneer 3396', 'NK 6240', 'Dekalb 9108'],
    fertilizer: 90, fertilizerUnit: 'kg',
    fertilizerExamples: ['Urea', 'DAP', 'MOP, according to soil test']
  },
  jowar: {
    seed: 4, seedUnit: 'kg',
    seedExamples: ['CSV 27', 'CSH 16', 'M 35-1'],
    fertilizer: 40, fertilizerUnit: 'kg',
    fertilizerExamples: ['DAP', 'Urea', 'NPK formulation based on soil test']
  },
  groundnut: {
    seed: 60, seedUnit: 'kg',
    seedExamples: ['JL 24', 'TMV 2', 'GPBD 4'],
    fertilizer: 75, fertilizerUnit: 'kg',
    fertilizerExamples: ['Gypsum', 'DAP', 'SSP, based on local recommendation']
  },
  sugarcane: {
    seed: 3500, seedUnit: 'sets',
    seedExamples: ['Co 86032', 'CoC 671', 'Co 94012'],
    fertilizer: 150, fertilizerUnit: 'kg',
    fertilizerExamples: ['Urea', 'MOP', 'DAP, according to soil test']
  },
  cotton: {
    seed: 1, seedUnit: 'packets',
    seedExamples: ['Check currently notified, locally suitable varieties'],
    fertilizer: 100, fertilizerUnit: 'kg',
    fertilizerExamples: ['Cotton-specific NPK', 'Urea', 'DAP, based on soil test']
  },
  banana: {
    seed: 700, seedUnit: 'plants',
    seedExamples: ['Grand Naine', 'Robusta', 'Rasthali'],
    fertilizer: 120, fertilizerUnit: 'kg',
    fertilizerExamples: ['Urea', 'MOP', 'Water-soluble NPK, as advised locally']
  },
  coconut: {
    seed: 70, seedUnit: 'seedlings',
    seedExamples: ['Tiptur Tall', 'Chowghat Orange Dwarf', 'Malayan Green Dwarf'],
    fertilizer: 175, fertilizerUnit: 'kg',
    fertilizerExamples: ['Coconut mixture', 'Urea', 'MOP, based on palm age and soil test']
  },
  coffee: {
    seed: 600, seedUnit: 'saplings',
    seedExamples: ['Selection 9', 'Selection 795', 'Chandragiri'],
    fertilizer: 100, fertilizerUnit: 'kg',
    fertilizerExamples: ['Coffee-specific nutrient mixture', 'Urea', 'Rock phosphate, if advised']
  },
  tomato: {
    seed: 0.1, seedUnit: 'kg',
    seedExamples: ['Arka Rakshak', 'Arka Samrat', 'NS 4266'],
    fertilizer: 90, fertilizerUnit: 'kg',
    fertilizerExamples: ['Calcium nitrate', '19-19-19', 'MOP, based on soil test']
  }
};

const translations = {
  en: {
    kicker: 'FARM INPUT PLANNING',
    title: 'Plan the inputs for your field',
    desc: 'Estimate seed requirements and review input categories for the selected crop and land area.',
    status: 'Local reference calculator',
    warningTitle: 'Read before using estimates:',
    warning: "KrishiConnect's source contains per-acre reference rates, but they are not verified for every variety, sowing method, soil or season. These calculations are planning references only. Confirm seed rate and fertilizer recommendations with your soil-test report, seed supplier and local KVK. This tool does not calculate pesticide dose or recommend a chemical.",
    calculator: 'INPUT CALCULATOR',
    farmDetails: 'Farm and crop details',
    crop: 'Crop',
    land: 'Land area',
    areaUnit: 'Area unit',
    season: 'Season',
    water: 'Water availability',
    acres: 'Acres',
    hectares: 'Hectares',
    kharif: 'Kharif',
    rabi: 'Rabi',
    summer: 'Summer',
    perennial: 'Perennial',
    good: 'Good',
    moderate: 'Moderate',
    limited: 'Limited',
    rainfed: 'Rainfed',
    calculate: 'Calculate input estimate →',
    covers: 'WHAT THIS MODULE COVERS',
    categories: 'Input categories',
    seeds: 'Seeds / planting material',
    seedsDesc: 'Reference quantity and example varieties for the selected crop.',
    fertilizers: 'Fertilizers',
    fertilizerDesc: 'Reference total only; nutrient split and application timing must follow a soil-test-based recommendation.',
    protection: 'Crop protection',
    protectionDesc: 'Identify the pest or disease first. Use only currently registered products and label directions for the exact crop and pest.',
    estimate: 'PLANNING ESTIMATE',
    referenceOnly: 'Reference only',
    seedReference: 'Seed reference',
    fertilizerReference: 'Fertilizer reference',
    sourceRate: 'Source rate',
    perAcre: '/acre',
    plantingExamples: 'Example planting material',
    discuss: 'Input categories to discuss locally',
    pesticideWarning: 'No pesticide quantity or product is generated. Chemical selection depends on verified pest identification, crop registration, label dose, pre-harvest interval and local regulations.',
    saved: 'SAVED ESTIMATES',
    history: 'Input planning history',
    invalidLand: 'Enter a valid land area greater than zero.',
    savedMessage: 'Input planning estimate saved locally.',
    dateLocale: 'en-IN',
    crops: {
      rice: 'Rice', ragi: 'Ragi', maize: 'Maize', jowar: 'Jowar',
      groundnut: 'Groundnut', sugarcane: 'Sugarcane', cotton: 'Cotton',
      banana: 'Banana', coconut: 'Coconut', coffee: 'Coffee', tomato: 'Tomato'
    },
    units: {
      kg: 'kg', sets: 'sets', packets: 'packets',
      plants: 'plants', seedlings: 'seedlings', saplings: 'saplings'
    }
  },

  kn: {
    kicker: 'ಕೃಷಿ ಪರಿಕರಗಳ ಯೋಜನೆ',
    title: 'ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಬೇಕಾದ ಪರಿಕರಗಳನ್ನು ಯೋಜಿಸಿ',
    desc: 'ಆಯ್ಕೆ ಮಾಡಿದ ಬೆಳೆ ಮತ್ತು ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಬೇಕಾದ ಬೀಜದ ಪ್ರಮಾಣವನ್ನು ಅಂದಾಜಿಸಿ ಮತ್ತು ಕೃಷಿ ಪರಿಕರಗಳ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    status: 'ಸ್ಥಳೀಯ ಉಲ್ಲೇಖ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    warningTitle: 'ಅಂದಾಜು ಬಳಸುವ ಮೊದಲು ಓದಿ:',
    warning: 'KrishiConnect ನಲ್ಲಿ ಪ್ರತಿ ಎಕರೆಗೆ ಉಲ್ಲೇಖ ದರಗಳನ್ನು ನೀಡಲಾಗಿದೆ. ಆದರೆ ಅವು ಪ್ರತಿಯೊಂದು ತಳಿ, ಬಿತ್ತನೆ ವಿಧಾನ, ಮಣ್ಣು ಅಥವಾ ಋತುವಿಗೆ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ. ಈ ಲೆಕ್ಕಾಚಾರಗಳು ಯೋಜನೆಗಾಗಿ ಮಾತ್ರ. ಬೀಜದ ಪ್ರಮಾಣ ಮತ್ತು ಗೊಬ್ಬರದ ಸಲಹೆಯನ್ನು ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿ, ಬೀಜ ಪೂರೈಕೆದಾರರು ಮತ್ತು ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದೊಂದಿಗೆ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ. ಈ ಸಾಧನವು ಕೀಟನಾಶಕದ ಪ್ರಮಾಣವನ್ನು ಲೆಕ್ಕಿಸುವುದಿಲ್ಲ ಅಥವಾ ರಾಸಾಯನಿಕವನ್ನು ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ.',
    calculator: 'ಕೃಷಿ ಪರಿಕರಗಳ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    farmDetails: 'ಜಮೀನು ಮತ್ತು ಬೆಳೆ ವಿವರಗಳು',
    crop: 'ಬೆಳೆ',
    land: 'ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ',
    areaUnit: 'ವಿಸ್ತೀರ್ಣದ ಘಟಕ',
    season: 'ಋತು',
    water: 'ನೀರಿನ ಲಭ್ಯತೆ',
    acres: 'ಎಕರೆಗಳು',
    hectares: 'ಹೆಕ್ಟೇರ್‌ಗಳು',
    kharif: 'ಮುಂಗಾರು',
    rabi: 'ಹಿಂಗಾರು',
    summer: 'ಬೇಸಿಗೆ',
    perennial: 'ಬಹುವಾರ್ಷಿಕ',
    good: 'ಉತ್ತಮ',
    moderate: 'ಮಧ್ಯಮ',
    limited: 'ಸೀಮಿತ',
    rainfed: 'ಮಳೆ ಆಧಾರಿತ',
    calculate: 'ಪರಿಕರಗಳ ಅಂದಾಜು ಲೆಕ್ಕಿಸಿ →',
    covers: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಮಾಹಿತಿ',
    categories: 'ಕೃಷಿ ಪರಿಕರಗಳ ವಿಭಾಗಗಳು',
    seeds: 'ಬೀಜಗಳು / ನಾಟಿ ಸಾಮಗ್ರಿ',
    seedsDesc: 'ಆಯ್ಕೆ ಮಾಡಿದ ಬೆಳೆಗೆ ಬೇಕಾದ ಉಲ್ಲೇಖ ಪ್ರಮಾಣ ಮತ್ತು ಉದಾಹರಣೆ ತಳಿಗಳು.',
    fertilizers: 'ಗೊಬ್ಬರಗಳು',
    fertilizerDesc: 'ಇದು ಒಟ್ಟು ಉಲ್ಲೇಖ ಪ್ರಮಾಣ ಮಾತ್ರ. ಪೋಷಕಾಂಶಗಳ ಹಂಚಿಕೆ ಮತ್ತು ಹಾಕುವ ಸಮಯವು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಆಧಾರಿತ ಸಲಹೆಯಂತೆ ಇರಬೇಕು.',
    protection: 'ಬೆಳೆ ರಕ್ಷಣೆ',
    protectionDesc: 'ಮೊದಲು ಕೀಟ ಅಥವಾ ರೋಗವನ್ನು ಗುರುತಿಸಿ. ಆ ಬೆಳೆ ಮತ್ತು ಕೀಟಕ್ಕೆ ನೋಂದಾಯಿತ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾತ್ರ ಲೇಬಲ್ ಸೂಚನೆಗಳಂತೆ ಬಳಸಿ.',
    estimate: 'ಯೋಜನಾ ಅಂದಾಜು',
    referenceOnly: 'ಉಲ್ಲೇಖಕ್ಕಾಗಿ ಮಾತ್ರ',
    seedReference: 'ಬೀಜದ ಉಲ್ಲೇಖ ಪ್ರಮಾಣ',
    fertilizerReference: 'ಗೊಬ್ಬರದ ಉಲ್ಲೇಖ ಪ್ರಮಾಣ',
    sourceRate: 'ಮೂಲ ಉಲ್ಲೇಖ ದರ',
    perAcre: '/ಎಕರೆಗೆ',
    plantingExamples: 'ಉದಾಹರಣೆ ನಾಟಿ ಸಾಮಗ್ರಿ',
    discuss: 'ಸ್ಥಳೀಯವಾಗಿ ಚರ್ಚಿಸಬೇಕಾದ ಪರಿಕರಗಳು',
    pesticideWarning: 'ಯಾವುದೇ ಕೀಟನಾಶಕದ ಪ್ರಮಾಣ ಅಥವಾ ಉತ್ಪನ್ನವನ್ನು ಇಲ್ಲಿ ನೀಡಲಾಗುವುದಿಲ್ಲ. ರಾಸಾಯನಿಕದ ಆಯ್ಕೆಯು ಕೀಟದ ಸರಿಯಾದ ಗುರುತಿಸುವಿಕೆ, ಬೆಳೆಗೆ ಅದರ ನೋಂದಣಿ, ಲೇಬಲ್ ಪ್ರಮಾಣ, ಕೊಯ್ಲಿಗೆ ಮುನ್ನದ ಅವಧಿ ಮತ್ತು ಸ್ಥಳೀಯ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.',
    saved: 'ಉಳಿಸಿದ ಅಂದಾಜುಗಳು',
    history: 'ಪರಿಕರ ಯೋಜನೆಯ ಇತಿಹಾಸ',
    invalidLand: 'ಶೂನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಸರಿಯಾದ ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿ.',
    savedMessage: 'ಪರಿಕರಗಳ ಯೋಜನಾ ಅಂದಾಜನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
    dateLocale: 'kn-IN',
    crops: {
      rice: 'ಭತ್ತ', ragi: 'ರಾಗಿ', maize: 'ಮೆಕ್ಕೆಜೋಳ', jowar: 'ಜೋಳ',
      groundnut: 'ಕಡಲೆಕಾಯಿ', sugarcane: 'ಕಬ್ಬು', cotton: 'ಹತ್ತಿ',
      banana: 'ಬಾಳೆ', coconut: 'ತೆಂಗು', coffee: 'ಕಾಫಿ', tomato: 'ಟೊಮೇಟೊ'
    },
    units: {
      kg: 'ಕೆ.ಜಿ.', sets: 'ಕಬ್ಬಿನ ತುಂಡುಗಳು', packets: 'ಪ್ಯಾಕೆಟ್‌ಗಳು',
      plants: 'ಗಿಡಗಳು', seedlings: 'ಸಸಿಗಳು', saplings: 'ಗಿಡಗಳು'
    }
  },

  hi: {
    kicker: 'कृषि इनपुट योजना',
    title: 'अपने खेत के लिए कृषि सामग्री की योजना बनाएं',
    desc: 'चुनी गई फसल और खेत के क्षेत्रफल के अनुसार बीज की आवश्यकता का अनुमान लगाएं और कृषि सामग्री की जानकारी देखें।',
    status: 'स्थानीय संदर्भ कैलकुलेटर',
    warningTitle: 'अनुमान इस्तेमाल करने से पहले पढ़ें:',
    warning: 'KrishiConnect में प्रति एकड़ संदर्भ दरें दी गई हैं, लेकिन ये हर किस्म, बुवाई विधि, मिट्टी या मौसम के लिए सत्यापित नहीं हैं। ये गणनाएं केवल योजना बनाने के लिए हैं। बीज दर और उर्वरक की सलाह की पुष्टि अपनी मिट्टी जांच रिपोर्ट, बीज विक्रेता और स्थानीय कृषि विज्ञान केंद्र से करें। यह टूल कीटनाशक की मात्रा की गणना या किसी रसायन की सिफारिश नहीं करता है।',
    calculator: 'कृषि इनपुट कैलकुलेटर',
    farmDetails: 'खेत और फसल का विवरण',
    crop: 'फसल',
    land: 'खेत का क्षेत्रफल',
    areaUnit: 'क्षेत्रफल की इकाई',
    season: 'मौसम',
    water: 'पानी की उपलब्धता',
    acres: 'एकड़',
    hectares: 'हेक्टेयर',
    kharif: 'खरीफ',
    rabi: 'रबी',
    summer: 'गर्मी',
    perennial: 'बारहमासी',
    good: 'अच्छी',
    moderate: 'मध्यम',
    limited: 'सीमित',
    rainfed: 'वर्षा आधारित',
    calculate: 'इनपुट का अनुमान लगाएं →',
    covers: 'इस मॉड्यूल में क्या शामिल है',
    categories: 'कृषि इनपुट श्रेणियां',
    seeds: 'बीज / रोपण सामग्री',
    seedsDesc: 'चुनी गई फसल के लिए संदर्भ मात्रा और उदाहरण किस्में।',
    fertilizers: 'उर्वरक',
    fertilizerDesc: 'केवल कुल संदर्भ मात्रा। पोषक तत्वों का अनुपात और डालने का समय मिट्टी जांच आधारित सलाह के अनुसार होना चाहिए।',
    protection: 'फसल सुरक्षा',
    protectionDesc: 'पहले कीट या रोग की पहचान करें। केवल उस फसल और कीट के लिए वर्तमान में पंजीकृत उत्पादों का लेबल निर्देशों के अनुसार उपयोग करें।',
    estimate: 'योजना अनुमान',
    referenceOnly: 'केवल संदर्भ के लिए',
    seedReference: 'बीज का संदर्भ',
    fertilizerReference: 'उर्वरक का संदर्भ',
    sourceRate: 'स्रोत दर',
    perAcre: '/एकड़',
    plantingExamples: 'रोपण सामग्री के उदाहरण',
    discuss: 'स्थानीय स्तर पर चर्चा करने योग्य सामग्री',
    pesticideWarning: 'यहां कीटनाशक की मात्रा या उत्पाद नहीं बताया जाता है। रसायन का चयन कीट की सही पहचान, फसल के लिए पंजीकरण, लेबल पर दी गई मात्रा, कटाई से पहले की प्रतीक्षा अवधि और स्थानीय नियमों पर निर्भर करता है।',
    saved: 'सहेजे गए अनुमान',
    history: 'इनपुट योजना का इतिहास',
    invalidLand: 'शून्य से अधिक सही खेत का क्षेत्रफल दर्ज करें।',
    savedMessage: 'इनपुट योजना का अनुमान स्थानीय रूप से सहेजा गया।',
    dateLocale: 'hi-IN',
    crops: {
      rice: 'धान', ragi: 'रागी', maize: 'मक्का', jowar: 'ज्वार',
      groundnut: 'मूंगफली', sugarcane: 'गन्ना', cotton: 'कपास',
      banana: 'केला', coconut: 'नारियल', coffee: 'कॉफी', tomato: 'टमाटर'
    },
    units: {
      kg: 'किलोग्राम', sets: 'गन्ने के टुकड़े', packets: 'पैकेट',
      plants: 'पौधे', seedlings: 'पौधे', saplings: 'पौधे'
    }
  }
};

function InputSuggestions({ farmer, inputPlans, setInputPlans, notify, language = 'en' }) {
  const t = translations[language] || translations.en;

  const [crop, setCrop] = useState('rice');
  const [land, setLand] = useState(farmer.land || '1');
  const [unit, setUnit] = useState('acres');
  const [season, setSeason] = useState('Kharif');
  const [water, setWater] = useState(farmer.water || 'Moderate');
  const [result, setResult] = useState(null);

  const formatCrop = (key) => t.crops[key] || key;
  const formatUnit = (key) => t.units[key] || key;

  const calculate = (e) => {
    e.preventDefault();

    const acres = Number(land) * (unit === 'hectares' ? 2.47105 : 1);

    if (!Number.isFinite(acres) || acres <= 0) {
      notify(t.invalidLand);
      return;
    }

    const ref = inputReference[crop];

    const r = {
      id: Date.now(),
      crop,
      land: Number(land),
      unit,
      acres,
      season,
      water,
      seedQty: Number((ref.seed * acres).toFixed(2)),
      seedUnit: ref.seedUnit,
      seedExamples: ref.seedExamples,
      fertilizerQty: Number((ref.fertilizer * acres).toFixed(1)),
      fertilizerUnit: ref.fertilizerUnit,
      fertilizerExamples: ref.fertilizerExamples,
      created: new Date().toISOString()
    };

    setResult(r);
    setInputPlans([r, ...inputPlans]);
    notify(t.savedMessage);
  };

  return (
    <>
      <div className="soil-hero">
  <div className="soil-hero-content">

    <span className="soil-hero-kicker">
      🧺 {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.status}
    </span>

  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/input-suggestion.png`}
    alt=""
  />
</div>
      <div className="notice-card warning">
        <b>{t.warningTitle}</b> {t.warning}
      </div>

      <div className="two-col">
        <form className="panel-card" onSubmit={calculate}>
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.calculator}</span>
              <h3>{t.farmDetails}</h3>
            </div>
            <span className="panel-icon">🧺</span>
          </div>

          <div className="form-grid">
            <Field label={t.crop}>
              <select value={crop} onChange={e => setCrop(e.target.value)}>
                {Object.keys(inputReference).map(k => (
                  <option value={k} key={k}>{formatCrop(k)}</option>
                ))}
              </select>
            </Field>

            <Field label={t.land}>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={land}
                onChange={e => setLand(e.target.value)}
                required
              />
            </Field>

            <Field label={t.areaUnit}>
              <select value={unit} onChange={e => setUnit(e.target.value)}>
                <option value="acres">{t.acres}</option>
                <option value="hectares">{t.hectares}</option>
              </select>
            </Field>

            <Field label={t.season}>
              <select value={season} onChange={e => setSeason(e.target.value)}>
                <option value="Kharif">{t.kharif}</option>
                <option value="Rabi">{t.rabi}</option>
                <option value="Summer">{t.summer}</option>
                <option value="Perennial">{t.perennial}</option>
              </select>
            </Field>

            <Field label={t.water}>
              <select value={water} onChange={e => setWater(e.target.value)}>
                <option value="Good">{t.good}</option>
                <option value="Moderate">{t.moderate}</option>
                <option value="Limited">{t.limited}</option>
                <option value="Rainfed">{t.rainfed}</option>
              </select>
            </Field>
          </div>

          <button className="btn-primary w-100 mt-3">
            {t.calculate}
          </button>
        </form>

        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.covers}</span>
              <h3>{t.categories}</h3>
            </div>
          </div>

          <div className="input-category">
            <b>🌱 {t.seeds}</b>
            <p>{t.seedsDesc}</p>
          </div>

          <div className="input-category">
            <b>🧪 {t.fertilizers}</b>
            <p>{t.fertilizerDesc}</p>
          </div>

          <div className="input-category">
            <b>🛡️ {t.protection}</b>
            <p>{t.protectionDesc}</p>
          </div>
        </div>
      </div>

      {result && (
        <div className="panel-card result-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.estimate}</span>
              <h3>
                {formatCrop(result.crop)} · {result.land}{' '}
                {result.unit === 'acres' ? t.acres : t.hectares}
              </h3>
            </div>
            <span className="status-pill">{t.referenceOnly}</span>
          </div>

          <div className="stats-grid input-stats">
            <Stat
              icon="🌱"
              label={t.seedReference}
              value={`${result.seedQty} ${formatUnit(result.seedUnit)}`}
              sub={`${t.sourceRate}: ${inputReference[result.crop].seed} ${formatUnit(result.seedUnit)}${t.perAcre}`}
              tone="green"
            />

            <Stat
              icon="🧪"
              label={t.fertilizerReference}
              value={`${result.fertilizerQty} ${formatUnit(result.fertilizerUnit)}`}
              sub={`${t.sourceRate}: ${inputReference[result.crop].fertilizer} ${formatUnit(result.fertilizerUnit)}${t.perAcre}`}
              tone="gold"
            />
          </div>

          <h4>{t.plantingExamples}</h4>
          <div className="tag-row">
            {result.seedExamples.map(x => (
              <span className="tag" key={x}>{x}</span>
            ))}
          </div>

          <h4 className="mt-3">{t.discuss}</h4>
          <div className="tag-row">
            {result.fertilizerExamples.map(x => (
              <span className="tag" key={x}>{x}</span>
            ))}
          </div>

          <p className="notice-inline">{t.pesticideWarning}</p>
        </div>
      )}

      {inputPlans.length > 0 && (
        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.saved}</span>
              <h3>{t.history}</h3>
            </div>
            <span className="count-pill">{inputPlans.length}</span>
          </div>

          {inputPlans.slice(0, 8).map(p => (
            <div className="activity-row" key={p.id}>
              <span className="activity-bullet" />
              <div>
                <b>
                  {formatCrop(p.crop)} · {p.seedQty}{' '}
                  {formatUnit(p.seedUnit)} {t.seedReference.toLowerCase()}
                </b>
                <p>
                  {p.land} {p.unit === 'acres' ? t.acres : t.hectares}
                  {' · '}
                  {new Date(p.created).toLocaleDateString(t.dateLocale)}
                </p>
              </div>

              <button
                type="button"
                className="mini-delete"
                onClick={() => setInputPlans(inputPlans.filter(x => x.id !== p.id))}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default InputSuggestions;
