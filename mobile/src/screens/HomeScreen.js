import { useEffect, useState } from "react";
import { ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../services/api";
import AppButton from "../components/AppButton";
import { ui } from "../theme";

export default function HomeScreen({ navigation }) {
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("/auth/profile").then(({ data }) => setName(data.farmer.name)).catch(() => {});
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <ScrollView contentContainerStyle={ui.screen}>
        <Text style={ui.title}>Namaste, {name}</Text>
        <AppButton title="My Farms" onPress={() => navigation.navigate("Farms")} />
        <View style={ui.banner}>
          <Text style={ui.bannerText}>Detect Crop Disease</Text>
          <AppButton title="Scan a leaf" onPress={() => navigation.navigate("Scan")} />
        </View>
        <Text style={ui.label}>Recent detections</Text>
        <View style={ui.card}><Text>No detections yet</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}