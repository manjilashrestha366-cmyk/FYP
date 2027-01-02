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

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const addFarm = (farmerId, name, location, area) => {
  const cleanFarmerId = typeof farmerId === "string" ? farmerId.trim() : "";
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanLocation = typeof location === "string" ? location.trim() : "";
  const numericArea = Number(area);

  if (!cleanFarmerId) throw new Error("Farmer ID is required");
  if (cleanName.length < 2 || cleanName.length > 100) {
    throw new Error("Farm name must be between 2 and 100 characters");
  }
  if (cleanLocation.length < 2 || cleanLocation.length > 100) {
    throw new Error("Location must be between 2 and 100 characters");
  }
  if (!Number.isFinite(numericArea) || numericArea <= 0 || numericArea > 10000) {
    throw new Error("Area must be a valid number between 0 and 10,000");
  }

  return db.runAsync(
    "INSERT INTO farms (farmer_id, farm_name, location, area) VALUES (?, ?, ?, ?)",
    cleanFarmerId, cleanName, cleanLocation, numericArea
  );
};

export const getSeasons = (farmId) =>
  db.getAllAsync("SELECT * FROM seasons JOIN crops USING (crop_id) WHERE farm_id = ?", farmId);

export const addSeason = (farmId, cropId, name, date) => {
  const cleanName = typeof name === "string" ? name.trim() : "";
  if (!farmId || ![1, 2].includes(cropId)) throw new Error("Invalid farm or crop selection");
  if (!cleanName) throw new Error("Season name is required");
  if (typeof date !== "string" || !ISO_DATE_REGEX.test(date)) {
    throw new Error("Planting date must be in YYYY-MM-DD format");
  }
  return db.runAsync(
    "INSERT INTO seasons (farm_id, crop_id, season_name, planting_date) VALUES (?, ?, ?, ?)",
    farmId, cropId, cleanName, date
  );
};

export const harvestSeason = (seasonId, date) => {
  if (!seasonId) throw new Error("Invalid season ID");
  if (typeof date !== "string" || !ISO_DATE_REGEX.test(date)) {
    throw new Error("Harvest date must be in YYYY-MM-DD format");
  }
  return db.runAsync(
    "UPDATE seasons SET status = 'Harvested', harvesting_date = ? WHERE season_id = ?",
    date, seasonId
  );
};

  export const deleteSeason = (seasonId) =>
  db.runAsync("DELETE FROM seasons WHERE season_id = ?", seasonId);

  export const deleteFarm = async (farmId) => {
  await db.runAsync("DELETE FROM seasons WHERE farm_id = ?", farmId);
  await db.runAsync("DELETE FROM farms WHERE farm_id = ?", farmId);
};