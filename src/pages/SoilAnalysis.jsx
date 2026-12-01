
import React, { useState, useRef, useEffect } from "react";

import { Field } from "../components/Shared";

import {
  extractSoilReport,
  analyzeSoilReport,
  translateSoilReport
} from "../gemini";

// ========================================
// TRANSLATIONS
// ========================================

const translations = {
  en: {
    kicker: "SOIL TO CROP DECISIONS",
    title: "AI Soil Analysis",
    desc: "Understand your soil and discover suitable crops.",
    saved: "Browser-saved report",
    important: "Important:",
    notice: "KrishiConnect provides AI-assisted agricultural guidance, not laboratory testing. Uploaded reports are sent to Gemini for processing. Verify all extracted values and recommendations.",
    profile: "Farm and soil profile",
    profileDesc: "Provide your farm and soil information.",
    soilType: "Soil type",
    texture: "Soil texture",
    land: "Land size (acres)",
    location: "Farm location",
    season: "Season",
    water: "Water availability",
    previous: "Previous crop",
    soilValues: "Soil-test values",
    soilValuesDesc: "Upload a report or enter values manually using the specified units.",
    attach: "Upload soil test report",
    fileHelp: "PDF, JPG, PNG or WebP — Maximum 8 MB",
    extract: "Read report with AI",
    extracting: "Gemini is reading your soil report...",
    extracted: "Extraction completed. Verify the values below.",
    verify: "I have checked the extracted values and units against my soil report.",
    ph: "Soil pH",
    ec: "Electrical conductivity (dS/m)",
    organic: "Organic carbon (%)",
    nitrogen: "Nitrogen (kg/ha)",
    phosphorus: "Phosphorus (kg/ha)",
    potassium: "Potassium (kg/ha)",
    zinc: "Zinc (ppm)",
    rainfall: "Average annual rainfall (mm)",
    optional: "Optional",
    analyze: "Generate AI analysis",
    analyzing: "Gemini is analysing your soil...",
    reset: "Reset form",
    invalid: "Please enter valid soil measurements.",
    missing: "Enter at least one soil-test measurement.",
    confirm: "Please verify the extracted values first.",
    unread: "Read the selected report before analysing, or remove it to use manual entry.",
    resultSaved: "Soil analysis saved on this device.",
    report: "Soil Analysis Report",
    summary: "Overall soil assessment",
    measurements: "Soil-test measurements",
    nutrients: "Detailed nutrient assessment",
    crops: "Recommended crops",
    reason: "Why this crop?",
    caution: "Things to consider",
    improvements: "Soil improvement plan",
    limitations: "Limitations and precautions",
    disclaimer: "AI recommendations are preliminary. Confirm with a local agriculture expert before making farming decisions.",
    cropPlanner: "Open Crop Diary planner",
    savedReport: "Previously saved soil report",
    lastSaved: "Last saved",
    viewPrevious: "View previous assessment",
    oldReport: "This is an older report. Generate a new AI analysis.",
    failed: "Unable to complete the AI request. Please try again.",
    noValues: "No compatible soil measurements could be extracted. Enter them manually.",
    unknown: "Unknown",
    red: "Red soil",
    black: "Black cotton soil",
    laterite: "Laterite soil",
    alluvial: "Alluvial soil",
    sandySoil: "Sandy soil",
    claySoil: "Clay soil",
    sandy: "Sandy",
    sandyLoam: "Sandy loam",
    loam: "Loam",
    clayLoam: "Clay loam",
    clay: "Clay",
    kharif: "Kharif",
    rabi: "Rabi",
    summer: "Summer",
    perennial: "Perennial",
    good: "Good",
    moderate: "Moderate",
    limited: "Limited",
    rainfed: "Rainfed",
    remove: "Remove file",
    languageNote: "This saved report was generated in another language. Generate a new analysis to change its language."
  },

  kn: {
    kicker: "ಮಣ್ಣಿನಿಂದ ಬೆಳೆ ಆಯ್ಕೆಯವರೆಗೆ",
    title: "AI ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ",
    desc: "ನಿಮ್ಮ ಮಣ್ಣನ್ನು ತಿಳಿದು ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    saved: "ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ವರದಿ",
    important: "ಮುಖ್ಯ ಸೂಚನೆ:",
    notice: "ಕೃಷಿನೆಕ್ಟ್ AI ಆಧಾರಿತ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ. ಇದು ಪ್ರಯೋಗಾಲಯದ ಪರೀಕ್ಷೆಯಲ್ಲ. ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ವರದಿಯನ್ನು Gemini ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಮೌಲ್ಯಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    profile: "ಜಮೀನು ಮತ್ತು ಮಣ್ಣಿನ ವಿವರ",
    profileDesc: "ನಿಮ್ಮ ಜಮೀನು ಮತ್ತು ಮಣ್ಣಿನ ಮಾಹಿತಿ ನೀಡಿ.",
    soilType: "ಮಣ್ಣಿನ ವಿಧ",
    texture: "ಮಣ್ಣಿನ ರಚನೆ",
    land: "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",
    location: "ಜಮೀನಿನ ಸ್ಥಳ",
    season: "ಋತು",
    water: "ನೀರಿನ ಲಭ್ಯತೆ",
    previous: "ಹಿಂದಿನ ಬೆಳೆ",
    soilValues: "ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ಮೌಲ್ಯಗಳು",
    soilValuesDesc: "ವರದಿಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೂಚಿಸಿದ ಘಟಕಗಳಲ್ಲಿ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ.",
    attach: "ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    fileHelp: "PDF, JPG, PNG ಅಥವಾ WebP — ಗರಿಷ್ಠ 8 MB",
    extract: "AI ಮೂಲಕ ವರದಿ ಓದಿ",
    extracting: "Gemini ನಿಮ್ಮ ಮಣ್ಣಿನ ವರದಿಯನ್ನು ಓದುತ್ತಿದೆ...",
    extracted: "ವರದಿಯನ್ನು ಓದಲಾಗಿದೆ. ಕೆಳಗಿನ ಮೌಲ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    verify: "ಮಣ್ಣಿನ ವರದಿಯಲ್ಲಿರುವ ಮೌಲ್ಯಗಳು ಮತ್ತು ಘಟಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ.",
    ph: "ಮಣ್ಣಿನ pH",
    ec: "ವಿದ್ಯುತ್ ವಾಹಕತೆ (dS/m)",
    organic: "ಸಾವಯವ ಇಂಗಾಲ (%)",
    nitrogen: "ಸಾರಜನಕ (kg/ha)",
    phosphorus: "ರಂಜಕ (kg/ha)",
    potassium: "ಪೊಟ್ಯಾಶಿಯಂ (kg/ha)",
    zinc: "ಸತು (ppm)",
    rainfall: "ಸರಾಸರಿ ವಾರ್ಷಿಕ ಮಳೆ (mm)",
    optional: "ಐಚ್ಛಿಕ",
    analyze: "AI ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ",
    analyzing: "Gemini ನಿಮ್ಮ ಮಣ್ಣನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...",
    reset: "ಫಾರ್ಮ್ ಮರುಹೊಂದಿಸಿ",
    invalid: "ಸರಿಯಾದ ಮಣ್ಣಿನ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ.",
    missing: "ಕನಿಷ್ಠ ಒಂದು ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ.",
    confirm: "ಮೊದಲು ಮೌಲ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    unread: "ವಿಶ್ಲೇಷಣೆಗೆ ಮೊದಲು ವರದಿಯನ್ನು ಓದಿ ಅಥವಾ ಫೈಲ್ ತೆಗೆದುಹಾಕಿ.",
    resultSaved: "ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.",
    report: "ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣಾ ವರದಿ",
    summary: "ಮಣ್ಣಿನ ಒಟ್ಟಾರೆ ಸ್ಥಿತಿ",
    measurements: "ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ಮೌಲ್ಯಗಳು",
    nutrients: "ಪೋಷಕಾಂಶಗಳ ವಿವರವಾದ ವಿಶ್ಲೇಷಣೆ",
    crops: "ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
    reason: "ಈ ಬೆಳೆ ಏಕೆ ಸೂಕ್ತ?",
    caution: "ಗಮನಿಸಬೇಕಾದ ವಿಷಯಗಳು",
    improvements: "ಮಣ್ಣಿನ ಸುಧಾರಣಾ ಯೋಜನೆ",
    limitations: "ಮಿತಿಗಳು ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು",
    disclaimer: "AI ಸಲಹೆಗಳು ಪ್ರಾಥಮಿಕವಾಗಿವೆ. ಕೃಷಿ ನಿರ್ಧಾರಗಳ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    cropPlanner: "ಬೆಳೆ ಆರೋಗ್ಯ ಯೋಜನೆ ತೆರೆಯಿರಿ",
    savedReport: "ಹಿಂದೆ ಉಳಿಸಿದ ಮಣ್ಣಿನ ವರದಿ",
    lastSaved: "ಕೊನೆಯದಾಗಿ ಉಳಿಸಿದ ಸಮಯ",
    viewPrevious: "ಹಿಂದಿನ ವಿಶ್ಲೇಷಣೆ ನೋಡಿ",
    oldReport: "ಇದು ಹಳೆಯ ವರದಿ. ಹೊಸ AI ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.",
    failed: "AI ವಿನಂತಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    noValues: "ಸೂಕ್ತ ಮೌಲ್ಯಗಳನ್ನು ಪಡೆಯಲಾಗಲಿಲ್ಲ. ಕೈಯಾರೆ ನಮೂದಿಸಿ.",
    unknown: "ತಿಳಿದಿಲ್ಲ",
    red: "ಕೆಂಪು ಮಣ್ಣು",
    black: "ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು",
    laterite: "ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು",
    alluvial: "ಮೆಕ್ಕಲು ಮಣ್ಣು",
    sandySoil: "ಮರಳು ಮಣ್ಣು",
    claySoil: "ಜೇಡಿ ಮಣ್ಣು",
    sandy: "ಮರಳು",
    sandyLoam: "ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು",
    loam: "ಗೋಡು ಮಣ್ಣು",
    clayLoam: "ಜೇಡಿ ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು",
    clay: "ಜೇಡಿ",
    kharif: "ಮುಂಗಾರು",
    rabi: "ಹಿಂಗಾರು",
    summer: "ಬೇಸಿಗೆ",
    perennial: "ಬಹುವಾರ್ಷಿಕ",
    good: "ಉತ್ತಮ",
    moderate: "ಮಧ್ಯಮ",
    limited: "ಸೀಮಿತ",
    rainfed: "ಮಳೆ ಆಧಾರಿತ",
    remove: "ಫೈಲ್ ತೆಗೆದುಹಾಕಿ",
    languageNote: "ಈ ವರದಿ ಬೇರೆ ಭಾಷೆಯಲ್ಲಿದೆ. ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಲು ಹೊಸ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ."
  },

  hi: {
    kicker: "मिट्टी से फसल का चुनाव",
    title: "AI मिट्टी विश्लेषण",
    desc: "अपनी मिट्टी को समझें और उपयुक्त फसल चुनें।",
    saved: "ब्राउज़र में सुरक्षित रिपोर्ट",
    important: "महत्वपूर्ण:",
    notice: "KrishiConnect AI आधारित कृषि मार्गदर्शन देता है, प्रयोगशाला परीक्षण नहीं। अपलोड की गई रिपोर्ट Gemini को भेजी जाती है। सभी मान और सुझाव सत्यापित करें।",
    profile: "खेत और मिट्टी का विवरण",
    profileDesc: "अपने खेत और मिट्टी की जानकारी दें।",
    soilType: "मिट्टी का प्रकार",
    texture: "मिट्टी की बनावट",
    land: "जमीन का आकार (एकड़)",
    location: "खेत का स्थान",
    season: "मौसम",
    water: "पानी की उपलब्धता",
    previous: "पिछली फसल",
    soilValues: "मिट्टी परीक्षण के मान",
    soilValuesDesc: "रिपोर्ट अपलोड करें या निर्धारित इकाइयों में मान दर्ज करें।",
    attach: "मिट्टी परीक्षण रिपोर्ट अपलोड करें",
    fileHelp: "PDF, JPG, PNG या WebP — अधिकतम 8 MB",
    extract: "AI से रिपोर्ट पढ़ें",
    extracting: "Gemini आपकी मिट्टी की रिपोर्ट पढ़ रहा है...",
    extracted: "रिपोर्ट पढ़ ली गई है। नीचे दिए गए मान जाँचें।",
    verify: "मैंने रिपोर्ट के मान और इकाइयों की जाँच कर ली है।",
    ph: "मिट्टी का pH",
    ec: "विद्युत चालकता (dS/m)",
    organic: "जैविक कार्बन (%)",
    nitrogen: "नाइट्रोजन (kg/ha)",
    phosphorus: "फॉस्फोरस (kg/ha)",
    potassium: "पोटैशियम (kg/ha)",
    zinc: "जिंक (ppm)",
    rainfall: "औसत वार्षिक वर्षा (mm)",
    optional: "वैकल्पिक",
    analyze: "AI विश्लेषण प्राप्त करें",
    analyzing: "Gemini आपकी मिट्टी का विश्लेषण कर रहा है...",
    reset: "फ़ॉर्म रीसेट करें",
    invalid: "कृपया सही मिट्टी परीक्षण मान दर्ज करें।",
    missing: "कम से कम एक मिट्टी परीक्षण मान दर्ज करें।",
    confirm: "पहले निकाले गए मानों की जाँच करें।",
    unread: "विश्लेषण से पहले रिपोर्ट पढ़ें या फ़ाइल हटाएँ।",
    resultSaved: "मिट्टी विश्लेषण इस डिवाइस पर सुरक्षित है।",
    report: "मिट्टी विश्लेषण रिपोर्ट",
    summary: "मिट्टी की समग्र स्थिति",
    measurements: "मिट्टी परीक्षण के मान",
    nutrients: "पोषक तत्वों का विस्तृत विश्लेषण",
    crops: "अनुशंसित फसलें",
    reason: "यह फसल क्यों?",
    caution: "ध्यान देने योग्य बातें",
    improvements: "मिट्टी सुधार योजना",
    limitations: "सीमाएँ और सावधानियाँ",
    disclaimer: "AI सुझाव प्रारंभिक हैं। कृषि निर्णय लेने से पहले स्थानीय कृषि विशेषज्ञ से पुष्टि करें।",
    cropPlanner: "फसल स्वास्थ्य योजनाकार खोलें",
    savedReport: "पहले से सुरक्षित मिट्टी रिपोर्ट",
    lastSaved: "अंतिम बार सुरक्षित",
    viewPrevious: "पिछला विश्लेषण देखें",
    oldReport: "यह पुरानी रिपोर्ट है। नया AI विश्लेषण प्राप्त करें।",
    failed: "AI अनुरोध पूरा नहीं हुआ। फिर से प्रयास करें।",
    noValues: "उपयुक्त मान नहीं मिले। कृपया स्वयं दर्ज करें।",
    unknown: "अज्ञात",
    red: "लाल मिट्टी",
    black: "काली कपास मिट्टी",
    laterite: "लैटेराइट मिट्टी",
    alluvial: "जलोढ़ मिट्टी",
    sandySoil: "रेतीली मिट्टी",
    claySoil: "चिकनी मिट्टी",
    sandy: "रेतीली",
    sandyLoam: "रेतीली दोमट",
    loam: "दोमट",
    clayLoam: "चिकनी दोमट",
    clay: "चिकनी",
    kharif: "खरीफ",
    rabi: "रबी",
    summer: "गर्मी",
    perennial: "बारहमासी",
    good: "अच्छी",
    moderate: "मध्यम",
    limited: "सीमित",
    rainfed: "वर्षा आधारित",
    remove: "फ़ाइल हटाएँ",
    languageNote: "यह रिपोर्ट दूसरी भाषा में है। भाषा बदलने के लिए नया विश्लेषण प्राप्त करें।"
  }
};

