import { View, Text, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ui } from "../theme";

export default function Field({ label, icon, error, ...props }) {
  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={ui.label}>{label}</Text> : null}
      <View
        style={[
          ui.input,
          { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 0 },
          error && { borderColor: "#dc2626" },
        ]}
      >
        {icon ? <Ionicons name={icon} size={18} color={error ? "#dc2626" : "#6b7280"} /> : null}
        <TextInput style={{ flex: 1, padding: 0, color: "#111827" }} placeholderTextColor="#9ca3af" {...props} />
      </View>
      {error ? <Text style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{error}</Text> : null}
    </View>
  );
}