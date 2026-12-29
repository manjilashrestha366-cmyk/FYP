import { View, Text, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ui } from "../theme";

export default function Field({ label, icon, ...props }) {
  return (
    <View>
      <Text style={ui.label}>{label}</Text>
      <View style={[ui.input, { flexDirection: "row", alignItems: "center", gap: 8 }]}>
        <Ionicons name={icon} size={18} color="#6b7280" />
        <TextInput style={{ flex: 1, padding: 0, color: "#111827" }} placeholderTextColor="#9ca3af" {...props} />
      </View>
    </View>
  );
}