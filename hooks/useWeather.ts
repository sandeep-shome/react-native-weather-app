import { useState } from "react";

type Weather = {
  location: {
    name: string;
    country: string;
  };
  current: {
    temp_c: number;
    condition: {
      text: string;
      icon: string;
    };
    wind_kph: number;
    humidity: number;
    uv: number;
    cloud: number;
  };
  forecast: {
    forecastday: {
      date: string;
      day: {
        avgtemp_c: string;
        condition: {
          text: string;
          icon: string;
        };
      };
    }[];
  };
};

export const useWeather = () => {
  const [weather, setWeather] = useState<Weather>();
  const [loading, setLoading] = useState<boolean>(true);

  const getWeather = async (loc: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?&key=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}&q=${loc}&days=5`,
        {
          method: "GET",
        }
      );
      const data: Weather = await res.json();
      setWeather(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error); //TODO: remove log
    }
  };

  return {
    weather,
    loading,
    getWeather,
  };
};
