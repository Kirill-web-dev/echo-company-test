import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import * as SecureStore from "expo-secure-store";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import Sidebar from "@/components/Sidebar";

export default function LoginScreen() {
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      if (email === "test@test.ru" || password === "111111") {
        await SecureStore.setItemAsync("auth_token", "supersecretauthtoken");
        await new Promise((resolve) => setTimeout(resolve, 3000));
        router.replace("/(tabs)/map");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        console.log("Ошибка введеных данных, проверьте почту или пароль");

        setIsLoading(false);
      }
    } catch (error) {
      console.log(`Ошибка входа: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Sidebar />
      <View style={style.container}>
        <View style={style.logo}>
          <Text style={{ color: "white", fontSize: 24 }}>LG</Text>
        </View>
        <TextInput value={email} onChangeText={setEmail} editable={isLoading} style={[style.input, isLoading && style.inputLoading]} placeholder="Введите ваш email" />
        <View style={style.passwordInput}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            editable={isLoading}
            style={[style.input, isLoading && style.inputLoading]}
            placeholder="Введите пароль"
            secureTextEntry={!isPasswordShown}
          />
          <MaterialIcons name={`${isPasswordShown ? "visibility-off" : "visibility"}`} style={style.icon} size={24} onPress={() => setIsPasswordShown((prev) => !prev)} />
        </View>
        <TouchableOpacity onPress={onSubmit} style={[style.button, isLoading && style.buttonLoading]} disabled={isLoading}>
          {isLoading ? <ActivityIndicator size={"small"} color={"white"} /> : <Text style={{ color: "white", textAlign: "center" }}>Войти</Text>}
        </TouchableOpacity>
      </View>
    </>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    rowGap: 12,
    paddingHorizontal: 48,
  },
  logo: {
    backgroundColor: "gray",
    width: 64,
    height: 64,
    borderRadius: 99999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  passwordInput: {
    position: "relative",
    width: "100%",
  },
  icon: {
    position: "absolute",
    right: 4,
    top: 9,
  },
  input: {
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 12,
    width: "100%",
    paddingRight: 28,
    paddingLeft: 14,
  },
  inputLoading: {
    opacity: 0.5,
  },
  button: {
    backgroundColor: "blue",
    borderRadius: 6,
    width: "100%",
    paddingVertical: 12,
  },
  buttonLoading: {
    opacity: 0.5,
  },
});
