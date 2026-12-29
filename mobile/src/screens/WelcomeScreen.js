import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { green } from "../theme";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: green, alignItems: "center", justifyContent: "center", padding: 24 }}>
      <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 20 }}>
        <Ionicons name="leaf" size={44} color={green} />
      </View>
      <Text style={{ color: "#fff", fontSize: 30, fontWeight: "bold", marginTop: 16 }}>Smart Krishi</Text>
      <Text style={{ color: "#dcfce7", marginTop: 6, textAlign: "center" }}>Paddy and wheat disease detection in Nepal</Text>
      <Pressable onPress={() => navigation.navigate("Onboarding")} style={{ marginTop: 60, backgroundColor: "#fff", paddingVertical: 12, paddingHorizontal: 36, borderRadius: 24 }}>
        <Text style={{ color: green, fontWeight: "bold" }}>Continue</Text>
      </Pressable>
    </View>
  );
}