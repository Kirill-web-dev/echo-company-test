import { StyleSheet, View, ActivityIndicator, Touchable, TouchableHighlight } from "react-native";
import MapView, { Circle, Marker } from "react-native-maps";
import { MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MapScreen() {
  const mapRef = useRef(null);
  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [loading, setLoading] = useState(true);

  const getLocationPermission = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Доступ к геопозиции не разрешен");

      setLoading(false);
      return;
    }

    try {
      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocation(currentLocation.coords);
    } catch (error) {
      let lastLocation = await Location.getLastKnownPositionAsync();

      if (lastLocation !== null) {
        setLocation(lastLocation.coords);
      } else {
        console.log("Не удалось определить местоположение");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocationPermission();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: location!.latitude,
          longitude: location!.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        <Marker coordinate={location} title="Вы здесь" description="Ваше текущее местоположение" />
        <Circle center={location} radius={500} strokeColor="rgba(66, 133, 244, 1)" fillColor="rgba(66, 133, 244, 0.2)" strokeWidth={2} />
      </MapView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
