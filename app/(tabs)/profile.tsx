import React, { useState, useEffect } from "react";
import { View, StyleSheet, Alert, ActivityIndicator, Text } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import { Avatar } from "@/components/Avatar";

const AVATAR_DIR = `${FileSystem.documentDirectory}avatars/`;
const AVATAR_PATH = `${AVATAR_DIR}profile_photo.jpg`;

export default function ProfileScreen() {
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedAvatar();
  }, []);

  const loadSavedAvatar = async () => {
    try {
      const fileInfo = await FileSystem.getInfoAsync(AVATAR_PATH);
      if (fileInfo.exists) {
        setAvatarUri(AVATAR_PATH);
      }
    } catch (error) {
      console.log("Ошибка загрузки аватара:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveAvatar = async (tempUri: string) => {
    try {
      const dirInfo = await FileSystem.getInfoAsync(AVATAR_DIR);
      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(AVATAR_DIR, { intermediates: true });
      }

      const timestamp = Date.now();
      const newAvatarPath = `${AVATAR_DIR}profile_${timestamp}.jpg`;

      await FileSystem.copyAsync({
        from: tempUri,
        to: newAvatarPath,
      });

      setAvatarUri(newAvatarPath);
    } catch (error) {
      console.log("Ошибка сохранения:", error);
      Alert.alert("Ошибка", "Не удалось сохранить фото");
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Нет доступа", "Разрешите доступ к камере в настройках");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets[0]) {
        await saveAvatar(result.assets[0].uri);
      }
    } catch (error) {
      console.log("Ошибка камеры:", error);
      Alert.alert("Ошибка", "Не удалось сделать фото");
    }
  };

  const selectFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Нет доступа", "Разрешите доступ к галерее");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await saveAvatar(result.assets[0].uri);
      }
    } catch (error) {
      console.log("Ошибка галереи:", error);
      Alert.alert("Ошибка", "Не удалось выбрать фото");
    }
  };

  const onAvatarPress = () => {
    Alert.alert("Фото профиля", "Выберите источник", [
      { text: "Сделать фото", onPress: takePhoto },
      { text: "Выбрать из галереи", onPress: selectFromGallery },
      { text: "Отмена", style: "cancel" },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Avatar size={120} imageUri={avatarUri} onPress={onAvatarPress} placeholderText="USER" />
        <Text style={styles.hint}>Нажмите на аватар, чтобы изменить фото</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  hint: {
    marginTop: 20,
    color: "#888",
    textAlign: "center",
  },
});
