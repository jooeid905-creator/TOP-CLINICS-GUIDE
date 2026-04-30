
export const API_BASE_URL = 'https://esoteric-clinic-flow-pro.base44.app/api';
// @ts-ignore
export const API_KEY = 'a6166649ae5b461ba2dd968fc1ab43c0';
export const APP_ID = '69f331e6cfc973fd19166e6e';

export const FETCH_HEADERS = {
  'Content-Type': 'application/json',
  'api_key': API_KEY
};

export interface Clinic {
  id: string;
  data: {
    name: string;
    description: string;
    address: string;
    area: string;
    phone: string;
    email: string;
    image_url: string | null;
  };
}

export interface Service {
  id: string;
  data: {
    name: string;
    description: string;
    price: number;
    clinic_id: string;
  };
}

export interface Offer {
  id: string;
  data: {
    title: string;
    description: string;
    discount_percent: number;
    expiry_date: string;
    clinic_id: string;
  };
}

export interface Availability {
  id: string;
  data: {
    day_of_week: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    start_time: string;
    end_time: string;
    clinic_id: string;
  };
}

export interface Review {
  id: string;
  data: {
    clinic_id: string;
    client_name: string;
    client_phone: string;
    rating: number;
    comment: string;
    status: 'pending' | 'approved';
  };
}

export interface Booking {
  client_name: string;
  client_phone: string;
  clinic_id: string;
  service_id: string;
  date: string;
  time: string;
  status: string;
  notes?: string;
}

export const daysMap: Record<string, string> = {
  'Monday': 'الاثنين',
  'Tuesday': 'الثلاثاء',
  'Wednesday': 'الأربعاء',
  'Thursday': 'الخميس',
  'Friday': 'الجمعة',
  'Saturday': 'السبت',
  'Sunday': 'الأحد'
};
