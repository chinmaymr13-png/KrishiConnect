
import React, { useState } from 'react';
import { Empty, Field } from '../components/Shared';
import { cropLibrary, stageLibrary } from '../data.js';
import { dateISO, plusDays } from '../utils';

const translations = {
  en: {
    kicker: 'FROM SOWING TO HARVEST',
    title: 'Keep your crop journey organised',
    desc: 'Create a crop timeline, follow growth stages and record important field activities.',
    saved: 'Saved in this browser',
    planner: 'CROP PLANNER',
    create: 'Create a growing plan',
    chooseCrop: 'Choose crop',
    plantingDate: 'Planting / sowing date',
    duration: 'Estimated crop duration',
    durationNote: "Indicative planning value from KrishiConnect's crop library; variety and local conditions can change the duration.",
    reminders: 'Reminder preferences',
    watering: 'Watering',
    fertilizer: 'Fertilizer',
    pest: 'Pest scouting',
    generate: 'Generate crop timeline →',
    myCrops: 'MY CROPS',
    activePlans: 'Active crop plans',
    sown: 'Sown',
    harvestEstimate: 'Harvest estimate',
    dayCycle: 'day planning cycle',
    noPlans: 'No crop plans saved yet. Create your first timeline.',
    chooseRice: 'Choose Rice',
    growthStages: 'GROWTH STAGES',
    timeline: 'crop timeline',
    planningGuide: 'Planning guide',
    notice: 'Crop schedules are generic planning prompts, not agronomic prescriptions. Follow local agricultural university/KVK advice for variety-specific irrigation and fertilizer rates.',
    diary: 'FIELD DIARY',
    record: 'Record a farming activity',
    activity: 'Activity',
    date: 'Date',
    crop: 'Crop',
    notes: 'Notes',
    cropPlaceholder: 'e.g. Ragi',
    notesPlaceholder: 'What happened in the field?',
    saveActivity: 'Save activity',
    farmActivity: 'Farm activity',
    planCreated: 'Crop plan created and saved.',
    activitySaved: 'Farm activity saved.',
    stages: [
      ['Field preparation', 'Prepare field drainage and seedbed. Check seed quality and field readiness. Confirm local basal nutrient recommendations.'],
      ['Establishment', 'Check plant stand and emergence. Monitor weeds and seedling stress. Inspect for early pest or disease signs.'],
      ['Vegetative growth', 'Monitor canopy growth and weeds. Check moisture conditions across the field. Review nutrient needs using local guidance.'],
      ['Reproductive phase', 'Monitor flowering and fruit/grain set. Scout for pests and disease frequently. Avoid severe moisture stress.'],
      ['Maturity and harvest', 'Check maturity signs before harvest. Plan drying, storage and transport. Record harvest quantity and quality.']
    ],
    pulseStages: [
      ['Land preparation', 'Prepare loose, well-drained soil for root spread and pegging.'],
      ['Early establishment', 'Protect emergence and avoid early stand loss.'],
      ['Vegetative spread', 'Support foliage growth and maintain balanced moisture.'],
      ['Flowering and pod set', 'Watch for pests, disease and moisture stress.'],
      ['Pod fill and harvest', 'Confirm maturity before harvesting and drying.']
    ],
    cashStages: [
      ['Field setup and planting', 'Prepare the field and establish healthy planting rows.'],
      ['Stand build-up', 'Correct gaps and manage early weed competition.'],
      ['Vegetative expansion', 'Monitor irrigation and nutrient requirements.'],
      ['Yield formation', 'Protect the crop during its main yield-building stage.'],
      ['Maturity and harvest', 'Plan harvest timing to protect quality and reduce losses.']
    ],
    fruitStages: [
      ['Pit preparation and planting', 'Prepare healthy planting pits and drainage.'],
      ['Establishment care', 'Maintain root establishment and moisture balance.'],
      ['Vegetative build-up', 'Monitor canopy health and nutrition.'],
      ['Yield development', 'Protect fruit development from stress.'],
      ['Harvest window', 'Harvest at suitable maturity for handling and market quality.']
    ],
    plantationStages: [
      ['Site preparation', 'Prepare pits, drainage and long-term root support.'],
      ['Establishment phase', 'Maintain plant survival and moisture balance.'],
      ['Vegetative maintenance', 'Monitor canopy health and nutrient needs.'],
      ['Productive support', 'Maintain Crop Diary and monitor pest pressure.'],
      ['Harvest cycle', 'Harvest mature produce and plan the next maintenance round.']
    ],
    vegetableStages: [
      ['Nursery and field preparation', 'Raise healthy seedlings and prepare a well-drained field.'],
      ['Transplant establishment', 'Reduce transplant shock and maintain early survival.'],
      ['Vegetative growth', 'Monitor canopy growth, staking and nutrition.'],
      ['Flowering and fruit set', 'Protect flowering and fruit set from stress.'],
      ['Fruit development and harvest', 'Maintain fruit quality and harvest in planned rounds.']
    ],
    activities: {
      Irrigation: 'Irrigation',
      'Fertilizer application': 'Fertilizer application',
      Weeding: 'Weeding',
      'Pest scouting': 'Pest scouting',
      Spraying: 'Spraying',
      'Sowing / planting': 'Sowing / planting',
      Harvest: 'Harvest',
      Other: 'Other'
    }
  },

  kn: {
    kicker: 'ಬಿತ್ತನೆಯಿಂದ ಕೊಯ್ಲಿನವರೆಗೆ',
    title: 'ನಿಮ್ಮ ಬೆಳೆ ಬೆಳವಣಿಗೆಯನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ನಿರ್ವಹಿಸಿ',
    desc: 'ಬೆಳೆ ವೇಳಾಪಟ್ಟಿಯನ್ನು ರಚಿಸಿ, ಬೆಳವಣಿಗೆಯ ಹಂತಗಳನ್ನು ಗಮನಿಸಿ ಮತ್ತು ಕೃಷಿ ಚಟುವಟಿಕೆಗಳನ್ನು ದಾಖಲಿಸಿ.',
    saved: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ',
    planner: 'ಬೆಳೆ ಯೋಜನೆ',
    create: 'ಬೆಳೆ ಬೆಳವಣಿಗೆ ಯೋಜನೆ ರಚಿಸಿ',
    chooseCrop: 'ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    plantingDate: 'ನಾಟಿ / ಬಿತ್ತನೆ ದಿನಾಂಕ',
    duration: 'ಅಂದಾಜು ಬೆಳೆ ಅವಧಿ',
    durationNote: 'KrishiConnect ಬೆಳೆ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸಾಮಾನ್ಯ ಯೋಜನಾ ಅವಧಿ. ತಳಿ ಮತ್ತು ಸ್ಥಳೀಯ ಪರಿಸ್ಥಿತಿಗಳಿಂದ ಅವಧಿ ಬದಲಾಗಬಹುದು.',
    reminders: 'ಜ್ಞಾಪನೆಗಳ ಆಯ್ಕೆಗಳು',
    watering: 'ನೀರುಣಿಸುವುದು',
    fertilizer: 'ಗೊಬ್ಬರ',
    pest: 'ಕೀಟಗಳ ಪರಿಶೀಲನೆ',
    generate: 'ಬೆಳೆ ವೇಳಾಪಟ್ಟಿ ರಚಿಸಿ →',
    myCrops: 'ನನ್ನ ಬೆಳೆಗಳು',
    activePlans: 'ಪ್ರಸ್ತುತ ಬೆಳೆ ಯೋಜನೆಗಳು',
    sown: 'ಬಿತ್ತಿದ ದಿನಾಂಕ',
    harvestEstimate: 'ಅಂದಾಜು ಕೊಯ್ಲು',
    dayCycle: 'ದಿನಗಳ ಯೋಜನಾ ಅವಧಿ',
    noPlans: 'ಇನ್ನೂ ಯಾವುದೇ ಬೆಳೆ ಯೋಜನೆಗಳನ್ನು ಉಳಿಸಿಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ವೇಳಾಪಟ್ಟಿಯನ್ನು ರಚಿಸಿ.',
    chooseRice: 'ಭತ್ತ ಆಯ್ಕೆಮಾಡಿ',
    growthStages: 'ಬೆಳವಣಿಗೆಯ ಹಂತಗಳು',
    timeline: 'ಬೆಳೆ ವೇಳಾಪಟ್ಟಿ',
    planningGuide: 'ಯೋಜನಾ ಮಾರ್ಗದರ್ಶಿ',
    notice: 'ಬೆಳೆ ವೇಳಾಪಟ್ಟಿಗಳು ಸಾಮಾನ್ಯ ಯೋಜನಾ ಸೂಚನೆಗಳಾಗಿವೆ; ಇವು ಕೃಷಿ ತಜ್ಞರ ನಿರ್ದಿಷ್ಟ ಸಲಹೆಗಳಲ್ಲ. ತಳಿಗೆ ಅನುಗುಣವಾದ ನೀರಾವರಿ ಮತ್ತು ಗೊಬ್ಬರದ ಪ್ರಮಾಣಕ್ಕಾಗಿ ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಶ್ವವಿದ್ಯಾಲಯ ಅಥವಾ KVK ಸಲಹೆ ಪಡೆಯಿರಿ.',
    diary: 'ಕೃಷಿ ದಿನಚರಿ',
    record: 'ಕೃಷಿ ಚಟುವಟಿಕೆಯನ್ನು ದಾಖಲಿಸಿ',
    activity: 'ಚಟುವಟಿಕೆ',
    date: 'ದಿನಾಂಕ',
    crop: 'ಬೆಳೆ',
    notes: 'ಟಿಪ್ಪಣಿಗಳು',
    cropPlaceholder: 'ಉದಾ: ರಾಗಿ',
    notesPlaceholder: 'ಹೊಲದಲ್ಲಿ ಏನು ನಡೆಯಿತು?',
    saveActivity: 'ಚಟುವಟಿಕೆಯನ್ನು ಉಳಿಸಿ',
    farmActivity: 'ಕೃಷಿ ಚಟುವಟಿಕೆ',
    planCreated: 'ಬೆಳೆ ಯೋಜನೆಯನ್ನು ರಚಿಸಿ ಉಳಿಸಲಾಗಿದೆ.',
    activitySaved: 'ಕೃಷಿ ಚಟುವಟಿಕೆಯನ್ನು ಉಳಿಸಲಾಗಿದೆ.',
    stages: [
      ['ಭೂಮಿ ಸಿದ್ಧತೆ', 'ಹೊಲದ ಒಳಚರಂಡಿ ಮತ್ತು ಬಿತ್ತನೆ ಮಡಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ. ಬೀಜದ ಗುಣಮಟ್ಟ ಮತ್ತು ಹೊಲದ ಸಿದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಸ್ಥಳೀಯ ಮೂಲ ಪೋಷಕಾಂಶಗಳ ಶಿಫಾರಸುಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.'],
      ['ಬೆಳೆ ಸ್ಥಾಪನೆ', 'ಸಸಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಮೊಳಕೆಯೊಡೆಯುವಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಕಳೆ ಮತ್ತು ಸಸಿಗಳ ಒತ್ತಡವನ್ನು ಗಮನಿಸಿ. ಆರಂಭಿಕ ಕೀಟ ಅಥವಾ ರೋಗದ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.'],
      ['ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ', 'ಗಿಡಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕಳೆಗಳನ್ನು ಗಮನಿಸಿ. ಹೊಲದ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ. ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ಪೋಷಕಾಂಶಗಳ ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.'],
      ['ಸಂತಾನೋತ್ಪತ್ತಿ ಹಂತ', 'ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಕಾಳು ಅಥವಾ ಹಣ್ಣಿನ ಬೆಳವಣಿಗೆಯನ್ನು ಗಮನಿಸಿ. ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ತೀವ್ರ ತೇವಾಂಶ ಕೊರತೆಯಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'],
      ['ಪಕ್ವತೆ ಮತ್ತು ಕೊಯ್ಲು', 'ಕೊಯ್ಲಿಗೆ ಮೊದಲು ಪಕ್ವತೆಯ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಒಣಗಿಸುವಿಕೆ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಸಾಗಣೆಗೆ ಯೋಜನೆ ಮಾಡಿ. ಕೊಯ್ಲಿನ ಪ್ರಮಾಣ ಮತ್ತು ಗುಣಮಟ್ಟವನ್ನು ದಾಖಲಿಸಿ.']
    ],
    pulseStages: [
      ['ಭೂಮಿ ಸಿದ್ಧತೆ', 'ಬೇರುಗಳ ಬೆಳವಣಿಗೆಗೆ ಅನುಕೂಲವಾಗುವಂತೆ ಸಡಿಲವಾದ ಮತ್ತು ಉತ್ತಮ ಒಳಚರಂಡಿ ಇರುವ ಮಣ್ಣನ್ನು ಸಿದ್ಧಪಡಿಸಿ.'],
      ['ಆರಂಭಿಕ ಬೆಳವಣಿಗೆ', 'ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವಿಕೆಯನ್ನು ರಕ್ಷಿಸಿ ಮತ್ತು ಆರಂಭಿಕ ಸಸಿ ನಷ್ಟವನ್ನು ತಪ್ಪಿಸಿ.'],
      ['ಸಸ್ಯಕ ಹರಡುವಿಕೆ', 'ಎಲೆಗಳ ಬೆಳವಣಿಗೆಗೆ ನೆರವಾಗಿ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಸಮತೋಲನದಲ್ಲಿಡಿ.'],
      ['ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಕಾಯಿ ಕಟ್ಟುವಿಕೆ', 'ಕೀಟಗಳು, ರೋಗಗಳು ಮತ್ತು ತೇವಾಂಶದ ಕೊರತೆಯನ್ನು ಗಮನಿಸಿ.'],
      ['ಕಾಯಿ ತುಂಬುವಿಕೆ ಮತ್ತು ಕೊಯ್ಲು', 'ಕೊಯ್ಲು ಮತ್ತು ಒಣಗಿಸುವ ಮೊದಲು ಪಕ್ವತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.']
    ],
    cashStages: [
      ['ಹೊಲ ಸಿದ್ಧತೆ ಮತ್ತು ನಾಟಿ', 'ಹೊಲವನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಆರೋಗ್ಯಕರ ಸಾಲುಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ.'],
      ['ಗಿಡಗಳ ಬೆಳವಣಿಗೆ', 'ಗಿಡಗಳ ನಡುವಿನ ಖಾಲಿ ಜಾಗಗಳನ್ನು ಸರಿಪಡಿಸಿ ಮತ್ತು ಆರಂಭಿಕ ಕಳೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ.'],
      ['ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ', 'ನೀರಾವರಿ ಮತ್ತು ಪೋಷಕಾಂಶಗಳ ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.'],
      ['ಇಳುವರಿ ರೂಪುಗೊಳ್ಳುವಿಕೆ', 'ಮುಖ್ಯ ಇಳುವರಿ ರೂಪುಗೊಳ್ಳುವ ಹಂತದಲ್ಲಿ ಬೆಳೆಯನ್ನು ರಕ್ಷಿಸಿ.'],
      ['ಪಕ್ವತೆ ಮತ್ತು ಕೊಯ್ಲು', 'ಗುಣಮಟ್ಟ ಕಾಪಾಡಲು ಮತ್ತು ನಷ್ಟ ಕಡಿಮೆ ಮಾಡಲು ಕೊಯ್ಲಿನ ಸಮಯವನ್ನು ಯೋಜಿಸಿ.']
    ],
    fruitStages: [
      ['ಗುಂಡಿ ಸಿದ್ಧತೆ ಮತ್ತು ನಾಟಿ', 'ಆರೋಗ್ಯಕರ ನಾಟಿ ಗುಂಡಿಗಳನ್ನು ಮತ್ತು ಒಳಚರಂಡಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.'],
      ['ನಾಟಿ ನಂತರದ ಆರೈಕೆ', 'ಬೇರುಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ತೇವಾಂಶದ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಿ.'],
      ['ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ', 'ಗಿಡಗಳ ಆರೋಗ್ಯ ಮತ್ತು ಪೋಷಕಾಂಶಗಳನ್ನು ಗಮನಿಸಿ.'],
      ['ಇಳುವರಿ ಬೆಳವಣಿಗೆ', 'ಒತ್ತಡದಿಂದ ಹಣ್ಣಿನ ಬೆಳವಣಿಗೆಗೆ ಹಾನಿಯಾಗದಂತೆ ರಕ್ಷಿಸಿ.'],
      ['ಕೊಯ್ಲಿನ ಅವಧಿ', 'ಸಾಗಣೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಗುಣಮಟ್ಟಕ್ಕೆ ಸೂಕ್ತವಾದ ಪಕ್ವತೆಯಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ.']
    ],
    plantationStages: [
      ['ಸ್ಥಳ ಸಿದ್ಧತೆ', 'ಗುಂಡಿಗಳು, ಒಳಚರಂಡಿ ಮತ್ತು ದೀರ್ಘಕಾಲದ ಬೇರುಗಳ ಬೆಳವಣಿಗೆಗೆ ಅಗತ್ಯ ಸಿದ್ಧತೆ ಮಾಡಿ.'],
      ['ಸ್ಥಾಪನೆಯ ಹಂತ', 'ಗಿಡಗಳ ಉಳಿವು ಮತ್ತು ತೇವಾಂಶದ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಿ.'],
      ['ಸಸ್ಯಕ ನಿರ್ವಹಣೆ', 'ಗಿಡಗಳ ಆರೋಗ್ಯ ಮತ್ತು ಪೋಷಕಾಂಶಗಳ ಅಗತ್ಯವನ್ನು ಗಮನಿಸಿ.'],
      ['ಉತ್ಪಾದಕ ಆರೈಕೆ', 'ಬೆಳೆಯ ಆರೋಗ್ಯವನ್ನು ಕಾಪಾಡಿ ಮತ್ತು ಕೀಟಗಳ ಹಾವಳಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.'],
      ['ಕೊಯ್ಲಿನ ಚಕ್ರ', 'ಪಕ್ವವಾದ ಉತ್ಪನ್ನವನ್ನು ಕೊಯ್ಲು ಮಾಡಿ ಮುಂದಿನ ನಿರ್ವಹಣೆಗೆ ಯೋಜಿಸಿ.']
    ],
    vegetableStages: [
      ['ಸಸಿ ಮಡಿ ಮತ್ತು ಹೊಲ ಸಿದ್ಧತೆ', 'ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಬೆಳೆಸಿ ಮತ್ತು ಉತ್ತಮ ಒಳಚರಂಡಿ ಇರುವ ಹೊಲವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.'],
      ['ನಾಟಿ ನಂತರದ ಸ್ಥಾಪನೆ', 'ನಾಟಿಯ ಆಘಾತವನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಸಸಿಗಳ ಆರಂಭಿಕ ಉಳಿವನ್ನು ಕಾಪಾಡಿ.'],
      ['ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ', 'ಗಿಡಗಳ ಬೆಳವಣಿಗೆ, ಆಧಾರ ಮತ್ತು ಪೋಷಕಾಂಶಗಳನ್ನು ಗಮನಿಸಿ.'],
      ['ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಹಣ್ಣು ಕಟ್ಟುವಿಕೆ', 'ಒತ್ತಡದಿಂದ ಹೂವು ಮತ್ತು ಹಣ್ಣು ಕಟ್ಟುವಿಕೆಗೆ ಹಾನಿಯಾಗದಂತೆ ರಕ್ಷಿಸಿ.'],
      ['ಹಣ್ಣಿನ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕೊಯ್ಲು', 'ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ ಕಾಪಾಡಿ ಮತ್ತು ಯೋಜಿತ ಹಂತಗಳಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ.']
    ],
    activities: {
      Irrigation: 'ನೀರಾವರಿ',
      'Fertilizer application': 'ಗೊಬ್ಬರ ಹಾಕುವುದು',
      Weeding: 'ಕಳೆ ತೆಗೆಯುವುದು',
      'Pest scouting': 'ಕೀಟಗಳ ಪರಿಶೀಲನೆ',
      Spraying: 'ಸಿಂಪಡಣೆ',
      'Sowing / planting': 'ಬಿತ್ತನೆ / ನಾಟಿ',
      Harvest: 'ಕೊಯ್ಲು',
      Other: 'ಇತರೆ'
    }
  },

  hi: {
    kicker: 'बुवाई से कटाई तक',
    title: 'अपनी फसल की यात्रा व्यवस्थित रखें',
    desc: 'फसल की समय-सारणी बनाएँ, विकास के चरणों पर नज़र रखें और खेत की महत्वपूर्ण गतिविधियाँ दर्ज करें।',
    saved: 'इस ब्राउज़र में सहेजा गया',
    planner: 'फसल योजनाकार',
    create: 'फसल उगाने की योजना बनाएँ',
    chooseCrop: 'फसल चुनें',
    plantingDate: 'रोपाई / बुवाई की तारीख',
    duration: 'फसल की अनुमानित अवधि',
    durationNote: 'KrishiConnect की फसल सूची पर आधारित सामान्य योजना अवधि। किस्म और स्थानीय परिस्थितियों के अनुसार अवधि बदल सकती है।',
    reminders: 'रिमाइंडर विकल्प',
    watering: 'सिंचाई',
    fertilizer: 'उर्वरक',
    pest: 'कीट निरीक्षण',
    generate: 'फसल समय-सारणी बनाएँ →',
    myCrops: 'मेरी फसलें',
    activePlans: 'सक्रिय फसल योजनाएँ',
    sown: 'बुवाई',
    harvestEstimate: 'अनुमानित कटाई',
    dayCycle: 'दिनों की योजना अवधि',
    noPlans: 'अभी तक कोई फसल योजना सहेजी नहीं गई है। अपनी पहली समय-सारणी बनाएँ।',
    chooseRice: 'धान चुनें',
    growthStages: 'विकास के चरण',
    timeline: 'फसल समय-सारणी',
    planningGuide: 'योजना मार्गदर्शिका',
    notice: 'फसल समय-सारणी सामान्य योजना संबंधी सुझाव हैं, कृषि विशेषज्ञों के निर्देश नहीं। किस्म के अनुसार सिंचाई और उर्वरक की मात्रा के लिए स्थानीय कृषि विश्वविद्यालय या KVK की सलाह लें।',
    diary: 'खेत की डायरी',
    record: 'खेती की गतिविधि दर्ज करें',
    activity: 'गतिविधि',
    date: 'तारीख',
    crop: 'फसल',
    notes: 'टिप्पणियाँ',
    cropPlaceholder: 'उदाहरण: रागी',
    notesPlaceholder: 'खेत में क्या हुआ?',
    saveActivity: 'गतिविधि सहेजें',
    farmActivity: 'खेती की गतिविधि',
    planCreated: 'फसल योजना बनाई और सहेजी गई।',
    activitySaved: 'खेती की गतिविधि सहेजी गई।',
    stages: [
      ['खेत की तैयारी', 'खेत की जल निकासी और बीज बिस्तर तैयार करें। बीज की गुणवत्ता और खेत की तैयारी जाँचें। स्थानीय आधारभूत पोषक तत्वों की सिफारिशों की पुष्टि करें।'],
      ['फसल स्थापना', 'पौधों की संख्या और अंकुरण जाँचें। खरपतवार और पौधों पर तनाव की निगरानी करें। शुरुआती कीट या रोग के लक्षण देखें।'],
      ['वानस्पतिक विकास', 'पौधों की वृद्धि और खरपतवार पर नज़र रखें। खेत में नमी की स्थिति जाँचें। स्थानीय सलाह के अनुसार पोषक तत्वों की ज़रूरत देखें।'],
      ['प्रजनन अवस्था', 'फूल आने और दाने या फल बनने की निगरानी करें। कीट और रोगों की नियमित जाँच करें। नमी की गंभीर कमी से बचाएँ।'],
      ['परिपक्वता और कटाई', 'कटाई से पहले पकने के संकेत जाँचें। सुखाने, भंडारण और परिवहन की योजना बनाएँ। उपज की मात्रा और गुणवत्ता दर्ज करें।']
    ],
    pulseStages: [
      ['भूमि की तैयारी', 'जड़ों के फैलाव के लिए भुरभुरी और अच्छी जल निकासी वाली मिट्टी तैयार करें।'],
      ['प्रारंभिक स्थापना', 'अंकुरण की रक्षा करें और शुरुआती पौधों के नुकसान से बचें।'],
      ['वानस्पतिक फैलाव', 'पत्तियों की वृद्धि में सहायता करें और नमी का संतुलन बनाए रखें।'],
      ['फूल और फली बनना', 'कीट, रोग और नमी की कमी पर नज़र रखें।'],
      ['फली भरना और कटाई', 'कटाई और सुखाने से पहले परिपक्वता की पुष्टि करें।']
    ],
    cashStages: [
      ['खेत की तैयारी और रोपण', 'खेत तैयार करें और स्वस्थ कतारों में रोपण करें।'],
      ['पौधों का विकास', 'खाली जगहों को ठीक करें और शुरुआती खरपतवार नियंत्रित करें।'],
      ['वानस्पतिक विस्तार', 'सिंचाई और पोषक तत्वों की ज़रूरत की निगरानी करें।'],
      ['उपज का निर्माण', 'उपज बनने के मुख्य चरण में फसल की सुरक्षा करें।'],
      ['परिपक्वता और कटाई', 'गुणवत्ता बनाए रखने और नुकसान कम करने के लिए कटाई का समय तय करें।']
    ],
    fruitStages: [
      ['गड्ढे की तैयारी और रोपण', 'रोपण के लिए उचित गड्ढे और जल निकासी तैयार करें।'],
      ['स्थापना की देखभाल', 'जड़ों की स्थापना और नमी का संतुलन बनाए रखें।'],
      ['वानस्पतिक विकास', 'पौधों के स्वास्थ्य और पोषण की निगरानी करें।'],
      ['उपज का विकास', 'तनाव से फल के विकास को होने वाले नुकसान से बचाएँ।'],
      ['कटाई का समय', 'परिवहन और बाज़ार गुणवत्ता के लिए उचित परिपक्वता पर कटाई करें।']
    ],
    plantationStages: [
      ['स्थान की तैयारी', 'गड्ढे, जल निकासी और लंबे समय के जड़ विकास की तैयारी करें।'],
      ['स्थापना चरण', 'पौधों का जीवित रहना और नमी का संतुलन बनाए रखें।'],
      ['वानस्पतिक रखरखाव', 'पौधों के स्वास्थ्य और पोषक तत्वों की ज़रूरत पर नज़र रखें।'],
      ['उत्पादन संबंधी देखभाल', 'फसल का स्वास्थ्य बनाए रखें और कीटों की निगरानी करें।'],
      ['कटाई चक्र', 'पकी हुई उपज की कटाई करें और अगले रखरखाव की योजना बनाएँ।']
    ],
    vegetableStages: [
      ['नर्सरी और खेत की तैयारी', 'स्वस्थ पौधे तैयार करें और अच्छी जल निकासी वाला खेत बनाएँ।'],
      ['रोपाई के बाद स्थापना', 'रोपाई के झटके को कम करें और शुरुआती पौधों को सुरक्षित रखें।'],
      ['वानस्पतिक विकास', 'पौधों की वृद्धि, सहारा और पोषण की निगरानी करें।'],
      ['फूल और फल लगना', 'तनाव से फूल और फल बनने की प्रक्रिया को बचाएँ।'],
      ['फल का विकास और कटाई', 'फल की गुणवत्ता बनाए रखें और योजनाबद्ध तरीके से कटाई करें।']
    ],
    activities: {
      Irrigation: 'सिंचाई',
      'Fertilizer application': 'उर्वरक डालना',
      Weeding: 'निराई',
      'Pest scouting': 'कीट निरीक्षण',
      Spraying: 'छिड़काव',
      'Sowing / planting': 'बुवाई / रोपाई',
      Harvest: 'कटाई',
      Other: 'अन्य'
    }
  }
};

