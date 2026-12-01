
import React, {
  useState,
  useEffect,
  useRef
} from "react";

import {Field} from "../components/Shared";

import {
  diagnoseCropDisease,
  translateDiseaseReport
} from "../gemini";


// ========================================
// LANGUAGE TRANSLATIONS
// ========================================

const translations = {
  en: {
    kicker: "AI-POWERED CROP PROTECTION",
    title: "Disease Diagnosis",
    desc: "Upload a crop photograph and get AI-powered crop health insights.",
    status: "AI Vision Analysis",
    important: "Important:",
    limitation: "AI findings are preliminary. Confirm suspected diseases with a KVK or agricultural expert before applying treatments.",
    newCase: "NEW DIAGNOSIS",
    describe: "Tell us about your crop",
    crop: "Crop name",
    cropPlaceholder: "e.g. Tomato, Paddy, Arecanut",
    stage: "Growth stage",
    district: "District / Location",
    districtPlaceholder: "Enter your district",
    symptoms: "Visible symptoms (optional with photo)",
    observations: "Additional observations",
    observationsPlaceholder: "Describe when the problem started and whether it is spreading...",
    attach: "Upload crop photograph",
    camera: "Take a photograph",
    photoNote: "JPG, PNG or WebP · Maximum 5 MB",
    privacy: "Your photograph and crop details will be sent to Gemini for analysis.",
    selected: "Selected:",
    remove: "Remove photograph",
    checklist: "PHOTO GUIDE",
    observe: "Get a better diagnosis",
    checklistItems: [
      "Take photographs in good daylight.",
      "Focus clearly on the affected plant part.",
      "Include visible spots, insects or damaged leaves.",
      "Avoid blurry photographs and unnecessary backgrounds."
    ],
    expertNote: "A clear photograph and accurate crop details help AI assess the problem.",
    create: "Analyse crop with AI →",
    reset: "Reset",
    analysing: "AI is analysing your crop...",
    analysingNote: "Examining symptoms and preparing crop-specific recommendations.",
    result: "AI Crop Health REPORT",
    preliminary: "Preliminary assessment",
    cropDetected: "Crop identification",
    diagnosis: "Possible diagnosis",
    category: "Problem category",
    urgency: "Urgency",
    imageQuality: "Image quality",
    summary: "Overall assessment",
    visibleSymptoms: "Observed symptoms",
    possibleCauses: "Possible causes",
    immediateCare: "Immediate care",
    treatment: "Treatment guidance",
    prevention: "Prevention measures",
    nextChecks: "Recommended next checks",
    limitations: "Limitations and precautions",
    history: "DIAGNOSIS HISTORY",
    previous: "Previous crop reports",
    open: "View report",
    delete: "Delete report",
    saved: "Saved on this device",
    savedMessage: "Crop diagnosis report saved.",
    noLocation: "Location not provided",
    unknown: "Unknown",
    descriptionOnly: "Description-based assessment",
    imageBased: "Image-based assessment",
    enterError: "Upload a crop photograph or enter the crop name and symptoms.",
    imageError: "Choose a JPG, PNG or WebP image smaller than 5 MB.",
    aiError: "Unable to analyse your crop. Check your connection and try again.",
    translating: "Translating your report...",
    translationError: "Translation failed. The original report is displayed.",
    retry: "Retry translation",
    oldReport: "Previous symptom assessment",
    oldNote: "This record was created using the earlier symptom checker, not AI image analysis.",
    noDetails: "No additional findings.",
    stages: [
      "Unknown",
      "Seedling",
      "Vegetative growth",
      "Flowering",
      "Fruiting / grain filling",
      "Maturity"
    ],
    symptomOptions: [
      "Yellowing leaves",
      "Brown or black spots",
      "Wilting",
      "Holes or chewed leaves",
      "Stunted growth",
      "Rot or mould",
      "Curling or distorted leaves",
      "Poor flowering or fruit set"
    ]
  },

  kn: {
    kicker: "AI ಆಧಾರಿತ ಬೆಳೆ ರಕ್ಷಣೆ",
    title: "ಬೆಳೆ ರೋಗ ಪರಿಶೀಲನೆ",
    desc: "ಬೆಳೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು AI ಮೂಲಕ ಬೆಳೆಯ ಆರೋಗ್ಯದ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.",
    status: "AI ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ",
    important: "ಮುಖ್ಯ ಸೂಚನೆ:",
    limitation: "AI ನೀಡುವ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕ ಅಂದಾಜುಗಳಾಗಿವೆ. ಚಿಕಿತ್ಸೆ ನೀಡುವ ಮೊದಲು ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ ಅಥವಾ ಕೃಷಿ ತಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    newCase: "ಹೊಸ ಪರಿಶೀಲನೆ",
    describe: "ನಿಮ್ಮ ಬೆಳೆಯ ವಿವರ ನೀಡಿ",
    crop: "ಬೆಳೆಯ ಹೆಸರು (ಫೋಟೋ ಇದ್ದರೆ ಐಚ್ಛಿಕ)",
    cropPlaceholder: "ಉದಾ: ಟೊಮೆಟೊ, ಭತ್ತ, ಅಡಿಕೆ",
    stage: "ಬೆಳವಣಿಗೆಯ ಹಂತ",
    district: "ಜಿಲ್ಲೆ / ಸ್ಥಳ",
    districtPlaceholder: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯನ್ನು ನಮೂದಿಸಿ",
    symptoms: "ಕಾಣುವ ಲಕ್ಷಣಗಳು (ಫೋಟೋ ಇದ್ದರೆ ಐಚ್ಛಿಕ)",
    observations: "ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ",
    observationsPlaceholder: "ಸಮಸ್ಯೆ ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಮತ್ತು ಹರಡುತ್ತಿದೆಯೇ ಎಂದು ವಿವರಿಸಿ...",
    attach: "ಬೆಳೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    camera: "ಫೋಟೋ ತೆಗೆಯಿರಿ",
    photoNote: "JPG, PNG ಅಥವಾ WebP · ಗರಿಷ್ಠ 5 MB",
    privacy: "ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನಿಮ್ಮ ಫೋಟೋ ಮತ್ತು ಬೆಳೆಯ ವಿವರಗಳನ್ನು Gemini ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
    selected: "ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ:",
    remove: "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
    checklist: "ಫೋಟೋ ಮಾರ್ಗದರ್ಶಿ",
    observe: "ಉತ್ತಮ ಪರಿಶೀಲನೆಗಾಗಿ",
    checklistItems: [
      "ಉತ್ತಮ ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
      "ಬಾಧಿತ ಸಸ್ಯದ ಭಾಗವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಸೆರೆಹಿಡಿಯಿರಿ.",
      "ಚುಕ್ಕೆಗಳು, ಕೀಟಗಳು ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ಎಲೆಗಳು ಕಾಣುವಂತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
      "ಅಸ್ಪಷ್ಟ ಚಿತ್ರಗಳು ಮತ್ತು ಅನಗತ್ಯ ಹಿನ್ನೆಲೆಯನ್ನು ತಪ್ಪಿಸಿ."
    ],
    expertNote: "ಸ್ಪಷ್ಟವಾದ ಫೋಟೋ ಮತ್ತು ಸರಿಯಾದ ಬೆಳೆಯ ವಿವರಗಳು AI ಪರಿಶೀಲನೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
    create: "AI ಮೂಲಕ ಬೆಳೆ ಪರಿಶೀಲಿಸಿ →",
    reset: "ಮರುಹೊಂದಿಸಿ",
    analysing: "AI ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ...",
    analysingNote: "ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಬೆಳೆಗೆ ಸೂಕ್ತವಾದ ಸಲಹೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ.",
    result: "AI ಬೆಳೆ ಆರೋಗ್ಯ ವರದಿ",
    preliminary: "ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ",
    cropDetected: "ಬೆಳೆಯ ಗುರುತಿಸುವಿಕೆ",
    diagnosis: "ಸಂಭವನೀಯ ರೋಗ ಅಥವಾ ಸಮಸ್ಯೆ",
    category: "ಸಮಸ್ಯೆಯ ವಿಧ",
    urgency: "ತುರ್ತು ಕ್ರಮದ ಅಗತ್ಯ",
    imageQuality: "ಚಿತ್ರದ ಗುಣಮಟ್ಟ",
    summary: "ಒಟ್ಟಾರೆ ಪರಿಶೀಲನೆ",
    visibleSymptoms: "ಗಮನಿಸಿದ ಲಕ್ಷಣಗಳು",
    possibleCauses: "ಸಂಭವನೀಯ ಕಾರಣಗಳು",
    immediateCare: "ತಕ್ಷಣದ ಆರೈಕೆ",
    treatment: "ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನ",
    prevention: "ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು",
    nextChecks: "ಮುಂದಿನ ಪರಿಶೀಲನೆಗಳು",
    limitations: "ಮಿತಿಗಳು ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು",
    history: "ಪರಿಶೀಲನೆಯ ಇತಿಹಾಸ",
    previous: "ಹಿಂದಿನ ಬೆಳೆ ವರದಿಗಳು",
    open: "ವರದಿ ನೋಡಿ",
    delete: "ವರದಿ ಅಳಿಸಿ",
    saved: "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ",
    savedMessage: "ಬೆಳೆ ಪರಿಶೀಲನೆಯ ವರದಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ.",
    noLocation: "ಸ್ಥಳ ನೀಡಲಾಗಿಲ್ಲ",
    unknown: "ತಿಳಿದಿಲ್ಲ",
    descriptionOnly: "ವಿವರಣೆ ಆಧಾರಿತ ಪರಿಶೀಲನೆ",
    imageBased: "ಚಿತ್ರ ಆಧಾರಿತ ಪರಿಶೀಲನೆ",
    enterError: "ಬೆಳೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಬೆಳೆಯ ಹೆಸರು ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ನಮೂದಿಸಿ.",
    imageError: "5 MB ಗಿಂತ ಚಿಕ್ಕದಾದ JPG, PNG ಅಥವಾ WebP ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    aiError: "ಬೆಳೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    translating: "ನಿಮ್ಮ ವರದಿಯನ್ನು ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...",
    translationError: "ಅನುವಾದ ವಿಫಲವಾಗಿದೆ. ಮೂಲ ವರದಿಯನ್ನು ತೋರಿಸಲಾಗಿದೆ.",
    retry: "ಮತ್ತೆ ಅನುವಾದಿಸಿ",
    oldReport: "ಹಿಂದಿನ ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನೆ",
    oldNote: "ಈ ದಾಖಲೆಯನ್ನು ಹಿಂದಿನ ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನಾ ಸಾಧನದಿಂದ ರಚಿಸಲಾಗಿದೆ. AI ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆಯಿಂದ ಅಲ್ಲ.",
    noDetails: "ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ ಇಲ್ಲ.",
    stages: [
      "ತಿಳಿದಿಲ್ಲ",
      "ಸಸಿ ಹಂತ",
      "ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ",
      "ಹೂಬಿಡುವಿಕೆ",
      "ಹಣ್ಣು / ಕಾಳು ತುಂಬುವ ಹಂತ",
      "ಪಕ್ವತೆ"
    ],
    symptomOptions: [
      "ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು",
      "ಕಂದು ಅಥವಾ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು",
      "ಗಿಡ ಬಾಡುವುದು",
      "ಎಲೆಗಳಲ್ಲಿ ರಂಧ್ರಗಳು",
      "ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುವುದು",
      "ಕೊಳೆತ ಅಥವಾ ಬೂಷ್ಟು",
      "ಎಲೆಗಳು ಮುದುಡುವುದು",
      "ಕಡಿಮೆ ಹೂಬಿಡುವಿಕೆ ಅಥವಾ ಹಣ್ಣು ಕಟ್ಟುವಿಕೆ"
    ]
  },

  hi: {
    kicker: "AI आधारित फसल सुरक्षा",
    title: "फसल रोग की जाँच",
    desc: "फसल की तस्वीर अपलोड करें और AI से फसल स्वास्थ्य की जानकारी प्राप्त करें।",
    status: "AI चित्र विश्लेषण",
    important: "महत्वपूर्ण सूचना:",
    limitation: "AI के निष्कर्ष प्रारंभिक हैं। उपचार करने से पहले कृषि विज्ञान केंद्र या कृषि विशेषज्ञ से पुष्टि करें।",
    newCase: "नई जाँच",
    describe: "अपनी फसल के बारे में बताएं",
    crop: "फसल का नाम (तस्वीर होने पर वैकल्पिक)",
    cropPlaceholder: "जैसे: टमाटर, धान, सुपारी",
    stage: "विकास का चरण",
    district: "जिला / स्थान",
    districtPlaceholder: "अपना जिला दर्ज करें",
    symptoms: "दिखाई देने वाले लक्षण (तस्वीर होने पर वैकल्पिक)",
    observations: "अतिरिक्त जानकारी",
    observationsPlaceholder: "बताएं कि समस्या कब शुरू हुई और क्या यह फैल रही है...",
    attach: "फसल की तस्वीर अपलोड करें",
    camera: "तस्वीर लें",
    photoNote: "JPG, PNG या WebP · अधिकतम 5 MB",
    privacy: "विश्लेषण के लिए आपकी तस्वीर और फसल की जानकारी Gemini को भेजी जाएगी।",
    selected: "चुना गया:",
    remove: "तस्वीर हटाएं",
    checklist: "फोटो मार्गदर्शिका",
    observe: "बेहतर जाँच के लिए",
    checklistItems: [
      "अच्छी दिन की रोशनी में तस्वीर लें।",
      "प्रभावित पौधे के हिस्से की स्पष्ट तस्वीर लें।",
      "धब्बे, कीट या क्षतिग्रस्त पत्तियां दिखाएं।",
      "धुंधली तस्वीरों और अनावश्यक पृष्ठभूमि से बचें।"
    ],
    expertNote: "स्पष्ट तस्वीर और सही फसल जानकारी AI को समस्या समझने में मदद करती है।",
    create: "AI से फसल की जाँच करें →",
    reset: "रीसेट करें",
    analysing: "AI आपकी फसल की जाँच कर रहा है...",
    analysingNote: "लक्षणों की जाँच और फसल के अनुसार सुझाव तैयार किए जा रहे हैं।",
    result: "AI फसल स्वास्थ्य रिपोर्ट",
    preliminary: "प्रारंभिक आकलन",
    cropDetected: "फसल की पहचान",
    diagnosis: "संभावित रोग या समस्या",
    category: "समस्या की श्रेणी",
    urgency: "तत्काल कार्रवाई की आवश्यकता",
    imageQuality: "तस्वीर की गुणवत्ता",
    summary: "समग्र आकलन",
    visibleSymptoms: "देखे गए लक्षण",
    possibleCauses: "संभावित कारण",
    immediateCare: "तत्काल देखभाल",
    treatment: "उपचार मार्गदर्शन",
    prevention: "रोकथाम के उपाय",
    nextChecks: "आगे की आवश्यक जाँच",
    limitations: "सीमाएं और सावधानियां",
    history: "जाँच का इतिहास",
    previous: "पिछली फसल रिपोर्ट",
    open: "रिपोर्ट देखें",
    delete: "रिपोर्ट हटाएं",
    saved: "इस डिवाइस पर सहेजा गया",
    savedMessage: "फसल जाँच रिपोर्ट सहेजी गई।",
    noLocation: "स्थान नहीं दिया गया",
    unknown: "अज्ञात",
    descriptionOnly: "विवरण आधारित आकलन",
    imageBased: "तस्वीर आधारित आकलन",
    enterError: "फसल की तस्वीर अपलोड करें या फसल का नाम और लक्षण दर्ज करें।",
    imageError: "5 MB से छोटी JPG, PNG या WebP तस्वीर चुनें।",
    aiError: "फसल की जाँच नहीं हो सकी। इंटरनेट कनेक्शन जांचें और फिर प्रयास करें।",
    translating: "आपकी रिपोर्ट का अनुवाद हो रहा है...",
    translationError: "अनुवाद विफल रहा। मूल रिपोर्ट दिखाई जा रही है।",
    retry: "दोबारा अनुवाद करें",
    oldReport: "पिछला लक्षण आकलन",
    oldNote: "यह रिकॉर्ड पुराने लक्षण जाँच उपकरण से बनाया गया था, AI चित्र विश्लेषण से नहीं।",
    noDetails: "कोई अतिरिक्त जानकारी नहीं।",
    stages: [
      "अज्ञात",
      "पौध अवस्था",
      "वानस्पतिक विकास",
      "फूल आना",
      "फल लगना / दाना भरना",
      "परिपक्वता"
    ],
    symptomOptions: [
      "पत्तियों का पीला होना",
      "भूरे या काले धब्बे",
      "मुरझाना",
      "पत्तियों में छेद",
      "रुकी हुई वृद्धि",
      "सड़न या फफूंद",
      "मुड़ी हुई पत्तियां",
      "कम फूल आना या फल लगना"
    ]
  }
};


