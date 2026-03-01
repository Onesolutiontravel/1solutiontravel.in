import axiosInstance from '../config/axios';

// ============================================
// BOOKING API SERVICES
// ============================================

/**
 * Create flight booking
 * @param {Object} bookingData - Flight booking data
 * @returns {Promise} API response
 */
export const createFlightBooking = async bookingData => {
   try {
      const response = await axiosInstance.post('/bookings/flight', bookingData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create car booking
 * @param {Object} bookingData - Car booking data
 * @returns {Promise} API response
 */
export const createCarBooking = async bookingData => {
   try {
      const response = await axiosInstance.post('/bookings/car', bookingData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create bus booking
 * @param {Object} bookingData - Bus booking data
 * @returns {Promise} API response
 */
export const createBusBooking = async bookingData => {
   try {
      const response = await axiosInstance.post('/bookings/bus', bookingData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create train booking
 * @param {Object} bookingData - Train booking data
 * @returns {Promise} API response
 */
export const createTrainBooking = async bookingData => {
   try {
      const response = await axiosInstance.post('/bookings/train', bookingData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create hotel booking
 * @param {Object} bookingData - Hotel booking data
 * @returns {Promise} API response
 */
export const createHotelBooking = async bookingData => {
   try {
      const response = await axiosInstance.post('/bookings/hotel', bookingData);
      return response.data;
   } catch (error) {
      throw error;
   }
};
