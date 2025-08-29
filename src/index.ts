import express from "express";
import { ENV } from "./config/env";
import helmet from "helmet";
import cors from "cors";
import { allowedHeaders, corsOrigins } from "./utils/cors";
import expressRateLimit from "express-rate-limit";
import connectDB from "./config/db";
import taskRouter from "./routes/route";

const app = express();
app.set("trust proxy", 1);

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.use(
  cors({
    origin: [`http://localhost:${ENV.PORT}`, ...corsOrigins],
    methods: ["GET", "POST", "DELETE", "PATCH"],
    allowedHeaders: [...allowedHeaders],
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  })
);

app.use(
  expressRateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 300, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/", (_req, res) => {
  res.json({
    message: "Hello World!",
  });
});

app.use("/api", taskRouter);

app.listen(ENV.PORT, () => {
  console.log(`✅ Example app listening on port ${ENV.PORT}`);
});

export { app };
