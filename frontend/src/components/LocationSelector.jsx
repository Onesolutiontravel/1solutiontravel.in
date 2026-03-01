import React, { useState, useMemo } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { Country, State, City } from 'country-state-city';

/**
 * LocationSelector Component
 * 
 * A reusable component for selecting Country, State, and City with search functionality.
 * 
 * @param {Object} props
 * @param {Object} props.value - Current selected values { country: string, state: string, city: string }
 * @param {Function} props.onChange - Callback when location changes (country, state, city) => void
 * @param {boolean} props.showCountry - Show country dropdown (default: true)
 * @param {boolean} props.showState - Show state dropdown (default: true)
 * @param {boolean} props.showCity - Show city dropdown (default: true)
 * @param {boolean} props.required - Mark fields as required (default: false)
 * @param {string} props.layout - Layout: 'grid' | 'stack' (default: 'grid')
 * @param {string} props.countryLabel - Custom label for country (default: 'Country')
 * @param {string} props.stateLabel - Custom label for state (default: 'State')
 * @param {string} props.cityLabel - Custom label for city (default: 'City')
 * @param {string} props.className - Additional CSS classes for container
 * @param {boolean} props.disabled - Disable all dropdowns (default: false)
 * 
 * @example
 * <LocationSelector
 *   value={{ country: 'India', state: 'Maharashtra', city: 'Mumbai' }}
 *   onChange={(country, state, city) => console.log(country, state, city)}
 *   layout="grid"
 *   required
 * />
 */
