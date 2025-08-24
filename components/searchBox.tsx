import { useSearchInputText } from "@/hooks/useSearchInputText";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import * as Location from "expo-location";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type SearcBoxProps = {
  setLoc: (loc: string) => void;
};

const SearchBox: React.FC<SearcBoxProps> = ({ setLoc }) => {
  const [showSearch, toggleShowSearch] = useState(false);
  const { handleTextChange, locations, resetLocations } = useSearchInputText();

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Location Permission declined",
        "Current location is required to show weather forecast for your area",
        [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel",
          },
          { text: "Settings", onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLoc(
      `${location.coords.latitude}` + "," + `${location.coords.longitude}`
    );
  };

  return (
    <View style={styles.searchBox}>
      <View
        style={{
          ...styles.searchArea,
          backgroundColor: showSearch ? "rgba(255,255,255,0.2)" : "transparent",
          borderRadius: showSearch ? 100 : 0,
          justifyContent: showSearch ? "flex-end" : "space-between",
        }}
      >
        {!showSearch && (
          <TouchableOpacity
            style={{ ...styles.Btn, paddingHorizontal: 15 }}
            onPress={() => getLocation()}
          >
            <FontAwesome name="location-arrow" size={24} color="white" />
          </TouchableOpacity>
        )}
        {showSearch && (
          <TextInput
            placeholder="Search city"
            style={styles.textBox}
            onChangeText={handleTextChange}
          />
        )}
        <TouchableOpacity
          style={styles.Btn}
          onPress={() => toggleShowSearch((prev) => !prev)}
        >
          <Feather name="search" size={24} color={"white"} />
        </TouchableOpacity>
      </View>
      {locations.length > 0 && showSearch && (
        <View style={styles.locationContainer}>
          {locations.map((loc, index) => (
            <TouchableOpacity
              key={index}
              style={{
                ...styles.locationBtn,
                borderBottomWidth: locations.length !== index + 1 ? 1 : 0,
              }}
              onPress={() => {
                setLoc(loc.name);
                resetLocations();
              }}
            >
              <Text style={{ fontSize: 16 }}>
                {loc.name}, {loc.country}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  searchBox: {
    height: "7%",
    marginLeft: 16,
    marginRight: 16,
    position: "relative",
    zIndex: 50,
  },
  searchArea: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  textBox: {
    paddingLeft: 24,
    height: 60,
    flex: 1,
    fontSize: 16,
    color: "#fff",
  },
  Btn: {
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 12,
    margin: 6,
  },
  locationContainer: {
    position: "absolute",
    backgroundColor: "rgba(207, 201, 201, 0.76)",
    borderRadius: 16,
    top: 68,
    width: "100%",
  },
  locationBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 4,
    borderBottomColor: "gray",
  },
});

export default SearchBox;
