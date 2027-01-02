import { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { validateRegisterForm } from "../utils/validation";
import { ui } from "../theme";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const register = async () => {
    if (loading) return;
    const validationErrors = validateRegisterForm({
      name,
      email,
      phone,
      password,
      confirmPassword,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
        confirmPassword,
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
      <View style={ui.banner}><Text style={ui.bannerText}>Smart Krishi</Text></View>
      <Text style={ui.title}>Create an account</Text>
      <Field
        icon="person-outline"
        label="Full name"
        value={name}
        onChangeText={(value) => { setName(value); clearError("name"); }}
        placeholder="Enter your full name"
        error={errors.name}
      />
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
        icon="call-outline"
        label="Phone number"
        value={phone}
        onChangeText={(value) => { setPhone(value); clearError("phone"); }}
        placeholder="98XXXXXXXX"
        keyboardType="phone-pad"
        maxLength={10}
        error={errors.phone}
      />
      <Field
        icon="lock-closed-outline"
        label="Password"
        value={password}
        onChangeText={(value) => { setPassword(value); clearError("password"); clearError("confirmPassword"); }}
        placeholder="8+ chars, with letter & number"
        secureTextEntry
        error={errors.password}
      />
      <Field
        icon="lock-closed-outline"
        label="Confirm password"
        value={confirmPassword}
        onChangeText={(value) => { setConfirmPassword(value); clearError("confirmPassword"); }}
        placeholder="Re-enter your password"
        secureTextEntry
        error={errors.confirmPassword}
      />
      <AppButton title={loading ? "Creating account..." : "Create account"} onPress={register} disabled={loading} />
    </ScrollView>
  );
}