// ========================================
// CONSTANT VALUES
// ========================================

const stageKeys = [
  "Unknown",
  "Seedling",
  "Vegetative growth",
  "Flowering",
  "Fruiting / grain filling",
  "Maturity"
];

const symptomKeys = [
  "Yellowing leaves",
  "Brown or black spots",
  "Wilting",
  "Holes or chewed leaves",
  "Stunted growth",
  "Rot or mould",
  "Curling or distorted leaves",
  "Poor flowering or fruit set"
];

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];


// ========================================
// DATE FORMATTING
// ========================================

function formatDate(value, language) {
  const locale =
    language === "kn"
      ? "kn-IN"
      : language === "hi"
        ? "hi-IN"
        : "en-IN";

  return new Date(value).toLocaleString(locale);
}


// ========================================
// REUSABLE REPORT SECTION
// ========================================

function ReportSection({
  title,
  icon,
  items,
  emptyText
}) {
  return (
    <div
      className="panel-card"
      style={{ height: "100%" }}
    >
      <div className="panel-head">
        <h3>{title}</h3>
        <span className="panel-icon">
          {icon}
        </span>
      </div>

      {Array.isArray(items) && items.length > 0 ? (
        <ul className="result-list">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="muted small-text">
          {emptyText}
        </p>
      )}
    </div>
  );
}