const cropNames = {
  en: {
    rice: 'Rice', ragi: 'Ragi', maize: 'Maize', jowar: 'Jowar',
    groundnut: 'Groundnut', sugarcane: 'Sugarcane', cotton: 'Cotton',
    banana: 'Banana', coconut: 'Flowering Coconut', coffee: 'Coffee',
    tomato: 'Tomato', arecanut: 'Flowering Arecanut', cashew: 'Flowering Cashew',
    chilli: 'Chilli', brinjal: 'Brinjal', cabbage: 'Cabbage'
  },
  kn: {
    rice: 'ಭತ್ತ', ragi: 'ರಾಗಿ', maize: 'ಮೆಕ್ಕೆಜೋಳ', jowar: 'ಜೋಳ',
    groundnut: 'ಕಡಲೆಕಾಯಿ', sugarcane: 'ಕಬ್ಬು', cotton: 'ಹತ್ತಿ',
    banana: 'ಬಾಳೆಹಣ್ಣು', coconut: 'ಹೂ ಬಿಡುವ ತೆಂಗು', coffee: 'ಕಾಫಿ',
    tomato: 'ಟೊಮೆಟೊ', arecanut: 'ಹೂ ಬಿಡುವ ಅಡಿಕೆ', cashew: 'ಹೂ ಬಿಡುವ ಗೋಡಂಬಿ',
    chilli: 'ಮೆಣಸಿನಕಾಯಿ', brinjal: 'ಬದನೆಕಾಯಿ', cabbage: 'ಎಲೆಕೋಸು'
  },
  hi: {
    rice: 'धान', ragi: 'रागी', maize: 'मक्का', jowar: 'ज्वार',
    groundnut: 'मूँगफली', sugarcane: 'गन्ना', cotton: 'कपास',
    banana: 'केला', coconut: 'फूल वाला नारियल', coffee: 'कॉफी',
    tomato: 'टमाटर', arecanut: 'फूल वाली सुपारी', cashew: 'फूल वाला काजू',
    chilli: 'मिर्च', brinjal: 'बैंगन', cabbage: 'पत्तागोभी'
  }
};

