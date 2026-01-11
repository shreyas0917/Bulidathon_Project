export const BREED_INFO = {
  'Holstein': {
    nativeRegion: 'Netherlands',
    milkYield: '22,000-27,000 liters/year',
    susceptibility: 'Moderate',
  },
  'Jersey': {
    nativeRegion: 'Jersey Island',
    milkYield: '14,000-18,000 liters/year',
    susceptibility: 'Low',
  },
  'Sahiwal': {
    nativeRegion: 'Punjab, India/Pakistan',
    milkYield: '2,000-3,000 liters/year',
    susceptibility: 'Low',
  },
  'Gir': {
    nativeRegion: 'Gujarat, India',
    milkYield: '1,800-2,500 liters/year',
    susceptibility: 'Low',
  },
  'Red Sindhi': {
    nativeRegion: 'Sindh, Pakistan/India',
    milkYield: '1,800-2,500 liters/year',
    susceptibility: 'Low',
  },
  'Tharparkar': {
    nativeRegion: 'Rajasthan, India',
    milkYield: '1,500-2,000 liters/year',
    susceptibility: 'Low',
  },
  'Kankrej': {
    nativeRegion: 'Gujarat, India',
    milkYield: '1,200-1,800 liters/year',
    susceptibility: 'Low',
  },
  'Ongole': {
    nativeRegion: 'Andhra Pradesh, India',
    milkYield: '1,000-1,500 liters/year',
    susceptibility: 'Low',
  },
  'Rathi': {
    nativeRegion: 'Rajasthan, India',
    milkYield: '1,500-2,000 liters/year',
    susceptibility: 'Low',
  },
  'Deoni': {
    nativeRegion: 'Maharashtra, India',
    milkYield: '1,200-1,800 liters/year',
    susceptibility: 'Low',
  },
  'Brahman': {
    nativeRegion: 'India (Zebu)',
    milkYield: '1,000-1,500 liters/year',
    susceptibility: 'Low',
  },
  'Angus': {
    nativeRegion: 'Scotland',
    milkYield: '1,500-2,000 liters/year',
    susceptibility: 'Moderate',
  },
}

export const DISEASE_INFO = {
  'FMD': {
    name: 'Foot & Mouth Disease',
    symptoms: [
      'Fever',
      'Blisters on mouth and feet',
      'Excessive salivation',
      'Lameness',
      'Loss of appetite',
    ],
    severity: 'High',
    contagious: 'Very High',
  },
  'LSD': {
    name: 'Lumpy Skin Disease',
    symptoms: [
      'Skin nodules',
      'Fever',
      'Reduced milk production',
      'Loss of appetite',
      'Nasal discharge',
    ],
    severity: 'High',
    contagious: 'High',
  },
  'Healthy': {
    name: 'Healthy',
    symptoms: [],
    severity: 'None',
    contagious: 'None',
  },
}

export const RISK_LEVELS = {
  LOW: { label: 'Low Risk', color: 'green', threshold: 0.3 },
  MEDIUM: { label: 'Medium Risk', color: 'yellow', threshold: 0.7 },
  HIGH: { label: 'High Risk', color: 'red', threshold: 1.0 },
}

