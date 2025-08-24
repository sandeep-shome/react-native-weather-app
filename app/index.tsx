import CurrentLocationText from "@/components/currentLocationText";
import DailyForecast from "@/components/dailyForecast";
import SearchBox from "@/components/searchBox";
import Stats from "@/components/stats";
import WeatherIcon from "@/components/weatherIcon";
import { useAsyncStorage } from "@/hooks/useAsyncStorage";
import { useWeather } from "@/hooks/useWeather";
import { useEffect, useState } from "react";
import {
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const [loc, setLoc] = useState<string>("");
  const { weather, getWeather } = useWeather();
  const { getValue, setValue } = useAsyncStorage();

  const getWeatherForLastLocation = async () => {
    const lastLocation = await getValue("location");
    getWeather(lastLocation || "london");
  };

  useEffect(() => {
    if (loc === "") {
      getWeatherForLastLocation();
    } else {
      getWeather(loc);
      setValue("location", loc);
    }
  }, [loc]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle={"light-content"} />
      <Image
        source={require("../assets/images/bg.png")}
        blurRadius={70}
        style={styles.imageBG}
      />
      {!weather ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "white" }}>Loading...</Text>
        </View>
      ) : (
        <SafeAreaView style={styles.AndroidSafeArea}>
          <SearchBox setLoc={setLoc} />
          <View style={styles.forecastContainer}>
            <CurrentLocationText
              cityName={weather?.location.name || ""}
              countryName={weather?.location.country || ""}
            />
            <WeatherIcon
              height={200}
              width={200}
              icon={weather.current.condition.icon}
            />
            <View style={{ gap: 4 }}>
              <Text style={styles.tempText}>
                {weather?.current.temp_c}&#176;
              </Text>
              <Text style={styles.weatherText}>
                {weather?.current.condition.text}
              </Text>
            </View>
            <Stats
              windSpeed={weather?.current.wind_kph!}
              humidity={weather?.current.humidity!}
              uv={weather?.current.uv!}
              cloud={weather?.current.cloud}
            />
          </View>
          <DailyForecast forecast={weather?.forecast.forecastday!} />
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  AndroidSafeArea: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight! + 10 : 0,
  },
  container: {
    flex: 1,
    position: "relative",
  },
  imageBG: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  },
  forecastContainer: {
    marginLeft: 16,
    display: "flex",
    justifyContent: "space-around",
    flex: 1,
    marginBottom: 8,
  },
  tempText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
    fontSize: 68,
    marginLeft: 20,
  },
  weatherText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
    fontSize: 18,
  },
});
