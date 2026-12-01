export const cropLibrary = {
  rice: { label: 'Rice', days: 125, group: 'cereal' },
  ragi: { label: 'Ragi', days: 115, group: 'cereal' },
  maize: { label: 'Maize', days: 120, group: 'cereal' },
  jowar: { label: 'Jowar', days: 115, group: 'cereal' },
  groundnut: { label: 'Groundnut', days: 120, group: 'pulse' },
  sugarcane: { label: 'Sugarcane', days: 330, group: 'cash' },
  cotton: { label: 'Cotton', days: 180, group: 'cash' },
  banana: { label: 'Banana', days: 330, group: 'fruit' },
  coconut: { label: 'Flowering Coconut', days: 365, group: 'plantation' },
  coffee: { label: 'Coffee', days: 270, group: 'plantation' },
  tomato: { label: 'Tomato', days: 130, group: 'vegetable' },
  arecanut: { label: 'Flowering Arecanut', days: 210, group: 'plantation' },
  cashew: { label: 'Flowering Cashew', days: 65, group: 'plantation' },
  chilli: { label: 'Chilli', days: 150, group: 'vegetable' },
  brinjal: { label: 'Brinjal', days: 130, group: 'vegetable' },
  cabbage: { label: 'Cabbage', days: 110, group: 'vegetable' }
};

export const stageLibrary = {
  cereal: [
    ['Field preparation', .16, 'Prepare the seedbed and stabilize field moisture before crop establishment.'],
    ['Establishment', .18, 'Build a uniform stand and correct early stress quickly.'],
    ['Vegetative growth', .26, 'Monitor canopy growth, weeds and nutrient needs.'],
    ['Reproductive phase', .22, 'Protect flowering and grain set from moisture and pest stress.'],
    ['Maturity and harvest', .18, 'Check maturity and harvest at the appropriate grain moisture.']
  ],
  pulse: [
    ['Land preparation', .17, 'Prepare loose, well-drained soil for root spread and pegging.'],
    ['Early establishment', .18, 'Protect emergence and avoid early stand loss.'],
    ['Vegetative spread', .24, 'Support foliage growth and maintain balanced moisture.'],
    ['Flowering and pod set', .23, 'Watch for pests, disease and moisture stress.'],
    ['Pod fill and harvest', .18, 'Confirm maturity before harvesting and drying.']
  ],
  cash: [
    ['Field setup and planting', .15, 'Prepare the field and establish healthy planting rows.'],
    ['Stand build-up', .19, 'Correct gaps and manage early weed competition.'],
    ['Vegetative expansion', .24, 'Monitor irrigation and nutrient requirements.'],
    ['Yield formation', .24, 'Protect the crop during its main yield-building stage.'],
    ['Maturity and harvest', .18, 'Plan harvest timing to protect quality and reduce losses.']
  ],
  fruit: [
    ['Pit preparation and planting', .12, 'Prepare healthy planting pits and drainage.'],
    ['Establishment care', .18, 'Maintain root establishment and moisture balance.'],
    ['Vegetative build-up', .28, 'Monitor canopy health and nutrition.'],
    ['Yield development', .24, 'Protect fruit development from stress.'],
    ['Harvest window', .18, 'Harvest at suitable maturity for handling and market quality.']
  ],
  plantation: [
    ['Site preparation', .14, 'Prepare pits, drainage and long-term root support.'],
    ['Establishment phase', .18, 'Maintain plant survival and moisture balance.'],
    ['Vegetative maintenance', .26, 'Monitor canopy health and nutrient needs.'],
    ['Productive support', .24, 'Maintain crop health and monitor pest pressure.'],
    ['Harvest cycle', .18, 'Harvest mature produce and plan the next maintenance round.']
  ],
  vegetable: [
    ['Nursery and field preparation', .16, 'Raise healthy seedlings and prepare a well-drained field.'],
    ['Transplant establishment', .18, 'Reduce transplant shock and maintain early survival.'],
    ['Vegetative growth', .22, 'Monitor canopy growth, staking and nutrition.'],
    ['Flowering and fruit set', .22, 'Protect flowering and fruit set from stress.'],
    ['Fruit development and harvest', .22, 'Maintain fruit quality and harvest in planned rounds.']
  ]
};

