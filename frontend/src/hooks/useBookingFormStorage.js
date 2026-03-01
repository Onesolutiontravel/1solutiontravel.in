import { useState, useEffect } from 'react';

/**
 * Custom hook for managing booking form state with localStorage persistence
 * @param {string} formKey - Unique key for localStorage (e.g., 'flightBooking', 'carBooking')
 * @param {Object} initialState - Initial form state
 * @returns {[Object, Function, Function]} - [formData, setFormData, clearFormData]
 */
export const useBookingFormStorage = (formKey, initialState) => {
   const storageKey = `booking_form_${formKey}`;

   // Initialize state from localStorage or use initialState
   const [formData, setFormDataState] = useState(() => {
      try {
         const savedData = localStorage.getItem(storageKey);
         if (savedData) {
            const parsed = JSON.parse(savedData);
            // Convert date strings back to Date objects if they exist
            if (parsed.departureDate) parsed.departureDate = new Date(parsed.departureDate);
            if (parsed.returnDate) parsed.returnDate = new Date(parsed.returnDate);
            if (parsed.checkInDate) parsed.checkInDate = new Date(parsed.checkInDate);
            if (parsed.checkOutDate) parsed.checkOutDate = new Date(parsed.checkOutDate);
            if (parsed.pickupDateTime) parsed.pickupDateTime = new Date(parsed.pickupDateTime);
            if (parsed.returnDateTime) parsed.returnDateTime = new Date(parsed.returnDateTime);
            return { ...initialState, ...parsed };
         }
      } catch (error) {
         console.error('Error loading form data from localStorage:', error);
      }
      return initialState;
   });

   // Custom setFormData that also saves to localStorage
   const setFormData = (newData) => {
      setFormDataState((prevData) => {
         const updatedData = typeof newData === 'function' ? newData(prevData) : newData;

         try {
            // Save to localStorage
            localStorage.setItem(storageKey, JSON.stringify(updatedData));
         } catch (error) {
            console.error('Error saving form data to localStorage:', error);
         }

         return updatedData;
      });
   };

   // Clear form data from both state and localStorage
   const clearFormData = () => {
      setFormDataState(initialState);
      try {
         localStorage.removeItem(storageKey);
      } catch (error) {
         console.error('Error clearing form data from localStorage:', error);
      }
   };

   return [formData, setFormData, clearFormData];
};

export default useBookingFormStorage;
