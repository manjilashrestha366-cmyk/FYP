// // // import { useEffect, useState } from "react";
// // // import { ScrollView, View, Text, TextInput, Button, Alert } from "react-native";
// // // import { getSeasons, addSeason, harvestSeason } from "../database/db";
// // // import { ui, green } from "../theme";

// // // export default function SeasonsScreen({ route }) {
// // //   const { farmId } = route.params;
// // //   const [seasons, setSeasons] = useState([]);
// // //   const [cropId, setCropId] = useState(1);
// // //   const [harvestDate, setHarvestDate] = useState("");
// // //   const [name, setName] = useState("");
// // //   const [date, setDate] = useState("");

// // //   const load = async () => setSeasons(await getSeasons(farmId));
// // //   useEffect(() => { load(); }, []);

// // //   const save = async () => {
// // //     if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
// // //       return Alert.alert("Enter a season name and date as YYYY-MM-DD");
// // //     }
// // //     await addSeason(farmId, cropId, name, date);
// // //     setName(""); setDate("");
// // //     load();
// // //   };

// // //   return (
// // //     <ScrollView contentContainerStyle={ui.screen}>
// // //       <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
// // //         <Button title="Paddy" color={cropId === 1 ? green : "#9ca3af"} onPress={() => setCropId(1)} />
// // //         <Button title="Wheat" color={cropId === 2 ? green : "#9ca3af"} onPress={() => setCropId(2)} />
// // //       </View>
// // //       <TextInput style={ui.input} placeholder="Season name" value={name} onChangeText={setName} />
// // //       <TextInput style={ui.input} placeholder="Planting date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
// // //       <Button title="Add Season" color={green} onPress={save} />

// // //       {seasons.map((s) => (
// // //         <View key={s.season_id} style={[ui.card, { marginTop: 12 }]}>
// // //           <Text style={ui.label}>{s.crop_name}: {s.season_name}</Text>
// // //           <Text>Planted: {s.planting_date}</Text>
// // //           <Text>{s.status} {s.harvesting_date}</Text>
// // //           {s.status === "Growing" && (
// // //             <Button title="Mark harvested" color={green} onPress={async () => { await harvestSeason(s.season_id); load(); }} />
// // //           )}
// // //         </View>
// // //       ))}
// // //     </ScrollView>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import { ScrollView, View, Text, TextInput, Button, Alert } from "react-native";
// // import { getSeasons, addSeason, harvestSeason } from "../database/db";
// // import { ui, green } from "../theme";

// // const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);

// // export default function SeasonsScreen({ route }) {
// //   const { farmId } = route.params;
// //   const [seasons, setSeasons] = useState([]);
// //   const [cropId, setCropId] = useState(1);
// //   const [name, setName] = useState("");
// //   const [date, setDate] = useState("");
// //   const [harvestDates, setHarvestDates] = useState({});

// //   const load = async () => setSeasons(await getSeasons(farmId));
// //   useEffect(() => { load(); }, []);

// //   const save = async () => {
// //     if (!name || !isDate(date)) {
// //       return Alert.alert("Enter a season name and date as YYYY-MM-DD");
// //     }
// //     await addSeason(farmId, cropId, name, date);
// //     setName(""); setDate("");
// //     load();
// //   };

// //   const harvest = async (season) => {
// //     const value = harvestDates[season.season_id] || "";
// //     if (!isDate(value) || value <= season.planting_date) {
// //       return Alert.alert("Enter a harvest date after the planting date");
// //     }
// //     await harvestSeason(season.season_id, value);
// //     load();
// //   };

// //   return (
// //     <ScrollView contentContainerStyle={ui.screen}>
// //       <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
// //         <Button title="Paddy" color={cropId === 1 ? green : "#9ca3af"} onPress={() => setCropId(1)} />
// //         <Button title="Wheat" color={cropId === 2 ? green : "#9ca3af"} onPress={() => setCropId(2)} />
// //       </View>
// //       <TextInput style={ui.input} placeholder="Season name" value={name} onChangeText={setName} />
// //       <TextInput style={ui.input} placeholder="Planting date (YYYY-MM-DD)" value={date} onChangeText={setDate} />
// //       <Button title="Add Season" color={green} onPress={save} />

