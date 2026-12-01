
import React, { useState } from 'react';
import { PageIntro, Field } from '../components/Shared';

const translations = {
  en: {
    kicker: 'SOIL TO CROP DECISIONS',
    title: 'Understand your soil before choosing a crop',
    desc: 'Enter values from a real soil-test report where available. Leave missing values blank.',
    saved: 'Browser-saved report',
    important: 'Important:',
    notice: 'KrushiConnect does not physically scan or test soil. These preliminary observations use simple illustrative rules, not laboratory interpretation or trained AI. Verify soil units and recommendations with a soil-testing laboratory or local agriculture expert.',
    profile: 'Farm and soil profile',
    profileDesc: 'Location, land and soil characteristics',
    soilType: 'Soil type',
    texture: 'Soil texture',
    land: 'Land size (acres)',
    season: 'Season',
    water: 'Water availability',
    previous: 'Previous crop',
    soilValues: 'Soil-test values',
    soilValuesDesc: 'Enter the units shown on your soil report',
    attach: 'Attach soil report (PDF or image)',
    reference: 'Attachment is for reference only; automatic OCR/PDF extraction is not connected.',
    selected: 'Selected:',
    ph: 'Soil pH *',
    ec: 'Electrical conductivity (dS/m)',
    organic: 'Organic carbon (%)',
    nitrogen: 'Nitrogen (kg/ha)',
    phosphorus: 'Phosphorus (kg/ha)',
    potassium: 'Potassium (kg/ha)',
    zinc: 'Zinc (ppm)',
    rainfall: 'Average annual rainfall (mm)',
    optional: 'Optional',
    analyze: 'Analyse entered values →',
    reset: 'Reset form',
    invalidPh: 'Enter a valid soil pH between 0 and 14.',
    resultSaved: 'Soil report saved on this device.',
    resultLabel: 'PRELIMINARY RESULT',
    observations: 'Soil observations',
    illustrative: 'Illustrative rules',
    cropOptions: 'Crop options to explore',
    cropDisclaimer: 'These are not yield or profitability predictions. Check the local season, irrigation, seed availability, pest history and market conditions before deciding.',
    cropPlanner: 'Open Crop Health planner →',
    savedReport: 'Saved soil report',
    lastSaved: 'Last saved',
    viewPrevious: 'View previous assessment',
    red: 'Red soil',
    black: 'Black cotton soil',
    laterite: 'Laterite soil',
    alluvial: 'Alluvial soil',
    sandySoil: 'Sandy soil',
    claySoil: 'Clay soil',
    other: 'Other / Unknown',
    sandy: 'Sandy',
    sandyLoam: 'Sandy loam',
    loam: 'Loam',
    clayLoam: 'Clay loam',
    clay: 'Clay',
    unknown: 'Unknown',
    kharif: 'Kharif',
    rabi: 'Rabi',
    summer: 'Summer',
    perennial: 'Perennial',
    good: 'Good',
    moderate: 'Moderate',
    limited: 'Limited',
    rainfed: 'Rainfed',
    rice: 'Rice (where water is adequate)',
    maize: 'Maize',
    pulses: 'Pulses',
    ragi: 'Ragi',
    groundnut: 'Groundnut',
    acidic: 'The entered pH is acidic. Confirm with a laboratory report before considering soil amendments.',
    alkaline: 'The entered pH is alkaline. Micronutrient availability may need attention.',
    suitable: 'The entered pH falls within a commonly suitable range for many crops. Crop-specific needs still vary.',
    lowN: 'Nitrogen is below the illustrative screening threshold used in this demo. Confirm units and local soil-test interpretation.',
    lowP: 'Phosphorus is below the illustrative screening threshold used in this demo. Confirm units and local soil-test interpretation.',
    lowK: 'Potassium is below the illustrative screening threshold used in this demo. Confirm units and local soil-test interpretation.'
  },

  kn: {
    kicker: 'ಮಣ್ಣಿನಿಂದ ಬೆಳೆ ಆಯ್ಕೆಯವರೆಗೆ',
    title: 'ಬೆಳೆ ಆಯ್ಕೆ ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ಮಣ್ಣನ್ನು ತಿಳಿಯಿರಿ',
    desc: 'ನೈಜ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯಲ್ಲಿರುವ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ. ಇಲ್ಲದ ಮೌಲ್ಯಗಳನ್ನು ಖಾಲಿ ಬಿಡಬಹುದು.',
    saved: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ವರದಿ',
    important: 'ಮುಖ್ಯ ಸೂಚನೆ:',
    notice: 'ಕೃಷಿನೆಕ್ಟ್ ಮಣ್ಣನ್ನು ನೇರವಾಗಿ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಪರೀಕ್ಷೆ ಮಾಡುವುದಿಲ್ಲ. ಈ ಪ್ರಾಥಮಿಕ ಅವಲೋಕನಗಳು ಸರಳ ಉದಾಹರಣೆಯ ನಿಯಮಗಳನ್ನು ಬಳಸುತ್ತವೆ; ಇವು ಪ್ರಯೋಗಾಲಯದ ವಿಶ್ಲೇಷಣೆ ಅಥವಾ ತರಬೇತಿ ಪಡೆದ AI ಫಲಿತಾಂಶಗಳಲ್ಲ. ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯ ಅಥವಾ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರಿಂದ ಘಟಕಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    profile: 'ಜಮೀನು ಮತ್ತು ಮಣ್ಣಿನ ವಿವರ',
    profileDesc: 'ಸ್ಥಳ, ಜಮೀನು ಮತ್ತು ಮಣ್ಣಿನ ಗುಣಲಕ್ಷಣಗಳು',
    soilType: 'ಮಣ್ಣಿನ ವಿಧ',
    texture: 'ಮಣ್ಣಿನ ರಚನೆ',
    land: 'ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)',
    season: 'ಋತು',
    water: 'ನೀರಿನ ಲಭ್ಯತೆ',
    previous: 'ಹಿಂದಿನ ಬೆಳೆ',
    soilValues: 'ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ಮೌಲ್ಯಗಳು',
    soilValuesDesc: 'ಮಣ್ಣಿನ ವರದಿಯಲ್ಲಿ ನೀಡಿರುವ ಘಟಕಗಳಲ್ಲೇ ಮೌಲ್ಯಗಳನ್ನು ನಮೂದಿಸಿ',
    attach: 'ಮಣ್ಣಿನ ವರದಿ ಸೇರಿಸಿ (PDF ಅಥವಾ ಚಿತ್ರ)',
    reference: 'ಈ ಫೈಲ್ ಉಲ್ಲೇಖಕ್ಕಾಗಿ ಮಾತ್ರ. ಸ್ವಯಂಚಾಲಿತ OCR/PDF ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವ ವ್ಯವಸ್ಥೆ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.',
    selected: 'ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ:',
    ph: 'ಮಣ್ಣಿನ pH *',
    ec: 'ವಿದ್ಯುತ್ ವಾಹಕತೆ (dS/m)',
    organic: 'ಸಾವಯವ ಇಂಗಾಲ (%)',
    nitrogen: 'ಸಾರಜನಕ (kg/ha)',
    phosphorus: 'ರಂಜಕ (kg/ha)',
    potassium: 'ಪೊಟ್ಯಾಶಿಯಂ (kg/ha)',
    zinc: 'ಸತು (ppm)',
    rainfall: 'ಸರಾಸರಿ ವಾರ್ಷಿಕ ಮಳೆ (mm)',
    optional: 'ಐಚ್ಛಿಕ',
    analyze: 'ನಮೂದಿಸಿದ ಮೌಲ್ಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ →',
    reset: 'ಫಾರ್ಮ್ ಮರುಹೊಂದಿಸಿ',
    invalidPh: 'ದಯವಿಟ್ಟು 0 ರಿಂದ 14 ರ ನಡುವಿನ ಸರಿಯಾದ ಮಣ್ಣಿನ pH ನಮೂದಿಸಿ.',
    resultSaved: 'ಮಣ್ಣಿನ ವರದಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
    resultLabel: 'ಪ್ರಾಥಮಿಕ ಫಲಿತಾಂಶ',
    observations: 'ಮಣ್ಣಿನ ಅವಲೋಕನಗಳು',
    illustrative: 'ಉದಾಹರಣೆಯ ನಿಯಮಗಳು',
    cropOptions: 'ಪರಿಗಣಿಸಬಹುದಾದ ಬೆಳೆಗಳು',
    cropDisclaimer: 'ಇವು ಇಳುವರಿ ಅಥವಾ ಲಾಭದ ಮುನ್ಸೂಚನೆಗಳಲ್ಲ. ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಸ್ಥಳೀಯ ಋತು, ನೀರಾವರಿ, ಬೀಜ ಲಭ್ಯತೆ, ಕೀಟಗಳ ಇತಿಹಾಸ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಪರಿಸ್ಥಿತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    cropPlanner: 'ಬೆಳೆ ಆರೋಗ್ಯ ಯೋಜನೆ ತೆರೆಯಿರಿ →',
    savedReport: 'ಉಳಿಸಿದ ಮಣ್ಣಿನ ವರದಿ',
    lastSaved: 'ಕೊನೆಯದಾಗಿ ಉಳಿಸಿದ ಸಮಯ',
    viewPrevious: 'ಹಿಂದಿನ ಮೌಲ್ಯಮಾಪನ ನೋಡಿ',
    red: 'ಕೆಂಪು ಮಣ್ಣು',
    black: 'ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು',
    laterite: 'ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು',
    alluvial: 'ಮೆಕ್ಕಲು ಮಣ್ಣು',
    sandySoil: 'ಮರಳು ಮಣ್ಣು',
    claySoil: 'ಜೇಡಿ ಮಣ್ಣು',
    other: 'ಇತರೆ / ತಿಳಿದಿಲ್ಲ',
    sandy: 'ಮರಳು',
    sandyLoam: 'ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು',
    loam: 'ಗೋಡು ಮಣ್ಣು',
    clayLoam: 'ಜೇಡಿ ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು',
    clay: 'ಜೇಡಿ',
    unknown: 'ತಿಳಿದಿಲ್ಲ',
    kharif: 'ಮುಂಗಾರು',
    rabi: 'ಹಿಂಗಾರು',
    summer: 'ಬೇಸಿಗೆ',
    perennial: 'ಬಹುವಾರ್ಷಿಕ',
    good: 'ಉತ್ತಮ',
    moderate: 'ಮಧ್ಯಮ',
    limited: 'ಸೀಮಿತ',
    rainfed: 'ಮಳೆ ಆಧಾರಿತ',
    rice: 'ಭತ್ತ (ಸಾಕಷ್ಟು ನೀರು ಇರುವಲ್ಲಿ)',
    maize: 'ಮೆಕ್ಕೆಜೋಳ',
    pulses: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು',
    ragi: 'ರಾಗಿ',
    groundnut: 'ಕಡಲೆಕಾಯಿ',
    acidic: 'ನಮೂದಿಸಿದ pH ಆಮ್ಲೀಯವಾಗಿದೆ. ಮಣ್ಣಿನ ಸುಧಾರಣೆ ಮಾಡುವ ಮೊದಲು ಪ್ರಯೋಗಾಲಯದ ವರದಿಯಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    alkaline: 'ನಮೂದಿಸಿದ pH ಕ್ಷಾರೀಯವಾಗಿದೆ. ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳ ಲಭ್ಯತೆಯ ಬಗ್ಗೆ ಗಮನ ನೀಡಬೇಕಾಗಬಹುದು.',
    suitable: 'ನಮೂದಿಸಿದ pH ಅನೇಕ ಬೆಳೆಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಸೂಕ್ತವಾದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ. ಆದರೆ ಪ್ರತಿಯೊಂದು ಬೆಳೆಯ ಅಗತ್ಯಗಳು ಭಿನ್ನವಾಗಿರುತ್ತವೆ.',
    lowN: 'ಸಾರಜನಕದ ಮೌಲ್ಯವು ಈ ಡೆಮೊದಲ್ಲಿ ಬಳಸಿರುವ ಉದಾಹರಣೆಯ ಪರಿಶೀಲನಾ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ. ಘಟಕಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    lowP: 'ರಂಜಕದ ಮೌಲ್ಯವು ಈ ಡೆಮೊದಲ್ಲಿ ಬಳಸಿರುವ ಉದಾಹರಣೆಯ ಪರಿಶೀಲನಾ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ. ಘಟಕಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    lowK: 'ಪೊಟ್ಯಾಶಿಯಂನ ಮೌಲ್ಯವು ಈ ಡೆಮೊದಲ್ಲಿ ಬಳಸಿರುವ ಉದಾಹರಣೆಯ ಪರಿಶೀಲನಾ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ. ಘಟಕಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಮಣ್ಣಿನ ಪರೀಕ್ಷಾ ವರದಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'
  },

  hi: {
    kicker: 'मिट्टी से फसल का चुनाव',
    title: 'फसल चुनने से पहले अपनी मिट्टी को समझें',
    desc: 'जहाँ संभव हो, वास्तविक मिट्टी परीक्षण रिपोर्ट के मान दर्ज करें। उपलब्ध न होने वाले मान खाली छोड़ सकते हैं।',
    saved: 'ब्राउज़र में सुरक्षित रिपोर्ट',
    important: 'महत्वपूर्ण:',
    notice: 'KrushiConnect मिट्टी को वास्तव में स्कैन या परीक्षण नहीं करता। ये शुरुआती जानकारियाँ सरल उदाहरणात्मक नियमों पर आधारित हैं, प्रयोगशाला की व्याख्या या प्रशिक्षित AI पर नहीं। मिट्टी परीक्षण प्रयोगशाला या स्थानीय कृषि विशेषज्ञ से इकाइयों और सुझावों की पुष्टि करें।',
    profile: 'खेत और मिट्टी का विवरण',
    profileDesc: 'स्थान, जमीन और मिट्टी की विशेषताएँ',
    soilType: 'मिट्टी का प्रकार',
    texture: 'मिट्टी की बनावट',
    land: 'जमीन का आकार (एकड़)',
    season: 'मौसम',
    water: 'पानी की उपलब्धता',
    previous: 'पिछली फसल',
    soilValues: 'मिट्टी परीक्षण के मान',
    soilValuesDesc: 'अपनी मिट्टी की रिपोर्ट में दी गई इकाइयों के अनुसार मान दर्ज करें',
    attach: 'मिट्टी की रिपोर्ट जोड़ें (PDF या फोटो)',
    reference: 'यह फ़ाइल केवल संदर्भ के लिए है। स्वचालित OCR/PDF जानकारी निकालने की सुविधा अभी जुड़ी नहीं है।',
    selected: 'चुना गया:',
    ph: 'मिट्टी का pH *',
    ec: 'विद्युत चालकता (dS/m)',
    organic: 'जैविक कार्बन (%)',
    nitrogen: 'नाइट्रोजन (kg/ha)',
    phosphorus: 'फॉस्फोरस (kg/ha)',
    potassium: 'पोटैशियम (kg/ha)',
    zinc: 'जिंक (ppm)',
    rainfall: 'औसत वार्षिक वर्षा (mm)',
    optional: 'वैकल्पिक',
    analyze: 'दर्ज किए गए मानों का विश्लेषण करें →',
    reset: 'फ़ॉर्म रीसेट करें',
    invalidPh: 'कृपया 0 से 14 के बीच सही मिट्टी pH दर्ज करें।',
    resultSaved: 'मिट्टी की रिपोर्ट इस डिवाइस पर सुरक्षित कर दी गई है।',
    resultLabel: 'प्रारंभिक परिणाम',
    observations: 'मिट्टी के अवलोकन',
    illustrative: 'उदाहरणात्मक नियम',
    cropOptions: 'विचार करने योग्य फसलें',
    cropDisclaimer: 'ये उपज या मुनाफे के अनुमान नहीं हैं। निर्णय लेने से पहले स्थानीय मौसम, सिंचाई, बीज की उपलब्धता, कीटों का इतिहास और बाजार की स्थिति जाँचें।',
    cropPlanner: 'फसल स्वास्थ्य योजनाकार खोलें →',
    savedReport: 'सुरक्षित मिट्टी रिपोर्ट',
    lastSaved: 'अंतिम बार सुरक्षित',
    viewPrevious: 'पिछला मूल्यांकन देखें',
    red: 'लाल मिट्टी',
    black: 'काली कपास मिट्टी',
    laterite: 'लैटेराइट मिट्टी',
    alluvial: 'जलोढ़ मिट्टी',
    sandySoil: 'रेतीली मिट्टी',
    claySoil: 'चिकनी मिट्टी',
    other: 'अन्य / अज्ञात',
    sandy: 'रेतीली',
    sandyLoam: 'रेतीली दोमट',
    loam: 'दोमट',
    clayLoam: 'चिकनी दोमट',
    clay: 'चिकनी',
    unknown: 'अज्ञात',
    kharif: 'खरीफ',
    rabi: 'रबी',
    summer: 'गर्मी',
    perennial: 'बारहमासी',
    good: 'अच्छी',
    moderate: 'मध्यम',
    limited: 'सीमित',
    rainfed: 'वर्षा आधारित',
    rice: 'धान (जहाँ पर्याप्त पानी हो)',
    maize: 'मक्का',
    pulses: 'दलहन',
    ragi: 'रागी',
    groundnut: 'मूंगफली',
    acidic: 'दर्ज किया गया pH अम्लीय है। मिट्टी में सुधार करने से पहले प्रयोगशाला रिपोर्ट से पुष्टि करें।',
    alkaline: 'दर्ज किया गया pH क्षारीय है। सूक्ष्म पोषक तत्वों की उपलब्धता पर ध्यान देने की आवश्यकता हो सकती है।',
    suitable: 'दर्ज किया गया pH कई फसलों के लिए सामान्यतः उपयुक्त सीमा में है। हर फसल की जरूरत अलग हो सकती है।',
    lowN: 'नाइट्रोजन का मान इस डेमो में उपयोग की गई उदाहरणात्मक जाँच सीमा से कम है। इकाइयों और स्थानीय मिट्टी परीक्षण की व्याख्या की पुष्टि करें।',
    lowP: 'फॉस्फोरस का मान इस डेमो में उपयोग की गई उदाहरणात्मक जाँच सीमा से कम है। इकाइयों और स्थानीय मिट्टी परीक्षण की व्याख्या की पुष्टि करें।',
    lowK: 'पोटैशियम का मान इस डेमो में उपयोग की गई उदाहरणात्मक जाँच सीमा से कम है। इकाइयों और स्थानीय मिट्टी परीक्षण की व्याख्या की पुष्टि करें।'
  }
};

