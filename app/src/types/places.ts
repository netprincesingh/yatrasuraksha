
export type SafetyLevel = 'high' | 'medium' | 'low';

export interface Place {
  id: string;
  name: {
    en: string; // English name
    local: string; // Local language name
  };
  city: string;
  image: string; // URL for a representative image
  description: string;
  rating: number;
  safety: {
    level: SafetyLevel;
    label: string;
  };
  visitDuration: string; // e.g., "1-2 hours"
  entryFee: string;
  timings: string;
  safetyTips: string[];
  cautions: string[];
  location: {
    area: string; // e.g., "Central Kolkata"
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}