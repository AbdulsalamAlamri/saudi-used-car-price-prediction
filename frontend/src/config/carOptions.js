/**
 * Car options extracted from backend bundle.json
 * Used for dropdown values in the Valuation form
 */

export const MAKES = [
  "Aston Martin","Audi","Bentley","Bmw","Byd","Cadillac","Changan","Chery",
  "Chevrolet","Chrysler","Daihatsu","Dodge","Faw","Ferrari","Fiat","Ford",
  "Foton","Gac","Geely","Genesis","Gmc","Great Wall","Haval","Honda","Hummer",
  "Hyundai","Infiniti","Isuzu","Iveco","Jaguar","Jeep","Kia","Land Rover",
  "Lexus","Lifan","Lincoln","Maserati","Mazda","Mercedes","Mercury","Mg",
  "Mini","Mitsubishi","Nissan","Other","Peugeot","Porsche","Renault",
  "Rolls-Royce","Subaru","Suzuki","Toyota","Victory Auto","Volkswagen",
  "Zhengzhou","Škoda"
];

export const TYPE_BY_MAKE = {
  "Chrysler": ["300","C200","C300","S300","Srt"],
  "Nissan": ["Altima","Armada","Bus Urvan","Datsun","Juke","Kicks","Land Cruiser Pickup","Maxima","Murano","Navara","Pathfinder","Patrol","Sentra","Sunny","Sylvian Bus","Vtc","X-Terra","X-Trail","Z350","Z370"],
  "Hyundai": ["Accent","Avante","Azera","Bus County","Coupe","Coupe S","Creta","Elantra","Genesis","H1","I40","Kona","Other","Senta Fe","Sonata","Tucson","Tuscani","Veloster","Veracruz"],
  "Honda": ["Accord","City","Civic","Crosstour","Crv","Hrv","Odyssey","Other","Pilot"],
  "Toyota": ["4Runner","Aurion","Avalon","Avanza","C-Hr","Camry","Ciocca","Coaster","Corolla","Fj","Furniture","Hiace","Hilux","Innova","Land Cruiser","Land Cruiser 70","Land Cruiser Pickup","Prado","Previa","Prius","Rav4","Rush","Yaris"],
  "Chevrolet": ["Abeka","Aveo","Blazer","Camaro","Caprice","Colorado","Cruze","Impala","Kaptiva","Lumina","Malibu","Optra","Silverado","Spark","Suburban","Tahoe","Trailblazer","Traverse"],
  "Mercedes": ["A","C","Cl","Cla","Cls","E","G","Gl","Glc","Gle","Ml","S","Sl","Viano"],
  "Mini": ["Copper","Countryman"],
  "Lexus": ["Es","Gs","Gx","Is","Ls","Lx","Nx","Rc","Rx","Ux"],
  "Land Rover": ["Defender","Discovery","Range Rover"],
  "Gmc": ["Acadia","Envoy","Safari","Sierra","Suburban","Terrain","Yukon"],
  "Mazda": ["2","3","6","Cx3","Cx5","Cx7","Cx9"],
  "Ford": ["Echo Sport","Edge","Expedition","Explorer","F150","Flex","Focus","Fusion","Marquis","Mustang","Other","Ranger","Taurus","Van","Vego","Victoria"],
  "Kia": ["Cadenza","Carens","Carenz","Carnival","Cerato","Cores","K5","Mohave","Opirus","Optima","Pegas","Picanto","Rio","Sedona","Seltos","Sorento","Soul","Sportage","Stinger"],
  "Genesis": ["Coupe","G330","G70","G80","Platinum","Prestige","Prestige Plus","Royal"],
  "Cadillac": ["Ats","Ct-S","Ct4","Ct5","Ct6","Escalade","Other","Xt5"],
  "Geely": ["Azkarra","Coolray","Ec7","Ec8","Emgrand","Gc7","Gs","Other","X7"],
  "Mg": ["3","360","5","6","Gs","Hs","Rx5","Rx8","Zs"],
  "Jeep": ["Cherokee","Compass","Grand Cherokee","Liberty","Patriot","Wrangler"],
  "Infiniti": ["Fx","M","Q","Qx"],
  "Dodge": ["Challenger","Charger","Durango","Nitro","Ram"],
  "Ferrari": ["Gtb 599 Fiorano"],
  "Great Wall": ["Power"],
  "Jaguar": ["F Type","F-Pace","Xf","Xj"],
  "Gac": ["Gs3","Gs8"],
  "Renault": ["Capture","Dokker","Duster","Fluence","Koleos","Logan","Megane","Safrane","Symbol","Talisman"],
  "Suzuki": ["Apv","Dzire","Ertiga","Grand Vitara","Jimny","Sx4","Vitara"],
  "Peugeot": ["3008","301","307","5008","Boxer","Partner"],
  "Changan": ["Cs35","Cs35 Plus","Cs75","Cs85","Cs95","Eado","Seven"],
  "Haval": ["H2","H6","H9"],
  "Bmw": ["The 3","The 4","The 5","The 6","The 7","The M","X","Z"],
  "Rolls-Royce": ["Ghost"],
  "Porsche": ["911","Cayenne","Cayenne S","Cayenne Turbo","Cayenne Turbo Gts","Cayman","Macan","Other","Panamera"],
  "Mitsubishi": ["Asx","Attrage","Galant","L200","L300","Lancer","Montero","Nativa","Other","Outlander","Pajero"],
  "Subaru": ["Forester"],
  "Zhengzhou": ["Pick Up"],
  "Daihatsu": ["Delta","Gran Max","Terios","Terios Ground"],
  "Faw": ["B50","T77","X40"],
  "Chery": ["Qq","Tiggo"],
  "Lincoln": ["Continental Gt","Mks","Mkx","Mkz","Navigator","Town Car"],
  "Isuzu": ["D-Max","Dyna"],
  "Audi": ["A3","A4","A5","A6","A7","A8","Q5","Q7","S5","S8"],
  "Bentley": ["Flying Spur"],
  "Aston Martin": ["Db9","Vanquish"],
  "Volkswagen": ["Beetle","Cc","Golf","Jetta","Passat","Tiguan","Touareg"],
  "Fiat": ["500","Doblo"],
  "Mercury": ["Grand Marquis","Milan","Montero2"],
  "Hummer": ["H-2","H3"],
  "Byd": ["F3"],
  "Maserati": ["Gamble","Levante","Quattroporte"],
  "Other": ["Other"],
  "Lifan": ["Lf X60"],
  "Foton": ["Mini Van","Suvana"],
  "Victory Auto": ["Van R"],
  "Škoda": ["Fabia","Superb"],
  "Iveco": ["Daily"]
};