const activityOptions = [
  'Irrigation',
  'Fertilizer application',
  'Weeding',
  'Pest scouting',
  'Spraying',
  'Sowing / planting',
  'Harvest',
  'Other'
];

const groupTranslationKey = {
  cereal: 'stages',
  pulse: 'pulseStages',
  cash: 'cashStages',
  fruit: 'fruitStages',
  plantation: 'plantationStages',
  vegetable: 'vegetableStages'
};

const taskTranslations = {
  en: [
    ['Prepare field drainage and seedbed.', 'Check seed quality and field readiness.', 'Confirm local basal nutrient recommendations.'],
    ['Check plant stand and emergence.', 'Monitor weeds and seedling stress.', 'Inspect for early pest or disease signs.'],
    ['Monitor canopy growth and weeds.', 'Check moisture conditions across the field.', 'Review nutrient needs using local guidance.'],
    ['Monitor flowering and fruit/grain set.', 'Scout for pests and disease frequently.', 'Avoid severe moisture stress.'],
    ['Check maturity signs before harvest.', 'Plan drying, storage and transport.', 'Record harvest quantity and quality.']
  ],
  kn: [
    ['ಹೊಲದ ಒಳಚರಂಡಿ ಮತ್ತು ಬಿತ್ತನೆ ಮಡಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.', 'ಬೀಜದ ಗುಣಮಟ್ಟ ಮತ್ತು ಹೊಲದ ಸಿದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.', 'ಸ್ಥಳೀಯ ಮೂಲ ಪೋಷಕಾಂಶಗಳ ಶಿಫಾರಸುಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'],
    ['ಸಸಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಮೊಳಕೆಯೊಡೆಯುವಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.', 'ಕಳೆ ಮತ್ತು ಸಸಿಗಳ ಒತ್ತಡವನ್ನು ಗಮನಿಸಿ.', 'ಆರಂಭಿಕ ಕೀಟ ಅಥವಾ ರೋಗದ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.'],
    ['ಗಿಡಗಳ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕಳೆಗಳನ್ನು ಗಮನಿಸಿ.', 'ಹೊಲದ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ.', 'ಸ್ಥಳೀಯ ಸಲಹೆಯಂತೆ ಪೋಷಕಾಂಶಗಳ ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.'],
    ['ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಹಣ್ಣು ಅಥವಾ ಕಾಳು ಕಟ್ಟುವಿಕೆಯನ್ನು ಗಮನಿಸಿ.', 'ಕೀಟ ಮತ್ತು ರೋಗಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.', 'ತೀವ್ರ ತೇವಾಂಶ ಕೊರತೆಯಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'],
    ['ಕೊಯ್ಲಿಗೆ ಮೊದಲು ಪಕ್ವತೆಯ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.', 'ಒಣಗಿಸುವಿಕೆ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಸಾಗಣೆಗೆ ಯೋಜನೆ ಮಾಡಿ.', 'ಕೊಯ್ಲಿನ ಪ್ರಮಾಣ ಮತ್ತು ಗುಣಮಟ್ಟವನ್ನು ದಾಖಲಿಸಿ.']
  ],
  hi: [
    ['खेत की जल निकासी और बीज बिस्तर तैयार करें।', 'बीज की गुणवत्ता और खेत की तैयारी जाँचें।', 'स्थानीय आधारभूत पोषक तत्वों की सिफारिशों की पुष्टि करें।'],
    ['पौधों की संख्या और अंकुरण जाँचें।', 'खरपतवार और पौधों पर तनाव की निगरानी करें।', 'शुरुआती कीट या रोग के लक्षण देखें।'],
    ['पौधों की वृद्धि और खरपतवार पर नज़र रखें।', 'खेत में नमी की स्थिति जाँचें।', 'स्थानीय सलाह के अनुसार पोषक तत्वों की ज़रूरत देखें।'],
    ['फूल आने और फल या दाने बनने की निगरानी करें।', 'कीट और रोगों की नियमित जाँच करें।', 'नमी की गंभीर कमी से बचाएँ।'],
    ['कटाई से पहले पकने के संकेत जाँचें।', 'सुखाने, भंडारण और परिवहन की योजना बनाएँ।', 'उपज की मात्रा और गुणवत्ता दर्ज करें।']
  ]
};

