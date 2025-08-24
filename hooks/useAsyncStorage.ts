import AsyncStorage from "@react-native-async-storage/async-storage";

export const useAsyncStorage = () => {
  const setValue = async (key: string, value: any) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  };
  const getValue = async (key: string) => {
    const val = await AsyncStorage.getItem(key);
    return val;
  };
  return {
    setValue,
    getValue,
  };
};
