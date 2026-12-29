import { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { ui } from "../theme";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    if (!name || !email || !phone || !password) return Alert.alert("Please fill all fields");
        try {
      const { data } = await api.post("/auth/login", { email, password });
      await SecureStore.setItemAsync("token", data.token);
      await SecureStore.setItemAsync("farmerId", data.farmer.id); // add this
      navigation.reset({ index: 0, routes: [{ name: "Dashboard" }] });
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Cannot reach the server");
    }
  };

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <View style={ui.banner}><Text style={ui.bannerText}>Smart Krishi</Text></View>
      <Text style={ui.title}>Create an account</Text>
      <Field label="Full name" value={name} onChangeText={setName} placeholder="Enter your full name" />
      <Field label="Email" value={email} onChangeText={setEmail} placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" />
      <Field label="Phone number" value={phone} onChangeText={setPhone} placeholder="98XXXXXXXX" keyboardType="phone-pad" />
      <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry />
      <AppButton title="Create account" onPress={register} />
    </ScrollView>
  );
}