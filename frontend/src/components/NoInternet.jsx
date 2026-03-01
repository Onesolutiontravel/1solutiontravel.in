import React from 'react';

const NoInternet = () => {

   return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
         <div className="text-center space-y-4 px-6">
            <h1 className="text-4xl font-light text-gray-800 dark:text-gray-200 tracking-tight">
               No Internet Connection
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 font-light max-w-md mx-auto">
               Please check your connection and try again
            </p>
         </div>
      </div>
   );
};

export default NoInternet;