// ========================================
// MAIN DISEASE DIAGNOSIS COMPONENT
// ========================================

function DiseaseDiagnosis({
  farmer,
  diagnoses = [],
  setDiagnoses,
  notify,
  language = "en"
}) {
  const lang =
    translations[language] ? language : "en";

  const t = translations[lang];

  const [crop, setCrop] = useState("");
  const [stage, setStage] = useState("Unknown");

  const [district, setDistrict] = useState(
    farmer?.district || ""
  );

  const [symptoms, setSymptoms] = useState([]);
  const [details, setDetails] = useState("");

  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [result, setResult] = useState(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [translationResult, setTranslationResult] =
    useState(null);

  const [translationError, setTranslationError] =
    useState("");

  const [translationRetry, setTranslationRetry] =
    useState(0);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const resultRef = useRef(null);

  const mountedRef = useRef(true);
  const busyRef = useRef(false);

  const records =
    Array.isArray(diagnoses) ? diagnoses : [];


  // ========================================
  // COMPONENT LIFECYCLE
  // ========================================

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);


  // ========================================
  // IMAGE PREVIEW
  // ========================================

  useEffect(() => {
    if (!image) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(image);

    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [image]);


  // ========================================
  // DYNAMIC REPORT TRANSLATION
  // ========================================

  const needsTranslation = Boolean(
    result?.report &&
    result.reportLanguage !== lang
  );

  const translationKey = needsTranslation
    ? JSON.stringify({
        id: result.id,
        report: result.report,
        language: lang
      })
    : "";

  const translatedReport =
    translationResult?.key === translationKey
      ? translationResult.report
      : null;

  const displayedReport =
    translatedReport || result?.report || null;

  const translationFailed =
    Boolean(translationKey) &&
    translationError === translationKey;

  const translating =
    needsTranslation &&
    !translatedReport &&
    !translationFailed;

  useEffect(() => {
    if (!needsTranslation) return;

    let cancelled = false;

    setTranslationError("");

    async function translate() {
      try {
        const translated =
          await translateDiseaseReport(
            result.report,
            lang
          );

        if (cancelled) return;

        setTranslationResult({
          key: translationKey,
          report: translated
        });

      } catch (err) {
        console.error(
          "Disease report translation failed:",
          err
        );

        if (!cancelled) {
          setTranslationError(translationKey);
        }
      }
    }

    translate();

    return () => {
      cancelled = true;
    };

  }, [
    result,
    lang,
    needsTranslation,
    translationKey,
    translationRetry
  ]);


  // ========================================
  // SCROLL TO REPORT
  // ========================================

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [result]);


  // ========================================
  // SELECT SYMPTOMS
  // ========================================

  const toggle = (symptom) => {
    setSymptoms(old =>
      old.includes(symptom)
        ? old.filter(item => item !== symptom)
        : [...old, symptom]
    );
  };


  // ========================================
  // IMAGE SELECTION
  // ========================================

  const selectImage = (file) => {
    if (!file || busyRef.current) return;

    setError("");

    if (
      !allowedTypes.includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setImage(null);
      setError(t.imageError);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      if (cameraInputRef.current) {
        cameraInputRef.current.value = "";
      }

      return;
    }

    setImage(file);
    setResult(null);
  };


  // ========================================
  // REMOVE IMAGE
  // ========================================

  const removeImage = () => {
    setImage(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (cameraInputRef.current) {
      cameraInputRef.current.value = "";
    }
  };


  // ========================================
  // AI DIAGNOSIS
  // ========================================

  const assess = async (event) => {
    event.preventDefault();

    if (busyRef.current) return;

    if (
      !image &&
      (
        !crop.trim() ||
        (!symptoms.length && !details.trim())
      )
    ) {
      setError(t.enterError);
      return;
    }

    busyRef.current = true;

    setBusy(true);
    setError("");
    setResult(null);
    setTranslationResult(null);
    setTranslationError("");

    const submittedLanguage = lang;

    const data = {
      crop: crop.trim(),
      stage,
      district: district.trim(),
      symptoms: [...symptoms],
      details: details.trim()
    };

    try {
      const report = await diagnoseCropDisease(
        data,
        image,
        submittedLanguage
      );

      if (!mountedRef.current) return;

      const record = {
        id: Date.now(),
        crop: data.crop || report.crop,
        stage: data.stage,
        district: data.district,
        symptoms: data.symptoms,
        details: data.details,

        imageName: image?.name || "",
        imageBased: Boolean(image),

        created: new Date().toISOString(),

        report,
        reportLanguage: submittedLanguage,

        // Compatibility with previous records
        causes: report.possibleCauses,
        nextSteps: report.nextChecks
      };

      setResult(record);

      setDiagnoses(previous => [
        record,
        ...(Array.isArray(previous)
          ? previous
          : [])
      ]);

      notify?.(t.savedMessage);

    } catch (err) {
      console.error(
        "AI crop diagnosis failed:",
        err
      );

      if (mountedRef.current) {
        setError(t.aiError);
      }

    } finally {
      busyRef.current = false;

      if (mountedRef.current) {
        setBusy(false);
      }
    }
  };


  // ========================================
  // RESET FORM
  // ========================================

  const reset = () => {
    if (busyRef.current) return;

    setCrop("");
    setStage("Unknown");
    setDistrict(farmer?.district || "");
    setSymptoms([]);
    setDetails("");

    removeImage();

    setResult(null);
    setError("");
    setTranslationResult(null);
    setTranslationError("");
  };


  // ========================================
  // OPEN PREVIOUS REPORT
  // ========================================

  const openReport = (record) => {
    if (busyRef.current) return;

    setTranslationResult(null);
    setTranslationError("");
    setResult(record);
  };


  // ========================================
  // DELETE PREVIOUS REPORT
  // ========================================

  const deleteReport = (id) => {
    if (busyRef.current) return;

    setDiagnoses(previous =>
      (Array.isArray(previous) ? previous : [])
        .filter(item => item.id !== id)
    );

    if (result?.id === id) {
      setResult(null);
    }
  };


  // ========================================
  // TRANSLATE SYMPTOM LABELS
  // ========================================

  const translatedSymptoms = (items = []) =>
    items.map(item => {
      const index = symptomKeys.indexOf(item);

      return index >= 0
        ? t.symptomOptions[index]
        : item;
    });


  // ========================================
  // USER INTERFACE
  // ========================================

  return (
    <div data-no-translate>

      <div className="soil-hero">
  <div className="soil-hero-content">

    <span className="soil-hero-kicker">
      🔍 {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.status}
    </span>

  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/disease-diagnosis.png`}
    alt=""
  />
</div>

      <div className="notice-card warning">
        <b>{t.important}</b>{" "}
        {t.limitation}
      </div>


      {/* =================================
          DIAGNOSIS FORM
      ================================= */}

      <div className="two-col">

        <form
          className="panel-card"
          onSubmit={assess}
        >

          <div className="panel-head">
            <div>
              <span className="eyebrow">
                {t.newCase}
              </span>

              <h3>{t.describe}</h3>
            </div>

            <span className="panel-icon">
              🌿
            </span>
          </div>

          <fieldset
            disabled={busy}
            style={{
              border: 0,
              padding: 0,
              margin: 0,
              minWidth: 0
            }}
          >

            {/* PHOTO UPLOAD */}

            <label className="upload-control mt-3">

              📷 {t.attach}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={event =>
                  selectImage(
                    event.target.files?.[0]
                  )
                }
              />

              <small>
                {image
                  ? `${t.selected} ${image.name}`
                  : t.photoNote}
              </small>

            </label>

            {/* CAMERA INPUT */}

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: "none" }}
              onChange={event =>
                selectImage(
                  event.target.files?.[0]
                )
              }
            />

            <button
              type="button"
              className="btn-outline mt-3"
              onClick={() =>
                cameraInputRef.current?.click()
              }
            >
              📸 {t.camera}
            </button>

            <p className="muted small-text mt-3">
              {t.privacy}
            </p>


            {/* IMAGE PREVIEW */}

            {image && previewUrl && (
              <div className="mt-3">

                <img
                  className="diagnosis-preview"
                  src={previewUrl}
                  alt={t.attach}
                  style={{
                    width: "100%",
                    maxHeight: "320px",
                    objectFit: "contain",
                    borderRadius: "16px"
                  }}
                />

                <button
                  type="button"
                  className="btn-outline mt-3"
                  onClick={removeImage}
                >
                  {t.remove}
                </button>

              </div>
            )}


            {/* CROP DETAILS */}

            <div className="form-grid mt-3">

              <Field label={t.crop}>
                <input
                  value={crop}
                  onChange={event =>
                    setCrop(event.target.value)
                  }
                  placeholder={t.cropPlaceholder}
                />
              </Field>

              <Field label={t.stage}>
                <select
                  value={stage}
                  onChange={event =>
                    setStage(event.target.value)
                  }
                >
                  {stageKeys.map((key, index) => (
                    <option
                      key={key}
                      value={key}
                    >
                      {t.stages[index]}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label={t.district}>
                <input
                  value={district}
                  onChange={event =>
                    setDistrict(event.target.value)
                  }
                  placeholder={t.districtPlaceholder}
                />
              </Field>

            </div>


            {/* SYMPTOM SELECTION */}

            <div className="form-label mt-3">
              {t.symptoms}
            </div>

            <div className="check-grid symptom-grid">

              {symptomKeys.map((symptom, index) => (
                <label
                  className="check-item"
                  key={symptom}
                >
                  <input
                    type="checkbox"
                    checked={symptoms.includes(symptom)}
                    onChange={() => toggle(symptom)}
                  />

                  {t.symptomOptions[index]}
                </label>
              ))}

            </div>


            {/* ADDITIONAL INFORMATION */}

            <Field label={t.observations}>

              <textarea
                rows="4"
                value={details}
                onChange={event =>
                  setDetails(event.target.value)
                }
                placeholder={t.observationsPlaceholder}
              />

            </Field>


            {/* FORM BUTTONS */}

            <div className="form-actions">

              <button
                type="submit"
                className="btn-primary"
                disabled={busy}
              >
                {busy
                  ? t.analysing
                  : t.create}
              </button>

              <button
                type="button"
                className="btn-outline"
                onClick={reset}
                disabled={busy}
              >
                {t.reset}
              </button>

            </div>

          </fieldset>

        </form>


        {/* =================================
            PHOTO GUIDE
        ================================= */}

        <div className="panel-card">

          <div className="panel-head">
            <div>
              <span className="eyebrow">
                {t.checklist}
              </span>

              <h3>{t.observe}</h3>
            </div>

            <span className="panel-icon">
              🔎
            </span>
          </div>

          <ul className="result-list">

            {t.checklistItems.map((item, index) => (
              <li key={index}>
                {item}
              </li>
            ))}

          </ul>

          <p className="muted small-text">
            {t.expertNote}
          </p>

        </div>

      </div>


      {/* =================================
          AI LOADING STATE
      ================================= */}

      {busy && (
        <div
          className="panel-card mt-3"
          role="status"
          aria-live="polite"
          style={{
            textAlign: "center",
            padding: "35px"
          }}
        >

          <div
            className="spinner-border text-success"
            role="status"
            aria-hidden="true"
          />

          <h3 className="mt-3">
            {t.analysing}
          </h3>

          <p className="muted">
            {t.analysingNote}
          </p>

        </div>
      )}


      {/* =================================
          ERROR MESSAGE
      ================================= */}

      {error && (
        <div
          className="notice-card warning mt-3"
          role="alert"
        >
          {error}
        </div>
      )}


      {/* =================================
          AI DIAGNOSIS REPORT
      ================================= */}

      {result && displayedReport && !busy && (

        <div
          ref={resultRef}
          className="mt-3"
          style={{
            scrollMarginTop: "100px"
          }}
        >

          {/* REPORT HEADER */}

          <div className="panel-card result-panel">

            <div className="panel-head">

              <div>
                <span className="eyebrow">
                  {t.result}
                </span>

                <h2>
                  {displayedReport.diagnosis}
                </h2>
              </div>

              <span className="status-pill">
                {t.preliminary}
              </span>

            </div>


            {/* TRANSLATION STATUS */}

            {translating && (
              <div
                className="notice-card mt-3"
                role="status"
              >

                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                />

                {t.translating}

              </div>
            )}

            {translationFailed && (
              <div className="notice-card warning mt-3">

                <p>{t.translationError}</p>

                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setTranslationError("");

                    setTranslationRetry(
                      previous => previous + 1
                    );
                  }}
                >
                  {t.retry}
                </button>

              </div>
            )}


            {/* MAIN REPORT DETAILS */}

            <div className="row g-3 mt-2">

              <div className="col-12 col-md-6">
                <div className="panel-card h-100">

                  <span className="eyebrow">
                    {t.cropDetected}
                  </span>

                  <h3 className="mt-2">
                    🌱 {displayedReport.crop}
                  </h3>

                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="panel-card h-100">

                  <span className="eyebrow">
                    {t.category}
                  </span>

                  <h3 className="mt-2">
                    {displayedReport.category}
                  </h3>

                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="panel-card h-100">

                  <span className="eyebrow">
                    {t.urgency}
                  </span>

                  <p className="mt-2">
                    {displayedReport.urgency}
                  </p>

                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="panel-card h-100">

                  <span className="eyebrow">
                    {t.imageQuality}
                  </span>

                  <p className="mt-2">
                    {displayedReport.imageQuality}
                  </p>

                </div>
              </div>

            </div>


            {/* OVERALL SUMMARY */}

            <div className="mt-4">

              <h3>{t.summary}</h3>

              <p>
                {displayedReport.summary}
              </p>

            </div>

            <p className="muted small-text mt-3">

              {result.imageBased
                ? t.imageBased
                : t.descriptionOnly}

              {" · "}

              {result.district || t.noLocation}

              {" · "}

              {formatDate(result.created, lang)}

            </p>

          </div>


          {/* =================================
              DETAILED REPORT SECTIONS
          ================================= */}

          <div className="row g-3 mt-2">

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.visibleSymptoms}
                icon="🔍"
                items={displayedReport.visibleSymptoms}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.possibleCauses}
                icon="🦠"
                items={displayedReport.possibleCauses}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.immediateCare}
                icon="🛡️"
                items={displayedReport.immediateCare}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.treatment}
                icon="🌿"
                items={displayedReport.treatment}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.prevention}
                icon="🌱"
                items={displayedReport.prevention}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12 col-lg-6">
              <ReportSection
                title={t.nextChecks}
                icon="📋"
                items={displayedReport.nextChecks}
                emptyText={t.noDetails}
              />
            </div>

            <div className="col-12">
              <ReportSection
                title={t.limitations}
                icon="⚠️"
                items={displayedReport.limitations}
                emptyText={t.limitation}
              />
            </div>

          </div>


          {/* SAFETY NOTICE */}

          <div className="notice-card warning mt-3">

            <b>{t.important}</b>{" "}

            {t.limitation}

          </div>

          <p className="muted small-text mt-3">
            ✓ {t.saved}
          </p>

        </div>
      )}


      {/* =================================
          OLD SYMPTOM RECORD COMPATIBILITY
      ================================= */}

      {result && !result.report && !busy && (

        <div
          ref={resultRef}
          className="panel-card result-panel mt-3"
        >

          <div className="panel-head">

            <div>
              <span className="eyebrow">
                {t.oldReport}
              </span>

              <h3>{result.crop}</h3>
            </div>

          </div>

          <div className="notice-card warning">
            {t.oldNote}
          </div>

          <h4 className="mt-3">
            {t.possibleCauses}
          </h4>

          <ul className="result-list">

            {(result.causes || []).map(
              (item, index) => (
                <li key={index}>{item}</li>
              )
            )}

          </ul>

          <h4>{t.nextChecks}</h4>

          <ul className="result-list">

            {(result.nextSteps || []).map(
              (item, index) => (
                <li key={index}>{item}</li>
              )
            )}

          </ul>

        </div>
      )}


      {/* =================================
          PREVIOUS DIAGNOSIS REPORTS
      ================================= */}

      {records.length > 0 && (

        <div className="panel-card mt-3">

          <div className="panel-head">

            <div>
              <span className="eyebrow">
                {t.history}
              </span>

              <h3>{t.previous}</h3>
            </div>

            <span className="count-pill">
              {records.length}
            </span>

          </div>

          {records.map(record => (

            <div
              className="activity-row"
              key={record.id}
              style={{
                flexWrap: "wrap",
                gap: "12px"
              }}
            >

              <span className="activity-bullet" />

              <div style={{ flex: 1 }}>

                <b>
                  {record.report?.crop ||
                    record.crop}
                </b>

                <p>
                  {record.report?.diagnosis ||
                    (
                      record.symptoms?.length
                        ? translatedSymptoms(
                            record.symptoms
                          ).join(", ")
                        : t.descriptionOnly
                    )}
                </p>

                <small className="muted">

                  {formatDate(record.created, lang)}

                  {" · "}

                  {record.district || t.noLocation}

                </small>

              </div>

              <button
                type="button"
                className="btn-outline"
                disabled={busy}
                onClick={() => openReport(record)}
              >
                {t.open}
              </button>

              <button
                type="button"
                className="mini-delete"
                aria-label={t.delete}
                title={t.delete}
                disabled={busy}
                onClick={() =>
                  deleteReport(record.id)
                }
              >
                ×
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default DiseaseDiagnosis;
