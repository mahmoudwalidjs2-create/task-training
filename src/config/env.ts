import { configDotenv } from "dotenv";

configDotenv();

export const ENV = {
  ["PORT"]: process.env["PORT"]!,
  ["DB_USERNAME"]: process.env["DB_USERNAME"]!,
  ["DB_PASSWORD"]: process.env["DB_PASSWORD"]!,
  ["DB_HOST"]: process.env["DB_HOST"]!,
};
