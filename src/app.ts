import express, { Application } from "express";
import morgan from "morgan";
import logger from "./utils/logger";
import v1Routes from "./routes/index";
import listEndpoints from "express-list-endpoints";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Konfigurasi Morgan agar menggunakan Winston untuk stream log-nya
const morganMiddleware = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  }
);

app.use(morganMiddleware);
app.use("/api/v1", v1Routes);

console.log("--- DAFTAR ROUTE TERDAFTAR ---");
console.log(listEndpoints(app));
console.log("------------------------------");

export default app;
