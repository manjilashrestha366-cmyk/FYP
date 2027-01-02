import { useState } from "react";
import { ScrollView, Alert } from "react-native";
import api from "../services/api";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { validateProfileForm } from "../utils/validation";
import { ui } from "../theme";

export default function EditProfileScreen({ route, navigation }) {
  const [name, setName] = useState(route.params?.farmer?.name || "");
  const [phone, setPhone] = useState(route.params?.farmer?.phone || "");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const save = async () => {
    if (saving) return;
    const validationErrors = validateProfileForm({ name, phone });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      await api.put("/auth/profile", { name: name.trim(), phone: phone.trim() });
      navigation.goBack();
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
      Alert.alert("Error", error.response?.data?.message || "Could not save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
      <Field
        icon="person-outline"
        label="Name"
        value={name}
        onChangeText={(value) => { setName(value); clearError("name"); }}
        placeholder="Enter your full name"
        error={errors.name}
      />
      <Field
        icon="call-outline"
        label="Phone"
        value={phone}
        onChangeText={(value) => { setPhone(value); clearError("phone"); }}
        placeholder="98XXXXXXXX"
        keyboardType="phone-pad"
        maxLength={10}
        error={errors.phone}
      />
      <AppButton title={saving ? "Saving..." : "Save"} onPress={save} disabled={saving} />
    </ScrollView>
  );
}
