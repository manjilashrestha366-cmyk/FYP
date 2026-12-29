import { StyleSheet } from "react-native";

export const green = "#14532d";

export const ui = StyleSheet.create({
  screen: { flexGrow: 1, padding: 20, backgroundColor: "#f8faf8" },
  banner: { backgroundColor: green, borderRadius: 14, padding: 24, marginBottom: 20 },
  bannerText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  title: { fontSize: 26, fontWeight: "bold", color: "#111827", marginBottom: 16 },
  label: { fontWeight: "600", color: "#111827", marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12, marginBottom: 14, backgroundColor: "#fff", color: "#111827" },
  button: { backgroundColor: green, borderRadius: 8, padding: 15, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: "#e5e7eb" },
});