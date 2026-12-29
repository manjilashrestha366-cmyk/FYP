import { ScrollView, View, Text, Pressable } from "react-native";
import * as SecureStore from "expo-secure-store";
import AppButton from "../components/AppButton";
import { ui } from "../theme";

export default function DashboardScreen({ navigation }) {
  const logout = async () => {
    await SecureStore.deleteItemAsync("token");
    navigation.reset({ index: 0, routes: [{ name: "Welcome" }] });
  };

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <View style={ui.banner}>
        <Text style={ui.bannerText}>Check your paddy and wheat leaves</Text>
      </View>
      <Pressable style={ui.card} onPress={() => navigation.navigate("Profile")}>
        <Text style={ui.label}>My Profile</Text>
      </Pressable>
      <View style={ui.card}>
        <Text style={ui.label}>Scan a leaf (coming in Sprint 4)</Text>
      </View>
      <AppButton title="Logout" onPress={logout} />
    </ScrollView>
  );
}