// ========================================
// SOIL PARAMETERS
// ========================================

const soilParameters = [
  ["ph", "ph", 14],
  ["ec", "ec"],
  ["organic", "organic", 100],
  ["n", "nitrogen"],
  ["p", "phosphorus"],
  ["k", "potassium"],
  ["zinc", "zinc"]
];

// ========================================
// INITIAL FORM
// ========================================

function initialForm(farmer) {
  return {
    type: "Other / Unknown",
    texture: "Unknown",
    location: [
      farmer?.village,
      farmer?.district,
      farmer?.state
    ].filter(Boolean).join(", "),
    land: farmer?.land || "",
    season: "Unknown",
    water: farmer?.water || "Unknown",
    previous: "",
    ph: "",
    ec: "",
    organic: "",
    n: "",
    p: "",
    k: "",
    zinc: "",
    rainfall: ""
  };
}

// ========================================
// MAIN COMPONENT
// ========================================

function SoilPage({
  soil,
  setSoil,
  farmer,
  nav,
  notify,
  language = "en"
}) {
  const t = translations[language] || translations.en;
  const translationMessages = {
  en: {
    loading: "Translating your soil report...",
    failed: "Translation failed. Showing the original report.",
    retry: "Retry translation"
  },
  kn: {
    loading: "ನಿಮ್ಮ ಮಣ್ಣಿನ ವರದಿಯನ್ನು ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...",
    failed: "ಅನುವಾದ ವಿಫಲವಾಗಿದೆ. ಮೂಲ ವರದಿಯನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ"
  },
  hi: {
    loading: "आपकी मिट्टी की रिपोर्ट का अनुवाद हो रहा है...",
    failed: "अनुवाद असफल रहा। मूल रिपोर्ट दिखाई जा रही है।",
    retry: "फिर से प्रयास करें"
  }
};

const tm = translationMessages[language]
  || translationMessages.en;

  const fileRef = useRef(null);
  const resultRef = useRef(null);

  const [form, setForm] = useState(() => {
    const defaults = initialForm(farmer);

    return Object.fromEntries(
      Object.keys(defaults).map(key => [
        key,
        soil?.[key] ?? defaults[key]
      ])
    );
  });

  const [file, setFile] = useState(null);
  const [attachment, setAttachment] = useState(
    soil?.reportFileName || ""
  );

  const [report, setReport] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState([]);
  const [extracted, setExtracted] = useState(false);
  const [verified, setVerified] = useState(false);

const [translationResult, setTranslationResult] =
  useState(null);

const [translationError, setTranslationError] =
  useState("");

const [translationRetry, setTranslationRetry] =
  useState(0);

const needsTranslation = Boolean(
  report?.analysis &&
  report.analysisLanguage !== language
);

const translationKey = needsTranslation
  ? JSON.stringify({
      updated: report.updated,
      analysis: report.analysis,
      language
    })
  : "";

const translatedAnalysis =
  translationResult?.key === translationKey
    ? translationResult.analysis
    : null;

const displayedAnalysis =
  translatedAnalysis || report?.analysis;

const translationFailed =
  needsTranslation &&
  translationError === translationKey;

const translating =
  needsTranslation &&
  !translatedAnalysis &&
  !translationFailed;

useEffect(() => {
  if (!needsTranslation) return;

  let cancelled = false;

  setTranslationError("");

  const storageKey =
    "krishiconnect-soil-translations-v1";

  async function translateReport() {
    let cache = {};

    try {
      cache = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
      ) || {};
    } catch {
      cache = {};
    }

    if (cache[translationKey]) {
      if (!cancelled) {
        setTranslationResult({
          key: translationKey,
          analysis: cache[translationKey]
        });
      }

      return;
    }

    try {
      const translated = await translateSoilReport(
        report.analysis,
        language
      );

      if (cancelled) return;

      setTranslationResult({
        key: translationKey,
        analysis: translated
      });

      try {
        const latestCache = JSON.parse(
          localStorage.getItem(storageKey) || "{}"
        ) || {};

        latestCache[translationKey] = translated;

        const keys = Object.keys(latestCache);

        while (keys.length > 12) {
          delete latestCache[keys.shift()];
        }

        localStorage.setItem(
          storageKey,
          JSON.stringify(latestCache)
        );
      } catch (storageError) {
        console.warn(
          "Translation cache unavailable:",
          storageError
        );
      }

    } catch (err) {
      console.error(
        "Soil report translation failed:",
        err
      );

      if (!cancelled) {
        setTranslationError(translationKey);
      }
    }
  }

  translateReport();

  return () => {
    cancelled = true;
  };

}, [
  report,
  language,
  needsTranslation,
  translationKey,
  translationRetry
]);


  // ======================================
  // SELECT OPTIONS
  // ======================================

  const soilTypes = [
    ["Other / Unknown", t.unknown],
    ["Red soil", t.red],
    ["Black cotton soil", t.black],
    ["Laterite soil", t.laterite],
    ["Alluvial soil", t.alluvial],
    ["Sandy soil", t.sandySoil],
    ["Clay soil", t.claySoil]
  ];

  const textures = [
    ["Unknown", t.unknown],
    ["Sandy", t.sandy],
    ["Sandy loam", t.sandyLoam],
    ["Loam", t.loam],
    ["Clay loam", t.clayLoam],
    ["Clay", t.clay]
  ];

  const seasons = [
    ["Unknown", t.unknown],
    ["Kharif", t.kharif],
    ["Rabi", t.rabi],
    ["Summer", t.summer],
    ["Perennial", t.perennial]
  ];

  const waterOptions = [
    ["Unknown", t.unknown],
    ["Good", t.good],
    ["Moderate", t.moderate],
    ["Limited", t.limited],
    ["Rainfed", t.rainfed]
  ];

  // ======================================
  // FORM CHANGE
  // ======================================

  function change(event) {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setReport(null);
    setError("");

    if (
      extracted &&
      soilParameters.some(([key]) => key === name)
    ) {
      setVerified(false);
    }
  }

  // ======================================
  // SELECT SOIL REPORT
  // ======================================

  function selectFile(event) {
    const selectedFile = event.target.files?.[0] || null;

    setFile(selectedFile);
    setAttachment("");
    setExtracted(false);
    setVerified(false);
    setWarnings([]);
    setError("");
    setReport(null);
  }

  // ======================================
  // REMOVE FILE
  // ======================================

  function removeFile() {
    setFile(null);
    setAttachment("");
    setExtracted(false);
    setVerified(false);
    setWarnings([]);
    setError("");
    setReport(null);

    setForm(previous => {
      const updated = { ...previous };

      soilParameters.forEach(([key]) => {
        updated[key] = "";
      });

      return updated;
    });

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  // ======================================
  // EXTRACT REPORT USING GEMINI
  // ======================================

  async function extractReport() {
    if (!file || busy) return;

    setBusy("extract");
    setError("");
    setWarnings([]);
    setExtracted(false);
    setVerified(false);
    setAttachment("");
    setReport(null);

    try {
      const data = await extractSoilReport(
        file,
        language
      );

      const values = {};

      soilParameters.forEach(([key, label, max]) => {
        const value = data[key];

        const valid =
          typeof value === "number" &&
          Number.isFinite(value) &&
          value >= 0 &&
          (max === undefined || value <= max);

        values[key] = valid ? String(value) : "";
      });

      setForm(previous => ({
        ...previous,
        ...values
      }));

      const extractionWarnings = Array.isArray(
        data.warnings
      )
        ? data.warnings.filter(
            item => typeof item === "string"
          )
        : [];

      setWarnings(extractionWarnings);

      const hasValues = Object.values(values).some(
        value => value !== ""
      );

      if (!hasValues) {
        setError(t.noValues);
      }

      setAttachment(file.name);
      setExtracted(true);

    } catch (err) {
      console.error("Soil extraction failed:", err);
      setError(t.failed);
    } finally {
      setBusy("");
    }
  }

  // ======================================
  // GENERATE FINAL AI ANALYSIS
  // ======================================

  async function analyze(event) {
    event.preventDefault();

    if (busy) return;

    setError("");

    if (file && !extracted) {
      setError(t.unread);
      return;
    }

    if (extracted && !verified) {
      setError(t.confirm);
      return;
    }

    const hasMeasurement = soilParameters.some(
      ([key]) =>
        form[key] !== "" &&
        form[key] !== null &&
        form[key] !== undefined
    );

    if (!hasMeasurement) {
      setError(t.missing);
      return;
    }

    const invalid = soilParameters.some(
      ([key, label, max]) => {
        if (
          form[key] === "" ||
          form[key] === null ||
          form[key] === undefined
        ) {
          return false;
        }

        const value = Number(form[key]);

        return (
          !Number.isFinite(value) ||
          value < 0 ||
          (max !== undefined && value > max)
        );
      }
    );

    if (invalid) {
      setError(t.invalid);
      return;
    }

    setBusy("analyze");
    setReport(null);

    try {
      const analysis = await analyzeSoilReport(
        {
          ...form,

          units: {
            ph: "unitless",
            ec: "dS/m",
            organic: "%",
            n: "kg/ha",
            p: "kg/ha",
            k: "kg/ha",
            zinc: "ppm",
            rainfall: "mm/year",
            land: "acres"
          },

          extractionWarnings: warnings
        },
        language
      );

      const result = {
        ...form,
        reportFileName: attachment,
        analysis,
        analysisLanguage: language,

        // Compatibility with other existing pages
        notes: [analysis.summary],
        crops: analysis.crops.map(crop => crop.name),

        updated: new Date().toISOString()
      };

      setSoil(result);
      setReport(result);

      if (notify) {
        notify(t.resultSaved);
      }

      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });

    } catch (err) {
      console.error("Soil analysis failed:", err);
      setError(t.failed);
    } finally {
      setBusy("");
    }
  }

  // ======================================
  // RESET FORM
  // ======================================

  function resetForm() {
    setForm(initialForm(farmer));
    setFile(null);
    setAttachment("");
    setReport(null);
    setWarnings([]);
    setExtracted(false);
    setVerified(false);
    setError("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  // ======================================
  // VIEW SAVED REPORT
  // ======================================

  function viewPrevious() {
    if (soil?.analysis) {
      setReport(soil);
      setError("");
    } else {
      setError(t.oldReport);
    }
  }

  // ======================================
  // REUSABLE SELECT FIELD
  // ======================================

  function renderSelect(name, label, options) {
    return (
      <Field label={label}>
        <select
          name={name}
          value={form[name]}
          onChange={change}
        >
          {options.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </Field>
    );
  }

  // ======================================
  // MAIN INTERFACE
  // ======================================

  return (
    <>
  <div className="soil-hero">
  <div className="soil-hero-content">
    <span className="soil-hero-kicker">
      🌱 {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.saved}
    </span>
  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/soil-analysis.png`}
    alt=""
  />
</div>

      <div className="notice-card">
        <b>{t.important}</b> {t.notice}
      </div>

      <form
        className="panel-card form-panel"
        onSubmit={analyze}
      >
        <fieldset
          disabled={Boolean(busy)}
          style={{
            border: 0,
            padding: 0,
            minWidth: 0
          }}
        >

          {/* SECTION 1: FARM DETAILS */}

          <div className="form-section-title">
            <span>01</span>

            <div>
              <h3>{t.profile}</h3>
              <p>{t.profileDesc}</p>
            </div>
          </div>

          <div className="form-grid">

            <Field label={t.location}>
              <input
                name="location"
                value={form.location}
                onChange={change}
                placeholder={t.optional}
              />
            </Field>

            {renderSelect(
              "type",
              t.soilType,
              soilTypes
            )}

            {renderSelect(
              "texture",
              t.texture,
              textures
            )}

            <Field label={t.land}>
              <input
                name="land"
                type="number"
                min="0"
                step="any"
                value={form.land}
                onChange={change}
                placeholder={t.optional}
              />
            </Field>

            {renderSelect(
              "season",
              t.season,
              seasons
            )}

            {renderSelect(
              "water",
              t.water,
              waterOptions
            )}

            <Field label={t.previous}>
              <input
                name="previous"
                value={form.previous}
                onChange={change}
                placeholder={t.optional}
              />
            </Field>

            <Field label={t.rainfall}>
              <input
                name="rainfall"
                type="number"
                min="0"
                step="any"
                value={form.rainfall}
                onChange={change}
                placeholder={t.optional}
              />
            </Field>

          </div>

          {/* SECTION 2: SOIL REPORT */}

          <div className="form-section-title mt-4">
            <span>02</span>

            <div>
              <h3>{t.soilValues}</h3>
              <p>{t.soilValuesDesc}</p>
            </div>
          </div>

          <div className="panel-card mb-3">

            <label className="upload-control">

              <b>📄 {t.attach}</b>

              <input
                ref={fileRef}
                type="file"
                accept="application/pdf,image/jpeg,image/png,image/webp"
                onChange={selectFile}
              />

              <small>
                {file?.name ||
                  attachment ||
                  t.fileHelp}
              </small>

            </label>

            <div className="d-flex flex-wrap gap-2 mt-3">

              <button
                className="btn-primary"
                type="button"
                disabled={!file || Boolean(busy)}
                onClick={extractReport}
              >
                {busy === "extract"
                  ? t.extracting
                  : `✦ ${t.extract}`}
              </button>

              {(file || attachment) && (
                <button
                  className="btn-outline"
                  type="button"
                  onClick={removeFile}
                >
                  {t.remove}
                </button>
              )}

            </div>

            {extracted && (
              <div
                className="notice-card mt-3"
                role="status"
              >
                {t.extracted}
              </div>
            )}

            {warnings.length > 0 && (
              <div className="notice-card mt-3">
                {warnings.map((warning, index) => (
                  <p key={index}>
                    {warning}
                  </p>
                ))}
              </div>
            )}

          </div>

          {/* SOIL MEASUREMENT INPUTS */}

          <div className="form-grid">

            {soilParameters.map(
              ([key, label, max]) => (
                <Field
                  key={key}
                  label={t[label]}
                >
                  <input
                    name={key}
                    type="number"
                    min="0"
                    max={max}
                    step="any"
                    value={form[key]}
                    onChange={change}
                    placeholder={t.optional}
                  />
                </Field>
              )
            )}

          </div>

          {/* VERIFY EXTRACTED DATA */}

          {extracted && (
            <div className="notice-card mt-3">

              <label className="d-flex align-items-start gap-2">

                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={verified}
                  onChange={event =>
                    setVerified(event.target.checked)
                  }
                />

                <span>{t.verify}</span>

              </label>

            </div>
          )}

          {/* ACTION BUTTONS */}

          <div className="form-actions mt-4">

            <button
              className="btn-primary"
              type="submit"
              disabled={Boolean(busy)}
            >
              {busy === "analyze"
                ? t.analyzing
                : `✦ ${t.analyze}`}
            </button>

            <button
              className="btn-outline"
              type="button"
              onClick={resetForm}
            >
              {t.reset}
            </button>

          </div>

        </fieldset>
      </form>

      {/* LOADING INDICATOR */}

      {busy && (
        <div
          className="panel-card d-flex align-items-center gap-3"
          role="status"
        >
          <span
            className="spinner-border spinner-border-sm"
            aria-hidden="true"
          />

          <b>
            {busy === "extract"
              ? t.extracting
              : t.analyzing}
          </b>
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div
          className="notice-card"
          role="alert"
        >
          <b>{t.important}</b> {error}
        </div>
      )}

      {/* ==================================
          FINAL AI SOIL ANALYSIS REPORT
      ================================== */}

      {report?.analysis && (
        <section
        data-no-translate
        ref={resultRef}
        className="panel-card result-panel"
        style={{
        overflowWrap: "anywhere",
        scrollMarginTop: "100px"
        }}
        >

          {/* REPORT HEADER */}

          <div className="panel-head">
            <div>
              <span className="eyebrow">
                KRISHICONNECT AI
              </span>

              <h2>🌱 {t.report}</h2>

              <p className="muted">
                {new Date(
                  report.updated
                ).toLocaleString(
                  language === "kn"
                    ? "kn-IN"
                    : language === "hi"
                    ? "hi-IN"
                    : "en-IN"
                )}
              </p>
            </div>

            <span className="status-pill">
              Gemini AI
            </span>
          </div>

          
{translating && (
  <div
    className="notice-card mb-3 d-flex align-items-center gap-3"
    role="status"
  >
    <span
      className="spinner-border spinner-border-sm"
      aria-hidden="true"
    />
    <b>{tm.loading}</b>
  </div>
)}

{translationFailed && (
  <div className="notice-card mb-3" role="alert">
    <p>{tm.failed}</p>

    <button
      type="button"
      className="btn-outline"
      onClick={() => {
        setTranslationError("");
        setTranslationRetry(value => value + 1);
      }}
    >
      {tm.retry}
    </button>
  </div>
)}

          {/* FARM SUMMARY */}

          <div className="row g-3 mb-4">

            {[
              [t.soilType, report.type, soilTypes],
              [t.season, report.season, seasons],
              [t.water, report.water, waterOptions],
              [t.ph, report.ph]
            ].map(([label, value, options], index) => (
              <div
                key={index}
                className="col-6 col-lg-3"
              >
                <div className="panel-card h-100">
                  <p className="muted mb-1">
                    {label}
                  </p>

                  <h4 className="mb-0">
                    {options
                      ? options.find(
                          ([key]) => key === value
                        )?.[1] || t.unknown
                      : value === "" || value == null
                      ? t.unknown
                      : value}
                  </h4>
                </div>
              </div>
            ))}

          </div>

          {/* OVERALL SOIL CONDITION */}

          <div className="panel-card mb-4">
            <h3>📋 {t.summary}</h3>

            <p
              style={{
                lineHeight: 1.8,
                whiteSpace: "pre-wrap"
              }}
            >
              {displayedAnalysis.summary}
            </p>
          </div>

          {/* ACTUAL MEASUREMENTS */}

          <h3 className="mb-3">
            {t.measurements}
          </h3>

          <div className="table-responsive mb-4">

            <table
              className="market-table"
              style={{ width: "100%" }}
            >
              <tbody>
                {soilParameters.map(
                  ([key, label]) => (
                    <tr key={key}>
                      <th scope="row">
                        {t[label]}
                      </th>

                      <td>
                        {report[key] === "" ||
                        report[key] == null
                          ? t.unknown
                          : report[key]}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>

          </div>

          {/* DETAILED NUTRIENT ANALYSIS */}

          <h3 className="mb-3">
            🧪 {t.nutrients}
          </h3>

          <div className="row g-3 mb-4">

            {displayedAnalysis.nutrients.map(
              (item, index) => (
                <div
                  className="col-12 col-md-6"
                  key={index}
                >
                  <div className="panel-card h-100">

                    <h4>
                      {item.parameter}
                    </h4>

                    <p
                      className="mb-0"
                      style={{ lineHeight: 1.7 }}
                    >
                      {item.assessment}
                    </p>

                  </div>
                </div>
              )
            )}

          </div>

          {/* RANKED CROP RECOMMENDATIONS */}

          <h3 className="mb-3">
            🌾 {t.crops}
          </h3>

          {displayedAnalysis.crops.map(
            (crop, index) => (
              <div
                className="panel-card mb-3"
                key={index}
              >

                <div className="d-flex align-items-center gap-3 mb-3">

                  <span
                    style={{
                      width: 42,
                      height: 42,
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 12,
                      background: "var(--green-soft)",
                      color: "var(--green)",
                      fontWeight: 800,
                      fontSize: 20
                    }}
                  >
                    {index + 1}
                  </span>

                  <h3 className="mb-0">
                    {crop.name}
                  </h3>

                </div>

                <b>{t.reason}</b>

                <p className="mt-1">
                  {crop.reason}
                </p>

                <div className="notice-card">

                  <b>{t.caution}</b>

                  <p className="mb-0 mt-1">
                    {crop.caution}
                  </p>

                </div>

              </div>
            )
          )}

          {/* SOIL IMPROVEMENT PLAN */}

          <div className="panel-card mt-4 mb-3">

            <h3>🌿 {t.improvements}</h3>

            <ul className="result-list">
              {displayedAnalysis.improvements.map(
                (item, index) => (
                  <li
                    key={index}
                    style={{
                      marginBottom: 10,
                      lineHeight: 1.7
                    }}
                  >
                    {item}
                  </li>
                )
              )}
            </ul>

          </div>

          {/* LIMITATIONS */}

          <div className="panel-card mb-3">

            <h3>⚠ {t.limitations}</h3>

            <ul className="result-list">
              {displayedAnalysis.limitations.map(
                (item, index) => (
                  <li
                    key={index}
                    style={{
                      marginBottom: 10,
                      lineHeight: 1.7
                    }}
                  >
                    {item}
                  </li>
                )
              )}
            </ul>

          </div>

          <div className="notice-card mb-3">
            {t.disclaimer}
          </div>

          <button
            className="btn-primary"
            type="button"
            onClick={() => nav("crops")}
          >
            {t.cropPlanner} →
          </button>

        </section>
      )}

      {/* PREVIOUSLY SAVED REPORT */}

      {soil && !report && !busy && (
        <div className="panel-card">

          <h3>{t.savedReport}</h3>

          {soil.updated && (
            <p className="muted">
              {t.lastSaved}:{" "}
              {new Date(
                soil.updated
              ).toLocaleString(
                language === "kn"
                  ? "kn-IN"
                  : language === "hi"
                  ? "hi-IN"
                  : "en-IN"
              )}
            </p>
          )}

          <button
            className="btn-outline"
            type="button"
            onClick={viewPrevious}
          >
            {t.viewPrevious}
          </button>

        </div>
      )}
    </>
  );
}

export default SoilPage;
