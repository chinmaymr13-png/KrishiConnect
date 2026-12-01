
import React, { useState } from 'react';
import { PageIntro, Field } from '../components/Shared';

const translations = {
  en: {
    kicker: 'CROP PROTECTION',
    title: 'Disease & symptom checker',
    desc: 'Record symptoms and attach a crop photo to organise a guided field inspection.',
    status: 'Browser-based assessment',
    important: 'Important limitation:',
    limitation: "This frontend does not run KrushiConnect's AI image-diagnosis model. This tool is a symptom checklist, not an AI diagnosis. It cannot identify a pathogen from a photo or prescribe treatment. Confirm suspected disease with a KVK, agriculture officer or qualified plant-health expert.",
    newCase: 'NEW CASE',
    describe: 'Describe the affected crop',
    crop: 'Crop name',
    cropPlaceholder: 'e.g. Tomato, Ragi, Paddy',
    stage: 'Growth stage',
    district: 'District / location',
    districtPlaceholder: 'District',
    symptoms: 'Select visible symptoms',
    observations: 'Additional observations',
    observationsPlaceholder: 'When did it start? Which leaves or plant parts are affected? Is it spreading? Recent rain or spraying?',
    attach: 'Attach crop photograph',
    photoNote: 'Photo is kept for this session only; it is not analysed by a vision model.',
    selected: 'Selected:',
    checklist: 'FIELD CHECKLIST',
    observe: 'What to observe',
    checklistItems: [
      'Compare affected and healthy plants of the same variety.',
      'Check whether the problem began after rain, irrigation, fertilizer or spraying.',
      'Look for insects, eggs, webbing, fungal growth or water-soaked lesions.',
      'Record the percentage of plants affected and how quickly symptoms spread.'
    ],
    expertNote: 'A clear field history often helps an expert distinguish disease, pest damage, nutrient deficiency and environmental stress.',
    create: 'Create symptom assessment →',
    reset: 'Reset',
    result: 'GUIDED OBSERVATIONS',
    possible: 'possible causes to investigate',
    notDiagnosis: 'Not a diagnosis',
    nextChecks: 'Recommended next checks',
    saved: 'Saved',
    noLocation: 'Location not provided',
    history: 'LOCAL HISTORY',
    previous: 'Previous symptom records',
    descriptionOnly: 'Description only',
    locationNotSet: 'Location not set',
    enterError: 'Enter the crop and at least one symptom.',
    imageError: 'Choose an image smaller than 5 MB.',
    savedMessage: 'Symptom assessment saved on this device.',
    stages: [
      'Not yet sown',
      'Seedling',
      'Vegetative growth',
      'Flowering',
      'Fruiting / grain filling',
      'Maturity'
    ],
    symptomOptions: [
      'Yellowing leaves',
      'Brown or black spots',
      'Wilting',
      'Holes or chewed leaves',
      'Stunted growth',
      'Rot or mould',
      'Curling or distorted leaves',
      'Poor flowering or fruit set'
    ],
    causes: [
      'Nutrient imbalance, soil pH issue or root stress may be involved. Compare affected old and new leaves and review a recent soil test.',
      'Waterlogging, poor drainage, root injury or a wilt-related disease are possible. Check soil moisture and the root collar before changing irrigation.',
      'Leaf-spot pathogens or chewing insects may be involved. Inspect both sides of leaves and look for insects, frass or spreading lesions.',
      'Moisture stress, pollination conditions, nutrient imbalance or pest damage may affect flowering and fruit set.',
      'The description is not enough to narrow down likely causes. Record when symptoms began, which plant parts are affected and whether the pattern is spreading.'
    ],
    nextSteps: [
      'Photograph both healthy and affected plants in good daylight, including close-ups and the whole plant.',
      'Check whether symptoms occur in patches, field edges or across the entire plot.',
      'Inspect leaf undersides, stems, roots and soil moisture; note recent rainfall and spray history.',
      'Avoid applying pesticides or mixing products until the pest or disease is identified and a locally approved treatment is confirmed.'
    ]
  },

  kn: {
    kicker: 'ಬೆಳೆ ರಕ್ಷಣೆ',
    title: 'ರೋಗ ಮತ್ತು ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನೆ',
    desc: 'ಲಕ್ಷಣಗಳನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ಬೆಳೆ ಫೋಟೋ ಸೇರಿಸಿ ಹೊಲದ ಪರಿಶೀಲನೆಯನ್ನು ಕ್ರಮಬದ್ಧಗೊಳಿಸಿ.',
    status: 'ಬ್ರೌಸರ್ ಆಧಾರಿತ ಪರಿಶೀಲನೆ',
    important: 'ಪ್ರಮುಖ ಮಿತಿ:',
    limitation: 'ಈ ಫ್ರಂಟ್‌ಎಂಡ್‌ನಲ್ಲಿ KrushiConnect ನ AI ಚಿತ್ರ ರೋಗನಿರ್ಣಯ ಮಾದರಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದಿಲ್ಲ. ಕೆಳಗಿನ ಸಾಧನವು ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ ಮಾತ್ರ; ಇದು AI ರೋಗನಿರ್ಣಯವಲ್ಲ. ಫೋಟೋದಿಂದ ರೋಗಕಾರಕವನ್ನು ಗುರುತಿಸಲು ಅಥವಾ ಚಿಕಿತ್ಸೆಯನ್ನು ಸೂಚಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಶಂಕಿತ ರೋಗವನ್ನು KVK, ಕೃಷಿ ಅಧಿಕಾರಿ ಅಥವಾ ಅರ್ಹ ಸಸ್ಯ ಆರೋಗ್ಯ ತಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    newCase: 'ಹೊಸ ಪ್ರಕರಣ',
    describe: 'ಬಾಧಿತ ಬೆಳೆಯ ವಿವರ ನೀಡಿ',
    crop: 'ಬೆಳೆಯ ಹೆಸರು',
    cropPlaceholder: 'ಉದಾ: ಟೊಮೆಟೊ, ರಾಗಿ, ಭತ್ತ',
    stage: 'ಬೆಳವಣಿಗೆಯ ಹಂತ',
    district: 'ಜಿಲ್ಲೆ / ಸ್ಥಳ',
    districtPlaceholder: 'ಜಿಲ್ಲೆ',
    symptoms: 'ಕಾಣುವ ಲಕ್ಷಣಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    observations: 'ಹೆಚ್ಚುವರಿ ಅವಲೋಕನಗಳು',
    observationsPlaceholder: 'ಇದು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು? ಯಾವ ಎಲೆಗಳು ಅಥವಾ ಸಸ್ಯದ ಭಾಗಗಳು ಬಾಧಿತವಾಗಿವೆ? ಹರಡುತ್ತಿದೆಯೇ? ಇತ್ತೀಚಿನ ಮಳೆ ಅಥವಾ ಸಿಂಪಡಣೆ?',
    attach: 'ಬೆಳೆಯ ಫೋಟೋ ಸೇರಿಸಿ',
    photoNote: 'ಫೋಟೋ ಈ ಸೆಷನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ; ಯಾವುದೇ ಚಿತ್ರ ವಿಶ್ಲೇಷಣಾ ಮಾದರಿಯಿಂದ ಪರಿಶೀಲಿಸಲಾಗುವುದಿಲ್ಲ.',
    selected: 'ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ:',
    checklist: 'ಹೊಲದ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ',
    observe: 'ಏನನ್ನು ಗಮನಿಸಬೇಕು?',
    checklistItems: [
      'ಒಂದೇ ತಳಿಯ ಆರೋಗ್ಯಕರ ಮತ್ತು ಬಾಧಿತ ಗಿಡಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ.',
      'ಮಳೆ, ನೀರಾವರಿ, ಗೊಬ್ಬರ ಅಥವಾ ಸಿಂಪಡಣೆಯ ನಂತರ ಸಮಸ್ಯೆ ಪ್ರಾರಂಭವಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
      'ಕೀಟಗಳು, ಮೊಟ್ಟೆಗಳು, ಜಾಲ, ಶಿಲೀಂಧ್ರ ಬೆಳವಣಿಗೆ ಅಥವಾ ನೀರು ತುಂಬಿದ ಗಾಯಗಳನ್ನು ಗಮನಿಸಿ.',
      'ಎಷ್ಟು ಶೇಕಡಾ ಗಿಡಗಳು ಬಾಧಿತವಾಗಿವೆ ಮತ್ತು ಲಕ್ಷಣಗಳು ಎಷ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತಿವೆ ಎಂಬುದನ್ನು ದಾಖಲಿಸಿ.'
    ],
    expertNote: 'ಹೊಲದ ಸ್ಪಷ್ಟ ಇತಿಹಾಸವು ರೋಗ, ಕೀಟ ಹಾನಿ, ಪೋಷಕಾಂಶಗಳ ಕೊರತೆ ಮತ್ತು ಪರಿಸರದ ಒತ್ತಡವನ್ನು ಪ್ರತ್ಯೇಕಿಸಲು ತಜ್ಞರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    create: 'ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನೆ ರಚಿಸಿ →',
    reset: 'ಮರುಹೊಂದಿಸಿ',
    result: 'ಮಾರ್ಗದರ್ಶಿತ ಅವಲೋಕನಗಳು',
    possible: 'ಪರಿಶೀಲಿಸಬೇಕಾದ ಸಂಭವನೀಯ ಕಾರಣಗಳು',
    notDiagnosis: 'ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ',
    nextChecks: 'ಮುಂದಿನ ಶಿಫಾರಸು ಮಾಡಲಾದ ಪರಿಶೀಲನೆಗಳು',
    saved: 'ಉಳಿಸಲಾಗಿದೆ',
    noLocation: 'ಸ್ಥಳ ನೀಡಲಾಗಿಲ್ಲ',
    history: 'ಸ್ಥಳೀಯ ಇತಿಹಾಸ',
    previous: 'ಹಿಂದಿನ ಲಕ್ಷಣಗಳ ದಾಖಲೆಗಳು',
    descriptionOnly: 'ವಿವರಣೆ ಮಾತ್ರ',
    locationNotSet: 'ಸ್ಥಳ ಹೊಂದಿಸಲಾಗಿಲ್ಲ',
    enterError: 'ಬೆಳೆಯ ಹೆಸರನ್ನು ಮತ್ತು ಕನಿಷ್ಠ ಒಂದು ಲಕ್ಷಣವನ್ನು ನಮೂದಿಸಿ.',
    imageError: '5 MB ಗಿಂತ ಚಿಕ್ಕದಾದ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    savedMessage: 'ಲಕ್ಷಣಗಳ ಪರಿಶೀಲನೆಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
    stages: [
      'ಇನ್ನೂ ಬಿತ್ತನೆ ಮಾಡಿಲ್ಲ',
      'ಸಸಿ ಹಂತ',
      'ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ',
      'ಹೂಬಿಡುವಿಕೆ',
      'ಹಣ್ಣು / ಕಾಳು ತುಂಬುವ ಹಂತ',
      'ಪಕ್ವತೆ'
    ],
    symptomOptions: [
      'ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು',
      'ಕಂದು ಅಥವಾ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು',
      'ಗಿಡ ಬಾಡುವುದು',
      'ಎಲೆಗಳಲ್ಲಿ ರಂಧ್ರಗಳು ಅಥವಾ ಕಚ್ಚಿದ ಗುರುತುಗಳು',
      'ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುವುದು',
      'ಕೊಳೆತ ಅಥವಾ ಬೂಷ್ಟು',
      'ಎಲೆಗಳು ಮುದುಡುವುದು ಅಥವಾ ಆಕಾರ ಬದಲಾಗುವುದು',
      'ಕಡಿಮೆ ಹೂಬಿಡುವಿಕೆ ಅಥವಾ ಹಣ್ಣು ಕಟ್ಟುವಿಕೆ'
    ],
    causes: [
      'ಪೋಷಕಾಂಶಗಳ ಅಸಮತೋಲನ, ಮಣ್ಣಿನ pH ಸಮಸ್ಯೆ ಅಥವಾ ಬೇರುಗಳ ಒತ್ತಡ ಕಾರಣವಾಗಿರಬಹುದು. ಬಾಧಿತ ಹಳೆಯ ಮತ್ತು ಹೊಸ ಎಲೆಗಳನ್ನು ಹೋಲಿಸಿ, ಇತ್ತೀಚಿನ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ನೀರು ನಿಲ್ಲುವುದು, ಕಳಪೆ ಒಳಚರಂಡಿ, ಬೇರುಗಳಿಗೆ ಹಾನಿ ಅಥವಾ ಬಾಡುವಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ ರೋಗ ಸಾಧ್ಯತೆಗಳಿವೆ. ನೀರಾವರಿ ಬದಲಿಸುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಕಾಂಡದ ಬುಡವನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ಎಲೆ ಚುಕ್ಕೆ ರೋಗಕಾರಕಗಳು ಅಥವಾ ಎಲೆ ತಿನ್ನುವ ಕೀಟಗಳು ಕಾರಣವಾಗಿರಬಹುದು. ಎಲೆಗಳ ಎರಡೂ ಬದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಕೀಟಗಳು, ಕೀಟಗಳ ಮಲ ಅಥವಾ ಹರಡುತ್ತಿರುವ ಗಾಯಗಳನ್ನು ಗಮನಿಸಿ.',
      'ತೇವಾಂಶದ ಒತ್ತಡ, ಪರಾಗಸ್ಪರ್ಶದ ಪರಿಸ್ಥಿತಿ, ಪೋಷಕಾಂಶಗಳ ಅಸಮತೋಲನ ಅಥವಾ ಕೀಟ ಹಾನಿ ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಹಣ್ಣು ಕಟ್ಟುವಿಕೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು.',
      'ನೀಡಿರುವ ವಿವರಣೆಯಿಂದ ನಿಖರವಾದ ಕಾರಣವನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಲಕ್ಷಣಗಳು ಯಾವಾಗ ಪ್ರಾರಂಭವಾದವು, ಯಾವ ಭಾಗಗಳು ಬಾಧಿತವಾಗಿವೆ ಮತ್ತು ಸಮಸ್ಯೆ ಹರಡುತ್ತಿದೆಯೇ ಎಂಬುದನ್ನು ದಾಖಲಿಸಿ.'
    ],
    nextSteps: [
      'ಉತ್ತಮ ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಆರೋಗ್ಯಕರ ಮತ್ತು ಬಾಧಿತ ಗಿಡಗಳ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ. ಹತ್ತಿರದ ಚಿತ್ರಗಳ ಜೊತೆಗೆ ಇಡೀ ಗಿಡದ ಚಿತ್ರವನ್ನೂ ತೆಗೆದುಕೊಳ್ಳಿ.',
      'ಲಕ್ಷಣಗಳು ಕೆಲವು ಪ್ರದೇಶಗಳಲ್ಲಿ, ಹೊಲದ ಅಂಚಿನಲ್ಲಿ ಅಥವಾ ಇಡೀ ಹೊಲದಲ್ಲಿ ಕಾಣಿಸುತ್ತಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
      'ಎಲೆಗಳ ಕೆಳಭಾಗ, ಕಾಂಡ, ಬೇರುಗಳು ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ. ಇತ್ತೀಚಿನ ಮಳೆ ಮತ್ತು ಸಿಂಪಡಣೆಯ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಿ.',
      'ಕೀಟ ಅಥವಾ ರೋಗವನ್ನು ಗುರುತಿಸಿ ಸ್ಥಳೀಯವಾಗಿ ಅನುಮೋದಿತ ಚಿಕಿತ್ಸೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವವರೆಗೆ ಕೀಟನಾಶಕಗಳನ್ನು ಬಳಸಬೇಡಿ ಅಥವಾ ಉತ್ಪನ್ನಗಳನ್ನು ಮಿಶ್ರಣ ಮಾಡಬೇಡಿ.'
    ]
  },

  hi: {
    kicker: 'फसल सुरक्षा',
    title: 'रोग और लक्षण जाँच',
    desc: 'लक्षण दर्ज करें और खेत की व्यवस्थित जाँच के लिए फसल की तस्वीर जोड़ें।',
    status: 'ब्राउज़र आधारित जाँच',
    important: 'महत्वपूर्ण सीमा:',
    limitation: 'इस फ्रंटएंड में KrushiConnect का AI इमेज-डायग्नोसिस मॉडल काम नहीं करता है। यह उपकरण केवल लक्षणों की जाँच सूची है, AI निदान नहीं। यह तस्वीर से रोगजनक की पहचान या उपचार की सलाह नहीं दे सकता। संदिग्ध रोग की पुष्टि KVK, कृषि अधिकारी या योग्य पौधा-स्वास्थ्य विशेषज्ञ से करें।',
    newCase: 'नया मामला',
    describe: 'प्रभावित फसल का विवरण दें',
    crop: 'फसल का नाम',
    cropPlaceholder: 'जैसे: टमाटर, रागी, धान',
    stage: 'विकास का चरण',
    district: 'जिला / स्थान',
    districtPlaceholder: 'जिला',
    symptoms: 'दिखाई देने वाले लक्षण चुनें',
    observations: 'अतिरिक्त जानकारी',
    observationsPlaceholder: 'यह कब शुरू हुआ? कौन-सी पत्तियाँ या पौधे के हिस्से प्रभावित हैं? क्या यह फैल रहा है? हाल की बारिश या छिड़काव?',
    attach: 'फसल की तस्वीर जोड़ें',
    photoNote: 'तस्वीर केवल इस सत्र में रखी जाती है; इसका विश्लेषण किसी विज़न मॉडल द्वारा नहीं किया जाता।',
    selected: 'चुना गया:',
    checklist: 'खेत जाँच सूची',
    observe: 'किन बातों पर ध्यान दें',
    checklistItems: [
      'एक ही किस्म के प्रभावित और स्वस्थ पौधों की तुलना करें।',
      'जाँचें कि समस्या बारिश, सिंचाई, उर्वरक या छिड़काव के बाद शुरू हुई या नहीं।',
      'कीड़े, अंडे, जाले, फफूँद या पानी से भीगे घाव देखें।',
      'प्रभावित पौधों का प्रतिशत और लक्षण कितनी तेज़ी से फैल रहे हैं, दर्ज करें।'
    ],
    expertNote: 'खेत का स्पष्ट इतिहास विशेषज्ञ को रोग, कीट क्षति, पोषक तत्वों की कमी और पर्यावरणीय तनाव में अंतर करने में मदद करता है।',
    create: 'लक्षणों का आकलन बनाएँ →',
    reset: 'रीसेट करें',
    result: 'मार्गदर्शित अवलोकन',
    possible: 'जाँच करने योग्य संभावित कारण',
    notDiagnosis: 'यह निदान नहीं है',
    nextChecks: 'आगे की सुझाई गई जाँच',
    saved: 'सहेजा गया',
    noLocation: 'स्थान नहीं दिया गया',
    history: 'स्थानीय इतिहास',
    previous: 'पिछले लक्षण रिकॉर्ड',
    descriptionOnly: 'केवल विवरण',
    locationNotSet: 'स्थान निर्धारित नहीं है',
    enterError: 'फसल का नाम और कम से कम एक लक्षण दर्ज करें।',
    imageError: '5 MB से छोटी तस्वीर चुनें।',
    savedMessage: 'लक्षणों का आकलन इस डिवाइस पर सहेजा गया।',
    stages: [
      'अभी बुवाई नहीं हुई',
      'पौध अवस्था',
      'वानस्पतिक विकास',
      'फूल आना',
      'फल लगना / दाना भरना',
      'परिपक्वता'
    ],
    symptomOptions: [
      'पत्तियों का पीला होना',
      'भूरे या काले धब्बे',
      'मुरझाना',
      'पत्तियों में छेद या कुतरने के निशान',
      'रुकी हुई वृद्धि',
      'सड़न या फफूँद',
      'मुड़ी हुई या विकृत पत्तियाँ',
      'कम फूल आना या फल लगना'
    ],
    causes: [
      'पोषक तत्वों का असंतुलन, मिट्टी के pH की समस्या या जड़ों पर तनाव कारण हो सकते हैं। प्रभावित पुरानी और नई पत्तियों की तुलना करें और हाल की मिट्टी जाँच रिपोर्ट देखें।',
      'जलभराव, खराब जल निकासी, जड़ों को चोट या मुरझाने से जुड़ी बीमारी संभव है। सिंचाई बदलने से पहले मिट्टी की नमी और तने के आधार की जाँच करें।',
      'पत्ती धब्बा रोगजनक या पत्तियाँ खाने वाले कीट कारण हो सकते हैं। पत्तियों के दोनों तरफ देखें और कीड़े, कीटों का मल या फैलते घाव जाँचें।',
      'नमी का तनाव, परागण की स्थिति, पोषक तत्वों का असंतुलन या कीट क्षति फूल आने और फल लगने को प्रभावित कर सकती है।',
      'दिए गए विवरण से संभावित कारणों को सीमित करना संभव नहीं है। लक्षण कब शुरू हुए, पौधे के कौन-से हिस्से प्रभावित हैं और क्या समस्या फैल रही है, यह दर्ज करें।'
    ],
    nextSteps: [
      'अच्छी दिन की रोशनी में स्वस्थ और प्रभावित पौधों की तस्वीर लें। पास से तस्वीरों के साथ पूरे पौधे की तस्वीर भी लें।',
      'जाँचें कि लक्षण कुछ हिस्सों, खेत के किनारों या पूरे खेत में दिखाई दे रहे हैं।',
      'पत्तियों के नीचे, तने, जड़ों और मिट्टी की नमी की जाँच करें। हाल की बारिश और छिड़काव का इतिहास दर्ज करें।',
      'कीट या रोग की पहचान और स्थानीय रूप से स्वीकृत उपचार की पुष्टि होने तक कीटनाशक न डालें और उत्पादों को न मिलाएँ।'
    ]
  }
};

