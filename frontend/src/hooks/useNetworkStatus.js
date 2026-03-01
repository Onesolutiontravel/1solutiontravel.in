import { useState, useEffect } from 'react';

/**
 * Custom hook to detect online/offline network status
 * @returns {boolean} isOnline - true if online, false if offline
 */
const useNetworkStatus = () => {
   const [isOnline, setIsOnline] = useState(navigator.onLine);

   useEffect(() => {
      // Handler for when the connection comes back online
      const handleOnline = () => {
         setIsOnline(true);
      };

      // Handler for when the connection goes offline
      const handleOffline = () => {
         setIsOnline(false);
      };

      // Add event listeners
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      // Cleanup event listeners on unmount
      return () => {
         window.removeEventListener('online', handleOnline);
         window.removeEventListener('offline', handleOffline);
      };
   }, []);

   return isOnline;
};

export default useNetworkStatus;
