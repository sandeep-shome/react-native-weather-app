import React from "react";
import { Text } from "react-native";

type CurrentLocationTextProps = {
  cityName: string;
  countryName: string;
};

const CurrentLocationText: React.FC<CurrentLocationTextProps> = ({
  cityName,
  countryName,
}) => {
  return (
    <Text
      style={{
        textAlign: "center",
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
      }}
    >
      {cityName}, <Text style={{ fontWeight: "semibold" }}>{countryName}</Text>
    </Text>
  );
};

export default CurrentLocationText;