// //       {seasons.map((s) => (
// //         <View key={s.season_id} style={[ui.card, { marginTop: 12 }]}>
// //           <Text style={ui.label}>{s.crop_name}: {s.season_name}</Text>
// //           <Text>Planted: {s.planting_date}</Text>
// //           <Text>{s.status} {s.harvesting_date}</Text>
// //           {s.status === "Growing" && (
// //             <View style={{ marginTop: 8 }}>
// //               <TextInput
// //                 style={ui.input}
// //                 placeholder="Harvest date (YYYY-MM-DD)"
// //                 value={harvestDates[s.season_id] || ""}
// //                 onChangeText={(text) => setHarvestDates({ ...harvestDates, [s.season_id]: text })}
// //               />
// //               <Button title="Mark harvested" color={green} onPress={() => harvest(s)} />
// //             </View>
// //           )}
// //         </View>
// //       ))}
// //     </ScrollView>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { ScrollView, View, Text, Button, Alert } from "react-native";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import { getSeasons, addSeason, harvestSeason, deleteSeason } from "../database/db";
// import { ui, green } from "../theme";

// const format = (d) =>
//   `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// // approximate days; verify with NARC
// const DURATION = { Paddy: 120, Wheat: 135 };

// const expectedHarvest = (season) => {
//   const d = new Date(`${season.planting_date}T00:00:00`);
//   d.setDate(d.getDate() + DURATION[season.crop_name]);
//   return format(d);
// };

// export default function SeasonsScreen({ route }) {
//   const { farmId } = route.params;
//   const [seasons, setSeasons] = useState([]);
//   const [cropId, setCropId] = useState(1);
//   const [picker, setPicker] = useState(null);

//   const load = async () => setSeasons(await getSeasons(farmId));
//   useEffect(() => { load(); }, []);

//   const pickPlanting = () => setPicker({ type: "plant" });

//   const pickHarvest = (season) => {
//     const min = new Date(`${season.planting_date}T00:00:00`);
//     min.setDate(min.getDate() + 1);
//     if (min > new Date()) return Alert.alert("Too early to harvest");
//     setPicker({ type: "harvest", season, min });
//   };

//     const onPick = async (event, selected) => {
//     const current = picker;
//     setPicker(null);
//     const date = format(selected);

//     if (current.type === "harvest") {
//       await harvestSeason(current.season.season_id, date);
//       return load();
//     }

//     const month = selected.getMonth() + 1;
//     const crop = cropId === 1 ? "Paddy" : "Wheat";
//     let season = null;
//     if (cropId === 1 && month >= 6 && month <= 8) season = "Monsoon";
//     if (cropId === 1 && month >= 2 && month <= 4) season = "Spring";
//     if (cropId === 2 && month >= 10) season = "Winter";

//     const saveSeason = async () => {
//       const name = `${season || "Off-season"} ${crop} ${selected.getFullYear()}`;
//       await addSeason(farmId, cropId, name, date);
//       load();
//     };

//     if (season) return saveSeason();

//     Alert.alert("Unusual planting month", `${crop} is not usually planted then. Save anyway?`, [
//       { text: "Cancel" },
//       { text: "Save", onPress: saveSeason },
//     ]);
//   };

//   const remove = (id) =>
//     Alert.alert("Delete season?", "This cannot be undone.", [
//       { text: "Cancel" },
//       { text: "Delete", onPress: async () => { await deleteSeason(id); load(); } },
//     ]);

//   return (
//     <ScrollView contentContainerStyle={ui.screen}>
//       <Text style={ui.label}>1. Choose crop</Text>
//       <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
//         <Button title="Paddy" color={cropId === 1 ? green : "#9ca3af"} onPress={() => setCropId(1)} />
//         <Button title="Wheat" color={cropId === 2 ? green : "#9ca3af"} onPress={() => setCropId(2)} />
//       </View>
//       <Text style={ui.label}>2. Choose planting date</Text>
//       <Button title="Add Season" color={green} onPress={pickPlanting} />

//       {seasons.map((s) => (
//         <View key={s.season_id} style={[ui.card, { marginTop: 12, gap: 8 }]}>
//           <Text style={ui.label}>{s.season_name}</Text>
//           <Text>Planted: {s.planting_date}</Text>
//           {s.status === "Growing" && <Text>Expected harvest: about {expectedHarvest(s)}</Text>}
//           <Text>{s.status} {s.harvesting_date}</Text>
//           {s.status === "Growing" && (
//             <Button title="Mark harvested" color={green} onPress={() => pickHarvest(s)} />
//           )}
//           <Button title="Delete" color="#b91c1c" onPress={() => remove(s.season_id)} />
//         </View>
//       ))}

