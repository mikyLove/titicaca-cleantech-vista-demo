import { WaterReport, User } from './types';

export const DEFAULT_USER: User = {
  email: 'alex@titicaca.org',
  name: 'Alex Mercer',
  role: 'Senior Water Quality Analyst',
  specialty: 'Eutrophication & Sedimentology',
  avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150'
};

export const SEED_USERS: User[] = [
  DEFAULT_USER,
  {
    email: 'emgikey13@gmail.com',
    name: 'Researcher Guest',
    role: 'Guest Investigator',
    specialty: 'Environmental Engineering',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  }
];

export const SEED_REPORTS: WaterReport[] = [
  {
    id: 'rep-001',
    title: 'Sediment Salinity Analysis - Isla del Sol',
    description: 'Initial monitoring of sediment levels suggests a 1.2% increase in localized salinity near the ritual shorelines. This pattern correlates with increased surface runoff and requires sustained monitoring to verify impact on local aquatic flora.',
    location: 'Bolivia, Southern Shore',
    country: 'Bolivia',
    sector: 'Isla del Sol Sector',
    status: 'pending',
    date: 'Oct 24, 2023',
    time: '14:30 PM',
    createdBy: 'alex@titicaca.org',
    metrics: {
      ph: 8.2,
      salinity: 1.45,
      turbidity: 12.4,
      temperature: 14.2,
      dissolvedOxygen: 7.8,
      nitrogen: 0.45,
      phosphorus: 0.03
    }
  },
  {
    id: 'rep-002',
    title: 'Surface Bloom Anomaly - Puno Bay NW',
    description: 'High resolution satellite imagery detected a prominent green-tinted surface algal bloom. Water samples are being compiled to measure potential nitrogen overloading from agricultural runoff.',
    location: 'Peru, Puno Bay NW',
    country: 'Peru',
    sector: 'Puno Bay NW',
    status: 'pending',
    date: 'Oct 23, 2023',
    time: '09:15 AM',
    createdBy: 'alex@titicaca.org',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600',
    metrics: {
      ph: 8.5,
      salinity: 0.95,
      turbidity: 28.1,
      temperature: 15.8,
      dissolvedOxygen: 9.1,
      nitrogen: 1.82,
      phosphorus: 0.14
    }
  },
  {
    id: 'rep-003',
    title: 'Oxygenation Levels Survey - Deep Basin',
    description: 'Quarterly dissolved oxygen review conducted within the deepest basin zone (Titicaca Mayor). Measurements taken at automated station depths (150m-220m) demonstrate resilient thermal stratification and sound ecological conditions for endemic cold-water trout.',
    location: 'Deep Water Basin - Center',
    country: 'Peru',
    sector: 'Deep Water Basin',
    status: 'validated',
    date: 'Oct 21, 2023',
    time: '11:45 AM',
    createdBy: 'alex@titicaca.org',
    metrics: {
      ph: 7.9,
      salinity: 1.10,
      turbidity: 4.2,
      temperature: 11.5,
      dissolvedOxygen: 6.7,
      nitrogen: 0.22,
      phosphorus: 0.01
    }
  },
  {
    id: 'rep-004',
    title: 'Eutrophication Risk Study - Copacabana Port',
    description: 'Investigation of phosphorus concentrations near active piers. The team observed localized biological turf algae clusters thriving due to domestic greywater runoff. Turbidity is elevated but localized within 15 meters of the dock.',
    location: 'Bolivia, Copacabana Shoreline',
    country: 'Bolivia',
    sector: 'Copacabana Shoreline',
    status: 'validated',
    date: 'Oct 20, 2023',
    time: '15:10 PM',
    createdBy: 'emgikey13@gmail.com',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=600',
    metrics: {
      ph: 8.3,
      salinity: 1.05,
      turbidity: 18.2,
      temperature: 14.8,
      dissolvedOxygen: 8.4,
      nitrogen: 1.10,
      phosphorus: 0.09
    }
  },
  {
    id: 'rep-005',
    title: 'Sanitary Water Column profiling - Chucuito Basin',
    description: 'Routine chemical sweep of water column profile parameters. Measured ph and temperature gradients demonstrate healthy oxygen saturation. Plankton biomass indicator levels are standard for early summer cycles.',
    location: 'Peru, Chucuito Basin',
    country: 'Peru',
    sector: 'Chucuito Basin',
    status: 'pending',
    date: 'Oct 19, 2023',
    time: '16:00 PM',
    createdBy: 'emgikey13@gmail.com',
    metrics: {
      ph: 8.12,
      salinity: 0.88,
      turbidity: 9.4,
      temperature: 13.9,
      dissolvedOxygen: 7.9,
      nitrogen: 0.52,
      phosphorus: 0.04
    }
  }
];