export const ORIGINS = ["Saudi","Gulf Arabic","Other","Unknown"];

export const COLORS = [
  "White","Black","Silver","Grey","Blue","Red","Brown","Bronze",
  "Golden","Green","Navy","Orange","Yellow","Oily","Another Color"
];

export const OPTIONS = ["Full","Semi Full","Standard"];

export const FUEL_TYPES = ["Gas","Diesel","Hybrid"];

export const GEAR_TYPES = ["Automatic","Manual"];

export const REGIONS = [
  "Riyadh","Jeddah","Dammam","Makkah","Al-Medina","Khobar","Tabouk",
  "Taef","Abha","Al-Ahsa","Jubail","Qassim","Hail","Jazan","Najran",
  "Yanbu","Al-Baha","Al-Jouf","Arar","Besha","Hafar Al-Batin",
  "Al-Namas","Qurayyat","Sabya","Sakaka","Wadi Dawasir"
];

export const ENGINE_SIZES = [
  1.0,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2.0,2.1,2.2,2.3,2.4,2.5,
  2.6,2.7,2.8,2.9,3.0,3.1,3.2,3.3,3.4,3.5,3.6,3.7,3.8,3.9,4.0,4.1,
  4.2,4.3,4.4,4.5,4.6,4.7,4.8,4.9,5.0,5.2,5.3,5.4,5.5,5.6,5.7,5.8,
  6.0,6.1,6.2,6.3,6.4,6.6,6.8,6.9,7.0,7.2,7.5,7.9,8.0
];

export const YEAR_RANGE = { min: 2005, max: new Date().getFullYear() + 1 };
export const MILEAGE_RANGE = { min: 0, max: 500000 };

export const DEFAULT_FORM = {
  Make: 'Toyota',
  Type: 'Camry',
  Year: 2022,
  Origin: 'Saudi',
  Color: 'White',
  Options: 'Full',
  Engine_Size: 2.5,
  Fuel_Type: 'Gas',
  Gear_Type: 'Automatic',
  Mileage: 50000,
  Region: 'Riyadh',
};