export const schemes = [
  { name:'PM-KISAN Samman Nidhi', level:'Central', summary:'Income support for eligible farmer families, subject to current government rules.', link:'https://pmkisan.gov.in/', category:'Income support' },
  { name:'Pradhan Mantri Fasal Bima Yojana', level:'Central', summary:'Crop insurance for notified crops and areas, under current policy conditions.', link:'https://pmfby.gov.in/', category:'Crop insurance' },
  { name:'Kisan Credit Card', level:'Central', summary:'Institutional credit facility for eligible farmers and allied activities.', link:'https://www.myscheme.gov.in/schemes/kcc', category:'Credit' },
  { name:'Soil Health Card Scheme', level:'Central', summary:'Soil testing and nutrient guidance through government soil-health services.', link:'https://soilhealth.dac.gov.in/', category:'Soil health' },
  { name:'Krishi Bhagya', level:'Karnataka', summary:'Karnataka programme supporting water conservation and farm-pond related components, subject to current notifications.', link:'https://raitamitra.karnataka.gov.in/', category:'Water conservation' },
  { name:'Raitha Siri', level:'Karnataka', summary:'State support initiative; current eligibility and availability must be confirmed with the agriculture department.', link:'https://raitamitra.karnataka.gov.in/', category:'Farmer support' }
];

export const soilLibrary = [
  {
    name: 'Black cotton soil',
    image: `${import.meta.env.BASE_URL}soil-images/BLACK_COTTON_SOIL.jpg`,
    texture: 'Clayey',
    water: 'High water-holding capacity; drainage management is important.',
    crops: 'Cotton, sorghum, pulses and selected oilseeds, depending on local conditions.'
  },
  {
    name: 'Red soil',
    image: `${import.meta.env.BASE_URL}soil-images/RED_SOIL.jpg`,
    texture: 'Sandy loam to clay loam',
    water: 'Often lower organic matter and variable water retention.',
    crops: 'Ragi, groundnut, pulses and millets, depending on rainfall and fertility.'
  },
  {
    name: 'Laterite soil',
    image: `${import.meta.env.BASE_URL}soil-images/LATERITE_SOIL.jpg`,
    texture: 'Gravelly to loamy',
    water: 'Can be acidic and relatively low in some nutrients.',
    crops: 'Arecanut, cashew, coffee and selected horticultural crops with suitable management.'
  },
  {
    name: 'Coastal alluvial soil',
    image: `${import.meta.env.BASE_URL}soil-images/COASTAL_ALLUVIAL_SOIL.jpg`,
    texture: 'Silty to clayey',
    water: 'Properties vary with drainage, salinity and local texture.',
    crops: 'Rice, coconut and other locally suitable crops.'
  },
  {
    name: 'Forest soil',
    image: `${import.meta.env.BASE_URL}soil-images/FOREST_SOIL.jpg`,
    texture: 'Variable',
    water: 'Organic matter and depth vary substantially by location.',
    crops: 'Crop suitability requires local soil and slope assessment.'
  },
  {
    name: 'Reed sandy loam',
    image: `${import.meta.env.BASE_URL}soil-images/REED_SANDY_LOAM_SOIL.jpg`,
    texture: 'Sandy loam',
    water: 'Faster drainage and lower moisture retention than clay soils.',
    crops: 'Groundnut, pulses and selected vegetables with irrigation planning.'
  }
];
export const defaultFarmer = { name:'Farmer', mobile:'', state:'Karnataka', district:'Bengaluru Rural', village:'', land:'', water:'', language:'en' };
