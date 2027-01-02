import { useEffect, useState } from "react";
import { ScrollView, View, Text, Button, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import Field from "../components/Field";
import AppButton from "../components/AppButton";
import { validateFarmForm } from "../utils/validation";
import { ui, green } from "../theme";
import { getFarms, addFarm, deleteFarm } from "../database/db";

export default function FarmsScreen({ navigation }) {
  const [farms, setFarms] = useState([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const farmerId = await SecureStore.getItemAsync("farmerId");
    if (farmerId) setFarms(await getFarms(farmerId));
  };

  useEffect(() => { load(); }, []);

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const save = async () => {
    if (saving) return;
    const farmerId = await SecureStore.getItemAsync("farmerId");
    if (!farmerId) return Alert.alert("Error", "Please log out and log in again");

    const validationErrors = validateFarmForm({ name, location, area });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      await addFarm(farmerId, name.trim(), location.trim(), Number(area.trim()));
      setName("");
      setLocation("");
      setArea("");
      setErrors({});
      load();
    } catch (error) {
      Alert.alert("Error", error.message || "Could not add farm");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={ui.screen} keyboardShouldPersistTaps="handled">
      <Field
        icon="leaf-outline"
        label="Farm name"
        placeholder="Farm name"
        value={name}
        onChangeText={(value) => { setName(value); clearError("name"); }}
        error={errors.name}
      />
      <Field
        icon="location-outline"
        label="Location"
        placeholder="Location"
        value={location}
        onChangeText={(value) => { setLocation(value); clearError("location"); }}
        error={errors.location}
      />
      <Field
        icon="resize-outline"
        label="Area (hectares)"
        placeholder="e.g. 2.5"
        value={area}
        onChangeText={(value) => { setArea(value); clearError("area"); }}
        keyboardType="decimal-pad"
        error={errors.area}
      />
      <AppButton title={saving ? "Adding..." : "Add Farm"} onPress={save} disabled={saving} />
      {farms.map((farm) => (
        <View key={farm.farm_id} style={[ui.card, { marginTop: 12 }]}>
          <Text style={ui.label}>{farm.farm_name}</Text>
          <Text>{farm.location}, {farm.area} ha</Text>
          <Button title="Seasons" color={green} onPress={() => navigation.navigate("Seasons", { farmId: farm.farm_id })} />
          <Button
            title="Delete farm"
            color="#b91c1c"
            onPress={() =>
              Alert.alert("Delete farm?", "Its seasons will also be deleted.", [
                { text: "Cancel" },
                { text: "Delete", onPress: async () => { await deleteFarm(farm.farm_id); load(); } },
              ])
            }
          />
        </View>
      ))}
    </ScrollView>
  );
}
