import { ScrollView, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { ui, green } from "../theme";

const steps = [
  ["camera-outline", "1. Take or choose a photo"],
  ["scan-outline", "2. Instant leaf check"],
  ["medkit-outline", "3. Clear care steps"],
];

export default function OnboardingScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={[ui.screen, { justifyContent: "center" }]}>
      <Text style={ui.title}>Detect paddy and wheat leaf diseases offline</Text>
      {steps.map(([icon, text]) => (
        <View key={text} style={[ui.card, { flexDirection: "row", gap: 12 }]}>
          <Ionicons name={icon} size={22} color={green} />
          <Text style={ui.label}>{text}</Text>
        </View>
      ))}
      <AppButton title="Get Started" onPress={() => navigation.navigate("Login")} />
    </ScrollView>
  );
}