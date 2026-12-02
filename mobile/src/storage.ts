import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const SERVER_URL_KEY = 'omniroute.serverUrl';
const API_KEY_KEY = 'omniroute.apiKey';

export const DEFAULT_SERVER_URL = 'http://localhost:20128';

export async function loadSettings() {
  const [serverUrl, apiKey] = await Promise.all([
    AsyncStorage.getItem(SERVER_URL_KEY),
    SecureStore.getItemAsync(API_KEY_KEY),
  ]);

  return {
    serverUrl: serverUrl ?? DEFAULT_SERVER_URL,
    apiKey: apiKey ?? '',
  };
}

export async function saveSettings(serverUrl: string, apiKey: string) {
  await AsyncStorage.setItem(SERVER_URL_KEY, serverUrl.trim().replace(/\/$/, ''));
  if (apiKey.trim()) {
    await SecureStore.setItemAsync(API_KEY_KEY, apiKey.trim());
  } else {
    await SecureStore.deleteItemAsync(API_KEY_KEY);
  }
}