const stageKeys = [
  'Not yet sown',
  'Seedling',
  'Vegetative growth',
  'Flowering',
  'Fruiting / grain filling',
  'Maturity'
];

const symptomKeys = [
  'Yellowing leaves',
  'Brown or black spots',
  'Wilting',
  'Holes or chewed leaves',
  'Stunted growth',
  'Rot or mould',
  'Curling or distorted leaves',
  'Poor flowering or fruit set'
];

function formatDate(value, language) {
  const locale = language === 'kn'
    ? 'kn-IN'
    : language === 'hi'
      ? 'hi-IN'
      : 'en-IN';

  return new Date(value).toLocaleDateString(locale);
}

function formatDateTime(value, language) {
  const locale = language === 'kn'
    ? 'kn-IN'
    : language === 'hi'
      ? 'hi-IN'
      : 'en-IN';

  return new Date(value).toLocaleString(locale);
}

function CropDiagnosis({ farmer, diagnoses, setDiagnoses, notify, language = 'en' }) {
  const lang = translations[language] ? language : 'en';
  const t = translations[lang];

  const [crop, setCrop] = useState('');
  const [stage, setStage] = useState('Vegetative growth');
  const [district, setDistrict] = useState(farmer.district || '');
  const [symptoms, setSymptoms] = useState([]);
  const [details, setDetails] = useState('');
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);

  const toggle = (symptom) => {
    setSymptoms(old =>
      old.includes(symptom)
        ? old.filter(x => x !== symptom)
        : [...old, symptom]
    );
  };

  const assess = (e) => {
    e.preventDefault();

    if (!crop.trim() || (!symptoms.length && !details.trim())) {
      notify(t.enterError);
      return;
    }

    const causes = [];

    if (symptoms.some(x =>
      ['Yellowing leaves', 'Stunted growth', 'Curling or distorted leaves'].includes(x)
    )) {
      causes.push(t.causes[0]);
    }

    if (symptoms.some(x =>
      ['Wilting', 'Rot or mould'].includes(x)
    )) {
      causes.push(t.causes[1]);
    }

    if (symptoms.some(x =>
      ['Brown or black spots', 'Holes or chewed leaves'].includes(x)
    )) {
      causes.push(t.causes[2]);
    }

    if (symptoms.includes('Poor flowering or fruit set')) {
      causes.push(t.causes[3]);
    }

    if (!causes.length) {
      causes.push(t.causes[4]);
    }

    const record = {
      id: Date.now(),
      crop,
      stage,
      district,
      symptoms,
      details,
      imageName: image?.name || '',
      created: new Date().toISOString(),
      causes,
      nextSteps: t.nextSteps
    };

    setResult(record);
    setDiagnoses([record, ...diagnoses]);
    notify(t.savedMessage);
  };

  const preview = (file) => {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      notify(t.imageError);
      return;
    }

    setImage(file);
  };

  const reset = () => {
    setSymptoms([]);
    setDetails('');
    setImage(null);
    setResult(null);
    setCrop('');
    setStage('Vegetative growth');
  };

  const translatedSymptoms = (items) =>
    items.map(item => {
      const index = symptomKeys.indexOf(item);
      return index >= 0 ? t.symptomOptions[index] : item;
    });

  return (
    <>
      <PageIntro
        kicker={t.kicker}
        title={t.title}
        desc={t.desc}
        action={<span className="status-pill">{t.status}</span>}
      />

      <div className="notice-card warning">
        <b>{t.important}</b> {t.limitation}
      </div>

      <div className="two-col">
        <form className="panel-card" onSubmit={assess}>
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.newCase}</span>
              <h3>{t.describe}</h3>
            </div>
            <span className="panel-icon">🌿</span>
          </div>

          <div className="form-grid">
            <Field label={t.crop}>
              <input
                value={crop}
                onChange={e => setCrop(e.target.value)}
                placeholder={t.cropPlaceholder}
                required
              />
            </Field>

            <Field label={t.stage}>
              <select
                value={stage}
                onChange={e => setStage(e.target.value)}
              >
                {stageKeys.map((key, index) => (
                  <option key={key} value={key}>
                    {t.stages[index]}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t.district}>
              <input
                value={district}
                onChange={e => setDistrict(e.target.value)}
                placeholder={t.districtPlaceholder}
              />
            </Field>
          </div>

          <div className="form-label mt-3">{t.symptoms}</div>

          <div className="check-grid symptom-grid">
            {symptomKeys.map((symptom, index) => (
              <label className="check-item" key={symptom}>
                <input
                  type="checkbox"
                  checked={symptoms.includes(symptom)}
                  onChange={() => toggle(symptom)}
                />
                {t.symptomOptions[index]}
              </label>
            ))}
          </div>

          <Field label={t.observations}>
            <textarea
              rows="4"
              value={details}
              onChange={e => setDetails(e.target.value)}
              placeholder={t.observationsPlaceholder}
            />
          </Field>

          <label className="upload-control mt-3">
            📷 {t.attach}

            <input
              type="file"
              accept="image/*"
              onChange={e => preview(e.target.files?.[0])}
            />

            <small>
              {image
                ? `${t.selected} ${image.name}`
                : t.photoNote}
            </small>
          </label>

          {image && (
            <img
              className="diagnosis-preview"
              src={URL.createObjectURL(image)}
              alt="Selected crop symptom preview"
            />
          )}

          <div className="form-actions">
            <button className="btn-primary">
              {t.create}
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={reset}
            >
              {t.reset}
            </button>
          </div>
        </form>

        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.checklist}</span>
              <h3>{t.observe}</h3>
            </div>
            <span className="panel-icon">🔎</span>
          </div>

          <ul className="result-list">
            {t.checklistItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="muted small-text">{t.expertNote}</p>
        </div>
      </div>

      {result && (
        <div className="panel-card result-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.result}</span>
              <h3>{result.crop} · {t.possible}</h3>
            </div>
            <span className="status-pill">{t.notDiagnosis}</span>
          </div>

          <ul className="result-list">
            {result.causes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>{t.nextChecks}</h4>

          <ul className="result-list">
            {result.nextSteps.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="muted small-text">
            {t.saved} {formatDateTime(result.created, lang)}
            {' · '}
            {result.district || t.noLocation}
            {' · '}
            {t.stages[stageKeys.indexOf(result.stage)] || result.stage}
          </p>
        </div>
      )}

      {diagnoses.length > 0 && (
        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.history}</span>
              <h3>{t.previous}</h3>
            </div>
            <span className="count-pill">{diagnoses.length}</span>
          </div>

          {diagnoses.slice(0, 8).map(record => (
            <div className="activity-row" key={record.id}>
              <span className="activity-bullet" />

              <div>
                <b>
                  {record.crop}
                  {' · '}
                  {record.symptoms?.length
                    ? translatedSymptoms(record.symptoms).join(', ')
                    : t.descriptionOnly}
                </b>

                <p>
                  {formatDate(record.created, lang)}
                  {' · '}
                  {record.district || t.locationNotSet}
                </p>
              </div>

              <button
                type="button"
                className="mini-delete"
                aria-label="Delete symptom record"
                onClick={() =>
                  setDiagnoses(diagnoses.filter(x => x.id !== record.id))
                }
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

export default CropDiagnosis;
