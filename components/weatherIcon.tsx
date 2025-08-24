import React from "react";
import { Image, View } from "react-native";

type WeatherIconProps = {
  height: number;
  width: number;
  icon: string;
};

const WeatherIcon: React.FC<WeatherIconProps> = ({ width, height, icon }) => {
  return (
    <View style={{ flexDirection: "row", justifyContent: "center" }}>
      <Image source={{ uri: `https:${icon}` }} style={{ width, height }} />
    </View>
  );
};

export default WeatherIcon;
