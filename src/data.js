// Update the values in this file whenever the travel tariff changes.
export const contact = {
  primary: '6301248567',
  secondary: '6301248567',
  whatsapp: '919550332826'
};

export const cars = [
  { name: 'Swift Dzire', short: 'Swift', type: 'Comfort sedan', tone: 'blue', icon: '🚘' },
  { name: 'Brezza / Sedan', short: 'Brezza', type: 'Compact SUV', tone: 'gold', icon: '🚙' },
  { name: 'Tavera', short: 'Tavera', type: 'Family travel', tone: 'slate', icon: '🚐' },
  { name: 'Innova', short: 'Innova', type: 'Premium family', tone: 'blue', icon: '🚙' },
  { name: 'Innova Crysta', short: 'Crysta', type: 'Premium comfort', tone: 'gold', icon: '🚘' }
];

export const hourlyPackages = [
  { label: '4 hrs / 40 km', values: [1200, 1500, 1800, 2000, 3000] },
  { label: '8 hrs / 80 km', values: [2000, 2500, 2700, 3200, 4000] },
  { label: '12 hrs / 120 km', values: [2700, 3000, 3700, 4000, 4500] },
  { label: 'Extra hour', values: [150, 150, 200, 200, 250] },
  { label: 'Extra km', values: [12, 13, 16, 16, 18], suffix: '/ km' }
];

export const rentalPackages = [
  { label: 'Day package (12 hrs)', values: [1300, 1500, 1800, 2000, 3000] },
  { label: 'Fuel (km / litre)', values: ['10 km', '10 km', '8 km', '8 km', '8 km'], kind: 'text' },
  { label: 'Driver bata', values: [400, 400, 500, 500, 500] },
  { label: 'Extra hour', values: [150, 150, 200, 200, 250] }
];

export const outstationPackages = [
  { label: 'Rate per km', values: [12, 13, 16, 16, 18], suffix: '/ km' },
  { label: 'Minimum km', values: [350, 350, 450, 450, 450], kind: 'km' },
  { label: 'Driver bata', values: [400, 400, 500, 500, 500] },
  { label: 'Extra hour', values: [200, 200, 250, 300, 300] }
];

export const dropPackages = [
  { label: 'Swift Dzire', values: [1800, 2350, 2900, 3450], after: 22 },
  { label: 'Brezza', values: [2000, 2500, 3000, 3600], after: 24 },
  { label: 'Tavera', values: [2500, 3200, 3900, 4600], after: 30 },
  { label: 'Innova', values: [2600, 3300, 4000, 4700], after: 30 },
  { label: 'Crysta', values: [2800, 3400, 4200, 5000], after: 32 }
];

export const notes = [
  'Driver allowance (tea, tiffin and meals) should be arranged by the traveller.',
  'Toll gates, parking and other state permits are extra.',
  'Car flower decoration / cleaning charge: ₹400.',
  'Please confirm night-waiting charges while booking. The original rate card wording is unclear.'
];