//       {picker && (
//         <DateTimePicker
//           value={new Date()}
//           mode="date"
//           minimumDate={picker.min}
//           maximumDate={new Date()}
//           onValueChange={onPick}
//           onDismiss={() => setPicker(null)}
//         />
//       )}
//     </ScrollView>
//   );
// }

import { useEffect, useState } from "react";
import { ScrollView, View, Text, Button, Alert } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { getSeasons, addSeason, harvestSeason, deleteSeason } from "../database/db";
import { ui, green } from "../theme";

const format = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// approximate days; verify with NARC
const DURATION = { Paddy: 120, Wheat: 135 };

const addDays = (date, days) => {
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d;
};

const seasonName = (crop, month) => {
  if (crop === "Paddy" && month >= 6 && month <= 8) return "Monsoon";
  if (crop === "Paddy" && month >= 2 && month <= 4) return "Spring";
  if (crop === "Wheat" && month >= 10) return "Winter";
  return null;
};

export default function SeasonsScreen({ route }) {
  const { farmId } = route.params;
  const [seasons, setSeasons] = useState([]);
  const [cropId, setCropId] = useState(1);
  const [picker, setPicker] = useState(null);

  const load = async () => setSeasons(await getSeasons(farmId));
  useEffect(() => { load(); }, []);

  const pickHarvest = (season) => {
    const min = addDays(season.planting_date, 1);
    if (min > new Date()) return Alert.alert("Too early to harvest");
    setPicker({ season, min });
  };

  const onPick = async (event, selected) => {
    if (!picker || !selected || event?.type === "dismissed") {
      setPicker(null);
      return;
    }
    const { season } = picker;
    setPicker(null);
    const date = format(selected);

    if (season) {
      if (date <= season.planting_date) {
        return Alert.alert("Invalid date", "Harvest date must be after the planting date");
      }
      await harvestSeason(season.season_id, date);
      return load();
    }

    const crop = cropId === 1 ? "Paddy" : "Wheat";
    const type = seasonName(crop, selected.getMonth() + 1);
    const save = async () => {
      await addSeason(farmId, cropId, `${type || "Off-season"} ${crop} ${selected.getFullYear()}`, date);
      load();
    };

    if (type) return save();
    Alert.alert("Unusual planting month", `${crop} is not usually planted then. Save anyway?`, [
      { text: "Cancel" },
      { text: "Save", onPress: save },
    ]);
  };

  const remove = (id) =>
    Alert.alert("Delete season?", "This cannot be undone.", [
      { text: "Cancel" },
      { text: "Delete", onPress: async () => { await deleteSeason(id); load(); } },
    ]);

  return (
    <ScrollView contentContainerStyle={ui.screen}>
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
        <Button title="Paddy" color={cropId === 1 ? green : "#9ca3af"} onPress={() => setCropId(1)} />
        <Button title="Wheat" color={cropId === 2 ? green : "#9ca3af"} onPress={() => setCropId(2)} />
      </View>
      <Button title="Add Season (choose planting date)" color={green} onPress={() => setPicker({})} />

      {seasons.map((s) => (
        <View key={s.season_id} style={[ui.card, { marginTop: 12, gap: 8 }]}>
          <Text style={ui.label}>{s.season_name}</Text>
          <Text>Planted: {s.planting_date}</Text>
          <Text>{s.status} {s.harvesting_date}</Text>
          {s.status === "Growing" && (
            <>
              <Text>Expected harvest: about {format(addDays(s.planting_date, DURATION[s.crop_name]))}</Text>
              <Button title="Mark harvested" color={green} onPress={() => pickHarvest(s)} />
            </>
          )}
          <Button title="Delete" color="#b91c1c" onPress={() => remove(s.season_id)} />
        </View>
      ))}

      {picker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          minimumDate={picker.min}
          maximumDate={new Date()}
          onValueChange={onPick}
          onDismiss={() => setPicker(null)}
        />
      )}
    </ScrollView>
  );
}