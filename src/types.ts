export interface User {
  email: string;
  name: string;
  id?: string;
  role?: string;
  specialty?: string;
  avatarUrl?: string;
}

export interface WaterMetrics {
  ph: number;
  salinity: number; // g/kg or %
  turbidity: number; // NTU
  temperature: number; // °C
  dissolvedOxygen: number; // mg/L
  nitrogen?: number; // mg/L
  phosphorus?: number; // mg/L
}

export interface WaterReport {
  id: string;
  title: string;
  description: string;
  location: string;
  country: 'Peru' | 'Bolivia';
  sector: string; // e.g. "Puno Bay NW", "Isla del Sol"
  status: 'pending' | 'validated' | 'rejected';
  date: string; // formatted date, e.g. "Oct 24, 2023"
  time: string; // e.g. "14:30 PM"
  imageUrl?: string; // base64 string or createObjectURL
  image_url?: string; // alternative snake_case field for compatibility
  createdBy: string; // Email of the user who created it
  user_id?: string; // optional user id of the creator
  created_at?: string;
  updated_at?: string;
  metrics: WaterMetrics;
}

export interface RegionalStats {
  totalReports: number;
  withMedia: number;
  pendingApproval: number;
  lastUpdate: string;
}
