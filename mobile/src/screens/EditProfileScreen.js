import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import api from "../services/api";
import { ui, green } from "../theme";

export default function EditProfileScreen({ route, navigation }) {
  const [name, setName] = useState(route.params.farmer.name);
  const [phone, setPhone] = useState(route.params.farmer.phone);

  const save = async () => {
    try {
      await api.put("/auth/profile", { name, phone });
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Could not save");
    }
  };

  return (
    <View style={{ padding: 24 }}>
      <Text style={ui.label}>Name</Text>
      <TextInput style={ui.input} value={name} onChangeText={setName} />
      <Text style={ui.label}>Phone</Text>
      <TextInput style={ui.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Button title="Save" color={green} onPress={save} />
    </View>
  );
}