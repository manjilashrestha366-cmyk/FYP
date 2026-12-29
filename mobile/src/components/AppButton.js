import { Pressable, Text } from "react-native";
import { ui } from "../theme";

export default function AppButton({ title, onPress }) {
  return (
    <Pressable style={ui.button} onPress={onPress}>
      <Text style={ui.buttonText}>{title}</Text>
    </Pressable>
  );
}