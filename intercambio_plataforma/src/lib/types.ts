export type Program = {
  id: string;
  name: string;
  slug: string;
  description: string;
  country: string;
  city: string;
  language: string;
  school_name: string;
  duration_weeks_min: number;
  duration_weeks_max: number;
  price_from: number;
  currency: string;
  age_min: number;
  age_max: number;
  accommodation_included: boolean;
  image_url: string;
  gallery: string[];
  highlights: string[];
  rating: number;
  reviews_count: number;
  category: string;
  is_featured: boolean;
  created_at: string;
};

export type Inquiry = {
  id: string;
  user_id: string | null;
  program_id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  desired_start: string | null;
  duration_weeks: number | null;
  status: "pending" | "contacted" | "enrolled" | "cancelled";
  created_at: string;
};

export type Profile = {
  id: string;
  full_name: string;
  phone: string | null;
  nationality: string | null;
  created_at: string;
};

export type SearchFilters = {
  country?: string;
  language?: string;
  duration_min?: number;
  duration_max?: number;
  price_max?: number;
  accommodation?: boolean;
  query?: string;
};
