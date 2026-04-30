
import { API_KEY, API_BASE_URL, Clinic, Service, Offer, Availability, Review, Booking } from '../types';

// Robust fetch helper to ensure headers and API key are always sent correctly
const callApi = async (path: string, options: RequestInit = {}) => {
  // Construct the URL ensuring it includes the /entities/ path
  const basePath = API_BASE_URL.endsWith('/') ? API_BASE_URL : `${API_BASE_URL}/`;
  const entityPath = path.startsWith('/') ? path.substring(1) : path;
  const url = `${basePath}entities/${entityPath}`;
  
  console.log(`Calling API: ${url}`);
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'api_key': API_KEY,
        ...(options.headers as any || {})
      }
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      console.error(`API Error [${response.status}]:`, errorBody);
      throw new Error(errorBody.message || `API Error: ${response.status}`);
    }

    const result = await response.json();
    
    // Normalize response: Ensure records have a .data property even if response is flat
    if (Array.isArray(result)) {
      return result.map(item => {
        if (item.data) return item;
        const { id, created_date, updated_date, created_by, ...rest } = item;
        return { id, data: rest };
      });
    } else if (result && typeof result === 'object' && !result.data && result.id) {
      const { id, created_date, updated_date, created_by, ...rest } = result;
      return { id, data: rest };
    }
    
    return result;
  } catch (error: any) {
    console.error('Fetch Error:', error.message);
    throw error;
  }
};

export const apiService = {
  getClinics: async (): Promise<Clinic[]> => {
    return await callApi('Clinic?sort=-created_date');
  },

  getClinicServices: async (clinicId: string): Promise<Service[]> => {
    const query = JSON.stringify({ clinic_id: clinicId });
    return await callApi(`Service?q=${encodeURIComponent(query)}`);
  },

  getClinicOffers: async (clinicId: string): Promise<Offer[]> => {
    const query = JSON.stringify({ clinic_id: clinicId });
    return await callApi(`Offer?q=${encodeURIComponent(query)}`);
  },

  getClinicAvailability: async (clinicId: string): Promise<Availability[]> => {
    const query = JSON.stringify({ clinic_id: clinicId });
    return await callApi(`Availability?q=${encodeURIComponent(query)}`);
  },

  getClinicReviews: async (clinicId: string): Promise<Review[]> => {
    const query = JSON.stringify({ clinic_id: clinicId, status: 'approved' });
    return await callApi(`Review?q=${encodeURIComponent(query)}`);
  },

  createClient: async (clientData: { name: string; phone: string; email?: string }) => {
    return await callApi('Client', {
      method: 'POST',
      body: JSON.stringify(clientData)
    });
  },

  createBooking: async (bookingData: Booking) => {
    return await callApi('Booking', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    });
  },

  addReview: async (reviewData: Omit<Review['data'], 'status'>) => {
    return await callApi('Review', {
      method: 'POST',
      body: JSON.stringify({ ...reviewData, status: 'pending' })
    });
  }
};