const initialForm = (farmer) => ({
  type: 'Red soil',
  texture: 'Sandy loam',
  ph: '6.5',
  ec: '',
  organic: '',
  n: '',
  p: '',
  k: '',
  zinc: '',
  rainfall: '',
  water: farmer?.water || 'Moderate',
  season: 'Kharif',
  land: farmer?.land || '',
  previous: ''
});

const cropLabels = {
  rice: 'rice',
  maize: 'maize',
  pulses: 'pulses',
  ragi: 'ragi',
  groundnut: 'groundnut'
};

function getObservations(form, t) {
  const ph = Number(form.ph);
  const notes = [];

  if (ph < 5.5) {
    notes.push(t.acidic);
  } else if (ph > 7.5) {
    notes.push(t.alkaline);
  } else {
    notes.push(t.suitable);
  }

  [
    ['n', 280, t.lowN],
    ['p', 22, t.lowP],
    ['k', 120, t.lowK]
  ].forEach(([key, threshold, message]) => {
    if (form[key] !== '' && Number(form[key]) < threshold) {
      notes.push(message);
    }
  });

  return notes;
}

function getCropOptions(form, t) {
  let crops = Number(form.rainfall) >= 700
    ? ['rice', 'maize', 'pulses']
    : ['ragi', 'groundnut', 'pulses'];

  if (form.water === 'Limited') {
    crops = ['ragi', 'groundnut', 'pulses'];
  }

  return crops.map(key => t[cropLabels[key]]);
}

