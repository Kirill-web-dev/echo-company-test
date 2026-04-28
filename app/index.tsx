import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect } from "react";

export default function MainScreen() {
  const checkAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync("auth_token");

      if (token) {
        router.replace("/(tabs)/map");
      } else {
        router.replace("/login");
      }
    } catch (error) {
      console.log(`Ошибка в получении токена авторизации: ${error}`);
      router.replace("/login");
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);
}
