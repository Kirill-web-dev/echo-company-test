import React from "react";
import { TouchableOpacity, Image, View, Text, StyleSheet } from "react-native";

interface AvatarProps {
  size?: number;
  imageUri: string | null;
  onPress: () => void;
  placeholderText?: string;
}

export function Avatar({ size = 96, imageUri, onPress, placeholderText = "" }: AvatarProps) {
  const circleStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, circleStyle]}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={[styles.image, circleStyle]} />
      ) : (
        <View style={[styles.placeholder, circleStyle]}>
          <Text style={[styles.placeholderText, { fontSize: size * 0.4 }]}>{placeholderText.slice(0, 2).toUpperCase()}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    backgroundColor: "#E1E8ED",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  placeholder: {
    backgroundColor: "#4285F4",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#fff",
    fontWeight: "600",
  },
});
