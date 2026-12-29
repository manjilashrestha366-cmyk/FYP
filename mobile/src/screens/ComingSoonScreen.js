import { View, Text } from "react-native";
import { ui } from "../theme";

export default function ComingSoonScreen() {
  return (
    <View style={[ui.screen, { flex: 1, justifyContent: "center", alignItems: "center" }]}>
      <Text style={ui.title}>Coming soon</Text>
    </View>
  );
}