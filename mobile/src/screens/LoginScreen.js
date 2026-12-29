import { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { ui } from "../theme";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (!email || !password) return Alert.alert("Please fill all fields");
        try {
      const { data } = await api.post("/auth/login", { email, password });
      await SecureStore.setItemAsync("token", data.token);
      await SecureStore.setItemAsync("farmerId", data.farmer.id); // add this
      navigation.reset({ index: 0, routes: [{ name: "Dashboard" }] });
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message || "Cannot reach the server",
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <Text style={ui.title}>Welcome Back</Text>
      <Field
        icon="mail-outline"
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Field
        icon="lock-closed-outline"
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <AppButton title="Sign In" onPress={login} />
      <Text
        style={{ textAlign: "center", marginTop: 20 }}
        onPress={() => navigation.navigate("Register")}
      >
        New to Smart Krishi? Create Account
      </Text>
    </ScrollView>
  );
}
