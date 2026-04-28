import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useEffect, useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { Avatar } from "./Avatar";
import * as FileSystem from "expo-file-system/legacy";
import { Link } from "expo-router";

const AVATAR_DIR = `${FileSystem.documentDirectory}avatars/`;
const AVATAR_PATH = `${AVATAR_DIR}profile_photo.jpg`;

export default function Sidebar() {
  const [visible, setVisible] = useState(false);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const loadSavedAvatar = async () => {
    try {
      const fileInfo = await FileSystem.getInfoAsync(AVATAR_PATH);
      if (fileInfo.exists) {
        setAvatarUri(AVATAR_PATH);
      }
    } catch (error) {
      console.log("Ошибка загрузки аватара:", error);
    }
  };

  useEffect(() => {
    loadSavedAvatar();
  }, []);

  if (!visible) return <MaterialIcons name="menu" style={{ position: "absolute", left: 16, top: 48, zIndex: 100 }} size={24} onPress={() => setVisible(true)} />;

  return (
    <>
      {visible && (
        <View style={[styles.overlay]}>
          <TouchableOpacity style={styles.overlayTouchable} activeOpacity={1} onPress={() => setVisible((prev) => !prev)} />
        </View>
      )}

      <View style={styles.sidebar}>
        <TouchableOpacity onPress={() => setVisible((prev) => !prev)} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.content}>
          <Avatar imageUri={avatarUri} onPress={() => {}} />
          <View>
            <Link href={"/(tabs)/map"} style={styles.menuItem} onPress={() => setVisible(false)}>
              Карта
            </Link>
            <Link href={"/(tabs)/profile"} style={styles.menuItem} onPress={() => setVisible(false)}>
              Профиль
            </Link>
            <Link href={"/login"} style={styles.menuItem} onPress={() => setVisible(false)}>
              Страница входа
            </Link>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#00000030",
    zIndex: 99,
  },
  overlayTouchable: {
    flex: 1,
  },
  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: "white",
    paddingTop: 50,
    zIndex: 100,
    elevation: 5,
  },
  closeButton: {
    position: "absolute",
    right: 15,
    top: 15,
    padding: 10,
    zIndex: 1,
  },
  closeText: {
    fontSize: 20,
    color: "#666",
  },
  content: {
    flex: 1,
    padding: 20,
    rowGap: 20,
  },
  menuItem: {
    fontSize: 18,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
});
