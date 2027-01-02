import { useState } from "react";
import { ScrollView, Text, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { validateLoginForm } from "../utils/validation";
import { ui } from "../theme";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const login = async () => {
    if (loading) return;
    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });
      await SecureStore.setItemAsync("token", data.token);
      await SecureStore.setItemAsync("farmerId", data.farmer.id);
      navigation.reset({ index: 0, routes: [{ name: "Dashboard" }] });
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
      Alert.alert(
        "Error",
        error.response?.data?.message || "Cannot reach the server"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
      <Text style={ui.title}>Welcome Back</Text>
      <Field
        icon="mail-outline"
        label="Email"
        value={email}
        onChangeText={(value) => { setEmail(value); clearError("email"); }}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        error={errors.email}
      />
      <Field
        icon="lock-closed-outline"
        label="Password"
        value={password}
        onChangeText={(value) => { setPassword(value); clearError("password"); }}
        placeholder="Enter your password"
        secureTextEntry
        error={errors.password}
      />
      <AppButton title={loading ? "Signing In..." : "Sign In"} onPress={login} disabled={loading} />
      <Text
        style={{ textAlign: "center", marginTop: 20 }}
        onPress={() => navigation.navigate("Register")}
      >
        New to Smart Krishi? Create Account
      </Text>
    </ScrollView>
  );
}
