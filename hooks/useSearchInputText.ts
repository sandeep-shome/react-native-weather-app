import { debounce } from "lodash";
import { useCallback, useState } from "react";

type Location = {
  name: string;
  country: string;
};

export const useSearchInputText = () => {
  const [locations, setlocation] = useState<Location[]>([]);

  // Fetch all the related locations
  const handleLoadLocations = async (query: string) => {
    if (query.length > 0) {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/search.json?&key=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}&q=${query}`,
          {
            method: "GET",
          }
        );
        const data = await res.json();
        setlocation(data);
      } catch (err) {
        console.log(err);
      }
    }
  };

  const resetLocations = () => setlocation([]);

  // Helps to fire the fn after 1.2 sec
  const handleTextChange = useCallback(debounce(handleLoadLocations, 1200), []);

  return { handleTextChange, locations, resetLocations };
};
