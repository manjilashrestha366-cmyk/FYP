import { useEffect, useState } from "react";
import { ScrollView, View, Text, TextInput, Button, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import { ui, green } from "../theme";
import { getFarms, addFarm, deleteFarm } from "../database/db";

export default function FarmsScreen({ navigation }) {  const [farms, setFarms] = useState([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");

  const load = async () => {
    const farmerId = await SecureStore.getItemAsync("farmerId");
    if (farmerId) setFarms(await getFarms(farmerId));
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    const farmerId = await SecureStore.getItemAsync("farmerId");
    if (!farmerId) return Alert.alert("Please log out and log in again");
    if (!name || !location || !(Number(area) > 0)) return Alert.alert("Fill all fields correctly");
    await addFarm(farmerId, name, location, Number(area));
    setName(""); setLocation(""); setArea("");
    load();
  };

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <TextInput style={ui.input} placeholder="Farm name" value={name} onChangeText={setName} />
      <TextInput style={ui.input} placeholder="Location" value={location} onChangeText={setLocation} />
      <TextInput style={ui.input} placeholder="Area (hectares)" value={area} onChangeText={setArea} keyboardType="decimal-pad" />
      <Button title="Add Farm" color={green} onPress={save} />
      {farms.map((farm) => (
        <View key={farm.farm_id} style={[ui.card, { marginTop: 12 }]}>
          <Text style={ui.label}>{farm.farm_name}</Text>
          <Text>{farm.location}, {farm.area} ha</Text>
          <Button title="Seasons" color={green} onPress={() => navigation.navigate("Seasons", { farmId: farm.farm_id })} />
        <Button title="Delete farm" color="#b91c1c" onPress={() =>
  Alert.alert("Delete farm?", "Its seasons will also be deleted.", [
    { text: "Cancel" },
    { text: "Delete", onPress: async () => { await deleteFarm(farm.farm_id); load(); } },
  ])
} />
        </View>
      ))}
    </ScrollView>
  );
}