function formatDate(value, language) {
  if (!value) return '';
  const locale = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  return new Date(`${value}T00:00:00`).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function CropHealth({ plans, setPlans, diary, setDiary, notify, language = 'en' }) {
  const lang = translations[language] ? language : 'en';
  const t = translations[lang];

  const [crop, setCrop] = useState('rice');
  const [start, setStart] = useState(dateISO(new Date()));
  const [reminders, setReminders] = useState({
    water: true,
    fertilizer: true,
    pest: true
  });

  const [activity, setActivity] = useState({
    type: 'Irrigation',
    date: dateISO(new Date()),
    crop: '',
    notes: ''
  });

  const createPlan = (e) => {
    e.preventDefault();

    const info = cropLibrary[crop];
    const harvest = plusDays(start, info.days);
    const stages = stageLibrary[info.group];
    let elapsed = 0;

    const schedule = stages.map(([name, ratio, detail], i) => {
      const days = Math.round(info.days * ratio);

      const item = {
        name,
        detail,
        stageIndex: i,
        group: info.group,
        start: plusDays(start, elapsed),
        end: plusDays(start, elapsed + days - 1),
        tasks: taskTranslations.en[i]
      };

      elapsed += days;
      return item;
    });

    const plan = {
      id: Date.now(),
      crop: info.label,
      cropKey: crop,
      group: info.group,
      planting: start,
      harvest,
      duration: info.days,
      reminders,
      schedule
    };

    setPlans([plan, ...plans.filter(p => p.cropKey !== crop && p.crop !== info.label)]);
    notify(t.planCreated);
  };

  const addActivity = (e) => {
    e.preventDefault();

    const entry = { ...activity, id: Date.now() };
    setDiary([entry, ...diary]);

    setActivity({
      ...activity,
      notes: '',
      crop: plans[0]?.cropKey
        ? cropNames[lang][plans[0].cropKey]
        : plans[0]?.crop || ''
    });

    notify(t.activitySaved);
  };

  const getCropName = (plan) => {
    return plan.cropKey
      ? cropNames[lang][plan.cropKey] || plan.crop
      : plan.crop;
  };

  const getStage = (stage, plan) => {
    const key = groupTranslationKey[stage.group || plan.group];
    const translatedStages = key ? t[key] : t.stages;
    return translatedStages?.[stage.stageIndex] || [stage.name, stage.detail];
  };

  return (
    <>
      <div className="soil-hero">
  <div className="soil-hero-content">
    <span className="soil-hero-kicker">
      🌾 {t.kicker}
    </span>

    <h1>{t.title}</h1>

    <p>{t.desc}</p>

    <span className="status-pill">
      {t.saved}
    </span>
  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/crop-health.png`}
    alt=""
  />
</div>

      <div className="two-col planner-layout">
        <form className="panel-card" onSubmit={createPlan}>
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.planner}</span>
              <h3>{t.create}</h3>
            </div>
            <span className="panel-icon">🌱</span>
          </div>

          <Field label={t.chooseCrop}>
            <select value={crop} onChange={e => setCrop(e.target.value)}>
              {Object.entries(cropLibrary).map(([key, value]) => (
                <option value={key} key={key}>
                  {cropNames[lang][key] || value.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.plantingDate}>
            <input
              type="date"
              value={start}
              onChange={e => setStart(e.target.value)}
              required
            />
          </Field>

          <div className="duration-note">
            {t.duration} <b>{cropLibrary[crop].days} {lang === 'kn' ? 'ದಿನಗಳು' : lang === 'hi' ? 'दिन' : 'days'}</b>
            <small>{t.durationNote}</small>
          </div>

          <div className="form-label mt-3">{t.reminders}</div>

          <div className="check-grid">
            {[
              ['water', t.watering],
              ['fertilizer', t.fertilizer],
              ['pest', t.pest]
            ].map(([key, label]) => (
              <label className="check-item" key={key}>
                <input
                  type="checkbox"
                  checked={reminders[key]}
                  onChange={e =>
                    setReminders({ ...reminders, [key]: e.target.checked })
                  }
                />
                {label}
              </label>
            ))}
          </div>

          <button className="btn-primary w-100 mt-3">
            {t.generate}
          </button>
        </form>

        <div className="panel-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.myCrops}</span>
              <h3>{t.activePlans}</h3>
            </div>
            <span className="count-pill">{plans.length}</span>
          </div>

          {plans.length ? (
            plans.map(p => (
              <div className="plan-list-item" key={p.id}>
                <div className="crop-emoji">🌾</div>

                <div className="flex-grow-1">
                  <b>{getCropName(p)}</b>
                  <p>
                    {t.sown} {formatDate(p.planting, lang)}
                    {' · '}
                    {t.harvestEstimate} {formatDate(p.harvest, lang)}
                  </p>
                  <span className="muted small-text">
                    {p.duration} {t.dayCycle}
                  </span>
                </div>

                <button
                  type="button"
                  className="mini-delete"
                  aria-label="Delete crop plan"
                  onClick={() => setPlans(plans.filter(x => x.id !== p.id))}
                >
                  ×
                </button>
              </div>
            ))
          ) : (
            <Empty
              text={t.noPlans}
              button={t.chooseRice}
              onClick={() => setCrop('rice')}
            />
          )}
        </div>
      </div>

      {plans[0] && (
        <div className="panel-card timeline-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">{t.growthStages}</span>
              <h3>{getCropName(plans[0])} · {t.timeline}</h3>
              <p className="muted">
                {formatDate(plans[0].planting, lang)}
                {' → '}
                {formatDate(plans[0].harvest, lang)}
              </p>
            </div>
            <span className="status-pill">{t.planningGuide}</span>
          </div>

          <div className="timeline">
            {plans[0].schedule.map((stage, i) => {
              const [stageName, stageDetail] = getStage(stage, plans[0]);

              const tasks = taskTranslations[lang][stage.stageIndex ?? i];

              return (
                <div className="timeline-item" key={`${stage.name}-${i}`}>
                  <div className="timeline-marker">{i + 1}</div>

                  <div className="timeline-body">
                    <div className="timeline-head">
                      <b>{stageName}</b>
                      <span>
                        {formatDate(stage.start, lang)}
                        {' – '}
                        {formatDate(stage.end, lang)}
                      </span>
                    </div>

                    <p>{stageDetail}</p>

                    <ul>
                      {(tasks || stage.tasks || []).map((task, index) => (
                        <li key={index}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="notice-inline">{t.notice}</p>
        </div>
      )}

      <div className="panel-card diary-panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow">{t.diary}</span>
            <h3>{t.record}</h3>
          </div>
          <span className="panel-icon">📒</span>
        </div>

        <form className="form-grid" onSubmit={addActivity}>
          <Field label={t.activity}>
            <select
              value={activity.type}
              onChange={e =>
                setActivity({ ...activity, type: e.target.value })
              }
            >
              {activityOptions.map(option => (
                <option key={option} value={option}>
                  {t.activities[option]}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.date}>
            <input
              type="date"
              value={activity.date}
              onChange={e =>
                setActivity({ ...activity, date: e.target.value })
              }
            />
          </Field>

          <Field label={t.crop}>
            <input
              value={activity.crop}
              onChange={e =>
                setActivity({ ...activity, crop: e.target.value })
              }
              placeholder={t.cropPlaceholder}
            />
          </Field>

          <Field label={t.notes}>
            <input
              value={activity.notes}
              onChange={e =>
                setActivity({ ...activity, notes: e.target.value })
              }
              placeholder={t.notesPlaceholder}
            />
          </Field>

          <div className="form-actions">
            <button className="btn-primary">{t.saveActivity}</button>
          </div>
        </form>

        {diary.length > 0 && (
          <div className="activity-list">
            {diary.map(d => (
              <div className="activity-row" key={d.id}>
                <span className="activity-bullet" />

                <div>
                  <b>
                    {t.activities[d.type] || d.type}
                    {' · '}
                    {d.crop || t.farmActivity}
                  </b>
                  <p>
                    {formatDate(d.date, lang)}
                    {d.notes ? ` · ${d.notes}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  className="mini-delete"
                  aria-label="Delete farm activity"
                  onClick={() => setDiary(diary.filter(x => x.id !== d.id))}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default CropHealth;
