import Feather from "@expo/vector-icons/Feather";
import Fontisto from "@expo/vector-icons/Fontisto";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { Text, View } from "react-native";

type StatProps = {
  windSpeed: number;
  humidity: number;
  uv: number;
  cloud: number;
};

const Stats: React.FC<StatProps> = ({ windSpeed, humidity, uv }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        marginHorizontal: 16,
        justifyContent: "space-between",
      }}
    >
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Fontisto name="wind" size={24} color="white" />
        <Text
          style={{
            color: "white",
            marginLeft: 8,
            fontSize: 18,
            fontWeight: "semibold",
          }}
        >
          {windSpeed}Km
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <MaterialCommunityIcons name="water-outline" size={30} color="white" />
        <Text
          style={{
            color: "white",
            marginLeft: 2,
            fontSize: 18,
            fontWeight: "semibold",
          }}
        >
          {humidity}%
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Feather name="sun" size={24} color="white" />
        <Text
          style={{
            color: "white",
            marginLeft: 8,
            fontSize: 18,
            fontWeight: "semibold",
          }}
        >
          {uv}
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Feather name="cloud" size={24} color="white" />
        <Text
          style={{
            color: "white",
            marginLeft: 8,
            fontSize: 18,
            fontWeight: "semibold",
          }}
        >
          {uv}
        </Text>
      </View>
    </View>
  );
};

export default Stats;
