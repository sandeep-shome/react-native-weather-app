import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import WeatherIcon from "./weatherIcon";

type DialyForecastProps = {
  forecast: {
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

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const DailyForecast: React.FC<DialyForecastProps> = ({ forecast }) => {
  return (
    <View style={{ marginBottom: 40, gap: 12 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 20,
          rowGap: 8,
        }}
      >
        <Feather name="calendar" size={24} color="white" />
        <Text style={{ color: "white", fontSize: 18, marginLeft: 8 }}>
          Daily forecast
        </Text>
      </View>
      <ScrollView
        horizontal
        contentContainerStyle={{ paddingHorizontal: 15 }}
        showsHorizontalScrollIndicator={false}
      >
        {forecast.map((forecastday, index) => {
          const date = new Date(forecastday.date);
          const dateDay = date.getDay();
          return (
            <View
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: 106,
                paddingVertical: 12,
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.15)",
                marginRight: 12,
              }}
              key={index}
            >
              <WeatherIcon
                width={56}
                height={56}
                icon={forecastday.day.condition.icon}
              />
              <Text style={{ color: "white" }}>{dayNames[dateDay]}</Text>
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "semibold",
                }}
              >
                {forecastday.day.avgtemp_c}&#176;
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default DailyForecast;
