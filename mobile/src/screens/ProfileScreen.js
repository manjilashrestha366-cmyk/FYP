// import { useEffect, useState } from "react";
// import { ScrollView, View, Text } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import * as SecureStore from "expo-secure-store";
// import api from "../services/api";
// import AppButton from "../components/AppButton";
// import { ui, green } from "../theme";


// export default function ProfileScreen({ navigation }) {
//   const [farmer, setFarmer] = useState(null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     api.get("/auth/profile")
//       .then(({ data }) => setFarmer(data.farmer))
//       .catch(() => setError("Could not load profile"));
//   }, []);

//   const logout = async () => {
//     await SecureStore.deleteItemAsync("token");
//     navigation.getParent().reset({ index: 0, routes: [{ name: "Welcome" }] });
//   };

//   return (
//     <ScrollView contentContainerStyle={ui.screen}>
//       {farmer ? (
//         <View style={ui.card}>
//           <View style={{ alignItems: "center", marginBottom: 12 }}>
//             <Ionicons name="person-circle" size={90} color={green} />
//             <Text style={ui.title}>{farmer.name}</Text>
//           </View>
//           <Text style={ui.label}>Email: {farmer.email}</Text>
//           <Text style={ui.label}>Phone: {farmer.phone}</Text>
//         </View>
//       ) : (
//         <Text style={ui.label}>{error || "Loading..."}</Text>
//       )}
//       <AppButton title="Logout" onPress={logout} />
//     </ScrollView>
//   );
// }

import { useCallback, useState } from "react";
import { View, Text, Button } from "react-native";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";
import { useFocusEffect } from "@react-navigation/native";

export default function ProfileScreen({ navigation }) {
  const [farmer, setFarmer] = useState(null);

  useFocusEffect(useCallback(() => {
  api.get("/auth/profile")
    .then(({ data }) => setFarmer(data.farmer))
    .catch(() => {});
}, []));

  const logout = async () => {
    await SecureStore.deleteItemAsync("token");
    navigation.getParent().reset({ index: 0, routes: [{ name: "Welcome" }] });
  };

  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text>Name: {farmer?.name}</Text>
      <Text>Email: {farmer?.email}</Text>
      <Text>Phone: {farmer?.phone}</Text>
      {farmer && <Button title="Edit Profile" color="#14532d" onPress={() => navigation.navigate("EditProfile", { farmer })} />}
      <Button title="Logout" color="#b91c1c" onPress={logout} />
    </View>
  );
}