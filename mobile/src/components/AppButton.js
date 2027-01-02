import { Pressable, Text } from "react-native";
import { ui } from "../theme";

export default function AppButton({ title, onPress, disabled = false }) {
  return (
    <Pressable style={[ui.button, disabled && { opacity: 0.6 }]} onPress={onPress} disabled={disabled}>
      <Text style={ui.buttonText}>{title}</Text>
    </Pressable>
  );
}