function SoilPage({
  soil,
  setSoil,
  farmer,
  nav,
  notify,
  language = 'en'
}) {
  const t = translations[language] || translations.en;

  const [form, setForm] = useState(
    () => soil || initialForm(farmer)
  );

  const [report, setReport] = useState(null);
  const [attachment, setAttachment] = useState(
    soil?.reportFileName || ''
  );

  const change = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const analyze = (event) => {
    event.preventDefault();

    const ph = Number(form.ph);

    if (!Number.isFinite(ph) || ph < 0 || ph > 14) {
      notify(t.invalidPh);
      return;
    }

    const result = {
      ...form,
      reportFileName: attachment,
      notes: getObservations(form, t),
      crops: getCropOptions(form, t),
      updated: new Date().toISOString()
    };

    setSoil(result);
    setReport(result);
    notify(t.resultSaved);
  };

  const resetForm = () => {
    setForm(initialForm(farmer));
    setAttachment('');
    setReport(null);
  };

  const viewPrevious = () => {
    setReport({
      ...soil,
      notes: getObservations(soil, t),
      crops: getCropOptions(soil, t)
    });
  };

  const soilTypes = [
    ['Red soil', t.red],
    ['Black cotton soil', t.black],
    ['Laterite soil', t.laterite],
    ['Alluvial soil', t.alluvial],
    ['Sandy soil', t.sandySoil],
    ['Clay soil', t.claySoil],
    ['Other / Unknown', t.other]
  ];

  const textures = [
    ['Sandy', t.sandy],
    ['Sandy loam', t.sandyLoam],
    ['Loam', t.loam],
    ['Clay loam', t.clayLoam],
    ['Clay', t.clay],
    ['Unknown', t.unknown]
  ];

  const seasons = [
    ['Kharif', t.kharif],
    ['Rabi', t.rabi],
    ['Summer', t.summer],
    ['Perennial', t.perennial]
  ];

  const waterOptions = [
    ['Good', t.good],
    ['Moderate', t.moderate],
    ['Limited', t.limited],
    ['Rainfed', t.rainfed]
  ];

  return (
    <>
      <PageIntro
        kicker={t.kicker}
        title={t.title}
        desc={t.desc}
        action={
          <span className="status-pill">
            {t.saved}
          </span>
        }
      />

      <div className="notice-card">
        <b>{t.important}</b> {t.notice}
      </div>

      <form
        className="panel-card form-panel"
        onSubmit={analyze}
      >
        <div className="form-section-title">
          <span>01</span>

          <div>
            <h3>{t.profile}</h3>
            <p>{t.profileDesc}</p>
          </div>
        </div>

        <div className="form-grid">
          <Field label={t.soilType}>
            <select
              name="type"
              value={form.type}
              onChange={change}
            >
              {soilTypes.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.texture}>
            <select
              name="texture"
              value={form.texture}
              onChange={change}
            >
              {textures.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.land}>
            <input
              name="land"
              type="number"
              min="0"
              step="0.01"
              value={form.land}
              onChange={change}
              placeholder="e.g. 2.5"
            />
          </Field>

          <Field label={t.season}>
            <select
              name="season"
              value={form.season}
              onChange={change}
            >
              {seasons.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.water}>
            <select
              name="water"
              value={form.water}
              onChange={change}
            >
              {waterOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.previous}>
            <input
              name="previous"
              value={form.previous}
              onChange={change}
              placeholder="e.g. Ragi"
            />
          </Field>
        </div>

        <div className="form-section-title mt-4">
          <span>02</span>

          <div>
            <h3>{t.soilValues}</h3>
            <p>{t.soilValuesDesc}</p>
          </div>
        </div>

        <label className="upload-control">
          📎 {t.attach}

          <input
            type="file"
            accept="application/pdf,image/*"
            onChange={event => {
              setAttachment(
                event.target.files?.[0]?.name || ''
              );
            }}
          />

          <small>
            {attachment
              ? `${t.selected} ${attachment}`
              : t.reference}
          </small>
        </label>

        <div className="form-grid">
          <Field label={t.ph}>
            <input
              required
              name="ph"
              type="number"
              min="0"
              max="14"
              step="0.1"
              value={form.ph}
              onChange={change}
            />
          </Field>

          <Field label={t.ec}>
            <input
              name="ec"
              type="number"
              min="0"
              step="0.01"
              value={form.ec}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.organic}>
            <input
              name="organic"
              type="number"
              min="0"
              step="0.01"
              value={form.organic}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.nitrogen}>
            <input
              name="n"
              type="number"
              min="0"
              value={form.n}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.phosphorus}>
            <input
              name="p"
              type="number"
              min="0"
              value={form.p}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.potassium}>
            <input
              name="k"
              type="number"
              min="0"
              value={form.k}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.zinc}>
            <input
              name="zinc"
              type="number"
              min="0"
              step="0.01"
              value={form.zinc}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>

          <Field label={t.rainfall}>
            <input
              name="rainfall"
              type="number"
              min="0"
              value={form.rainfall}
              onChange={change}
              placeholder={t.optional}
            />
          </Field>
        </div>

        <div className="form-actions">
          <button
            className="btn-primary"
            type="submit"
          >
            {t.analyze}
          </button>

          <button
            className="btn-outline"
            type="button"
            onClick={resetForm}
          >
            {t.reset}
          </button>
        </div>
      </form>

      {report && (
        <div className="panel-card result-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">
                {t.resultLabel}
              </span>

              <h3>{t.observations}</h3>
            </div>

            <span className="status-pill">
              {t.illustrative}
            </span>
          </div>

          <ul className="result-list">
            {report.notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>

          <h4>{t.cropOptions}</h4>

          <div className="tag-row">
            {report.crops.map(crop => (
              <span className="tag" key={crop}>
                {crop}
              </span>
            ))}
          </div>

          <p className="muted small-text">
            {t.cropDisclaimer}
          </p>

          <button
            className="btn-primary"
            type="button"
            onClick={() => nav('crops')}
          >
            {t.cropPlanner}
          </button>
        </div>
      )}

      {soil && !report && (
        <div className="panel-card">
          <b>{t.savedReport}</b>

          <p className="muted">
            {t.lastSaved}{' '}
            {new Date(soil.updated).toLocaleString(
              language === 'kn'
                ? 'kn-IN'
                : language === 'hi'
                  ? 'hi-IN'
                  : 'en-IN'
            )}
          </p>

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