const LocationSelector = ({
   value = { country: '', state: '', city: '' },
   onChange,
   showCountry = true,
   showState = true,
   showCity = true,
   required = false,
   layout = 'grid',
   countryLabel = 'Country',
   stateLabel = 'State',
   cityLabel = 'City',
   className = '',
   disabled = false,
}) => {
   // ISO codes for location lookup
   const [selectedCountryCode, setSelectedCountryCode] = useState('');
   const [selectedStateCode, setSelectedStateCode] = useState('');

   // Search states for filtering
   const [countrySearch, setCountrySearch] = useState('');
   const [stateSearch, setStateSearch] = useState('');
   const [citySearch, setCitySearch] = useState('');

   // Memoized location data
   const countries = useMemo(() => Country.getAllCountries(), []);

   const states = useMemo(() => {
      if (!selectedCountryCode) return [];
      return State.getStatesOfCountry(selectedCountryCode);
   }, [selectedCountryCode]);

   const cities = useMemo(() => {
      if (!selectedCountryCode || !selectedStateCode) return [];
      return City.getCitiesOfState(selectedCountryCode, selectedStateCode);
   }, [selectedCountryCode, selectedStateCode]);

   // Filtered location data based on search
   const filteredCountries = useMemo(() => {
      if (!countrySearch) return countries;
      return countries.filter(country =>
         country.name.toLowerCase().includes(countrySearch.toLowerCase())
      );
   }, [countries, countrySearch]);

   const filteredStates = useMemo(() => {
      if (!stateSearch) return states;
      return states.filter(state =>
         state.name.toLowerCase().includes(stateSearch.toLowerCase())
      );
   }, [states, stateSearch]);

   const filteredCities = useMemo(() => {
      if (!citySearch) return cities;
      return cities.filter(city =>
         city.name.toLowerCase().includes(citySearch.toLowerCase())
      );
   }, [cities, citySearch]);

   // Handlers
   const handleCountrySelect = (countryCode) => {
      const country = countries.find(c => c.isoCode === countryCode);
      if (country) {
         setSelectedCountryCode(country.isoCode);
         setSelectedStateCode('');
         setCountrySearch('');

         // Call onChange with updated values (reset state and city)
         onChange?.(country.name, '', '');
      }
   };

   const handleStateSelect = (stateCode) => {
      const state = states.find(s => s.isoCode === stateCode);
      if (state) {
         setSelectedStateCode(state.isoCode);
         setStateSearch('');

         // Call onChange with updated values (reset city)
         onChange?.(value.country, state.name, '');
      }
   };

   const handleCitySelect = (cityName) => {
      setCitySearch('');

      // Call onChange with updated values
      onChange?.(value.country, value.state, cityName);
   };

   // Sync internal state when value prop changes externally
   React.useEffect(() => {
      if (value.country) {
         const country = countries.find(c => c.name === value.country);
         if (country) {
            setSelectedCountryCode(country.isoCode);
         }
      }
      if (value.state && selectedCountryCode) {
         const state = State.getStatesOfCountry(selectedCountryCode).find(s => s.name === value.state);
         if (state) {
            setSelectedStateCode(state.isoCode);
         }
      }
   }, [value.country, value.state, countries, selectedCountryCode]);

   const containerClass = layout === 'grid'
      ? 'grid grid-cols-1 md:grid-cols-3 gap-4'
      : 'space-y-4';

   return (
      <div className={`${containerClass} ${className}`}>
         {/* Country Dropdown */}
         {showCountry && (
            <div className="space-y-2">
               <Label htmlFor="country">
                  {countryLabel}
                  {required && <span className="text-red-500 ml-1">*</span>}
               </Label>
               <Select
                  value={selectedCountryCode}
                  onValueChange={handleCountrySelect}
                  disabled={disabled}
               >
                  <SelectTrigger className="w-full h-11 px-4 text-sm">
                     <SelectValue placeholder={`Select ${countryLabel.toLowerCase()}`} />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px] z-[100000]">
                     <ScrollArea className="h-[250px]">
                        {filteredCountries.length === 0 ? (
                           <div className="py-6 text-center text-sm text-muted-foreground">
                              No {countryLabel.toLowerCase()} found.
                           </div>
                        ) : (
                           filteredCountries.map((country) => (
                              <SelectItem
                                 key={country.isoCode}
                                 value={country.isoCode}
                                 className="cursor-pointer"
                              >
                                 {country.name}
                              </SelectItem>
                           ))
                        )}
                     </ScrollArea>
                  </SelectContent>
               </Select>
            </div>
         )}

         {/* State Dropdown */}
         {showState && (
            <div className="space-y-2">
               <Label htmlFor="state">
                  {stateLabel}
                  {required && <span className="text-red-500 ml-1">*</span>}
               </Label>
               <Select
                  value={selectedStateCode}
                  onValueChange={handleStateSelect}
                  disabled={disabled || !selectedCountryCode}
               >
                  <SelectTrigger className="w-full h-11 px-4 text-sm">
                     <SelectValue
                        placeholder={selectedCountryCode ? `Select ${stateLabel.toLowerCase()}` : `Select ${countryLabel.toLowerCase()} first`}
                     />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px] z-[100000]">
                     <ScrollArea className="h-[250px]">
                        {filteredStates.length === 0 ? (
                           <div className="py-6 text-center text-sm text-muted-foreground">
                              {states.length === 0 ? `No ${stateLabel.toLowerCase()}s available` : `No ${stateLabel.toLowerCase()} found.`}
                           </div>
                        ) : (
                           filteredStates.map((state) => (
                              <SelectItem
                                 key={state.isoCode}
                                 value={state.isoCode}
                                 className="cursor-pointer"
                              >
                                 {state.name}
                              </SelectItem>
                           ))
                        )}
                     </ScrollArea>
                  </SelectContent>
               </Select>
            </div>
         )}

         {/* City Dropdown */}
         {showCity && (
            <div className="space-y-2">
               <Label htmlFor="city">
                  {cityLabel}
                  {required && <span className="text-red-500 ml-1">*</span>}
               </Label>
               <Select
                  value={value.city}
                  onValueChange={handleCitySelect}
                  disabled={disabled || !selectedStateCode}
               >
                  <SelectTrigger className="w-full h-11 px-4 text-sm">
                     <SelectValue
                        placeholder={selectedStateCode ? `Select ${cityLabel.toLowerCase()}` : `Select ${stateLabel.toLowerCase()} first`}
                     />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px] z-[100000]">
                     <ScrollArea className="h-[250px]">
                        {filteredCities.length === 0 ? (
                           <div className="py-6 text-center text-sm text-muted-foreground">
                              {cities.length === 0 ? `No ${cityLabel.toLowerCase()}s available` : `No ${cityLabel.toLowerCase()} found.`}
                           </div>
                        ) : (
                           filteredCities.map((city) => (
                              <SelectItem
                                 key={city.name}
                                 value={city.name}
                                 className="cursor-pointer"
                              >
                                 {city.name}
                              </SelectItem>
                           ))
                        )}
                     </ScrollArea>
                  </SelectContent>
               </Select>
            </div>
         )}
      </div>
   );
};

export default LocationSelector;
