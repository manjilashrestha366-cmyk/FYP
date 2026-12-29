// import * as SQLite from "expo-sqlite";

// const db = SQLite.openDatabaseSync("smartkrishi.db");
// console.log(db.databasePath);


// db.execSync(`
//   CREATE TABLE IF NOT EXISTS crops (
//     crop_id INTEGER PRIMARY KEY, crop_name TEXT NOT NULL
//   );
//   INSERT OR IGNORE INTO crops VALUES (1, 'Paddy'), (2, 'Wheat');
//   CREATE TABLE IF NOT EXISTS seasons (
//     season_id INTEGER PRIMARY KEY AUTOINCREMENT,
//     farm_id INTEGER NOT NULL,
//     crop_id INTEGER NOT NULL,
//     season_name TEXT NOT NULL,
//     planting_date TEXT NOT NULL,
//     harvesting_date TEXT,
//     status TEXT DEFAULT 'Growing',
//     sync_status TEXT DEFAULT 'pending'
//   );
// `);

// export const getSeasons = (farmId) =>
//   db.getAllAsync("SELECT * FROM seasons JOIN crops USING (crop_id) WHERE farm_id = ?", farmId);

// export const addSeason = (farmId, cropId, name, date) =>
//   db.runAsync(
//     "INSERT INTO seasons (farm_id, crop_id, season_name, planting_date) VALUES (?, ?, ?, ?)",
//     farmId, cropId, name, date
//   );

// export const harvestSeason = (seasonId) =>
//   db.runAsync(
//     "UPDATE seasons SET status = 'Harvested', harvesting_date = date('now', 'localtime') WHERE season_id = ?",
//     seasonId
//   );

// // db.execSync(`CREATE TABLE IF NOT EXISTS farms (
// //   farm_id INTEGER PRIMARY KEY AUTOINCREMENT,
// //   farmer_id TEXT NOT NULL,
// //   farm_name TEXT NOT NULL,
// //   location TEXT NOT NULL,
// //   area REAL NOT NULL
// // )`);

// // export const getFarms = (farmerId) =>
// //   db.getAllAsync("SELECT * FROM farms WHERE farmer_id = ?", farmerId);

// // export const addFarm = (farmerId, name, location, area) =>
// //   db.runAsync(
// //     "INSERT INTO farms (farmer_id, farm_name, location, area) VALUES (?, ?, ?, ?)",
// //     farmerId, name, location, area
// //   );


import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("smartkrishi.db");

db.execSync(`
  CREATE TABLE IF NOT EXISTS farms (
    farm_id INTEGER PRIMARY KEY AUTOINCREMENT,
    farmer_id TEXT NOT NULL,
    farm_name TEXT NOT NULL,
    location TEXT NOT NULL,
    area REAL NOT NULL
  );
  CREATE TABLE IF NOT EXISTS crops (
    crop_id INTEGER PRIMARY KEY,
    crop_name TEXT NOT NULL
  );
  INSERT OR IGNORE INTO crops VALUES (1, 'Paddy'), (2, 'Wheat');
  CREATE TABLE IF NOT EXISTS seasons (
    season_id INTEGER PRIMARY KEY AUTOINCREMENT,
    farm_id INTEGER NOT NULL,
    crop_id INTEGER NOT NULL,
    season_name TEXT NOT NULL,
    planting_date TEXT NOT NULL,
    harvesting_date TEXT,
    status TEXT DEFAULT 'Growing',
    sync_status TEXT DEFAULT 'pending'
  );
`);

export const getFarms = (farmerId) =>
  db.getAllAsync("SELECT * FROM farms WHERE farmer_id = ?", farmerId);

export const addFarm = (farmerId, name, location, area) =>
  db.runAsync(
    "INSERT INTO farms (farmer_id, farm_name, location, area) VALUES (?, ?, ?, ?)",
    farmerId, name, location, area
  );

export const getSeasons = (farmId) =>
  db.getAllAsync("SELECT * FROM seasons JOIN crops USING (crop_id) WHERE farm_id = ?", farmId);

export const addSeason = (farmId, cropId, name, date) =>
  db.runAsync(
    "INSERT INTO seasons (farm_id, crop_id, season_name, planting_date) VALUES (?, ?, ?, ?)",
    farmId, cropId, name, date
  );

export const harvestSeason = (seasonId, date) =>
  db.runAsync(
    "UPDATE seasons SET status = 'Harvested', harvesting_date = ? WHERE season_id = ?",
    date, seasonId
  );

  export const deleteSeason = (seasonId) =>
  db.runAsync("DELETE FROM seasons WHERE season_id = ?", seasonId);

  export const deleteFarm = async (farmId) => {
  await db.runAsync("DELETE FROM seasons WHERE farm_id = ?", farmId);
  await db.runAsync("DELETE FROM farms WHERE farm_id = ?", farmId);
};