import cors from "cors";
import { sql } from "drizzle-orm";
import express, { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { db } from "./db/index.js";
import { openApiDocument } from "./docs/openapi.js";
import { env } from "./env.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { cartRouter } from "./routes/cart.js";
import { downloadsRouter, libraryRouter } from "./routes/library.js";
import { ordersRouter } from "./routes/orders.js";
import { productsRouter } from "./routes/products.js";

export const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin: env.corsOrigins,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept"],
  }),
);
app.use(express.json({ limit: "100kb" }));

app.get("/health", async (_req, res) => {
  await db.execute(sql`select 1`);
  res.json({ status: "ok" });
});

const api = Router();
api.use("/auth", authRouter);
api.use("/products", productsRouter);
api.use("/cart", cartRouter);
api.use("/orders", ordersRouter);
api.use("/library", libraryRouter);
api.use("/downloads", downloadsRouter);
api.use("/admin", adminRouter);

app.use("/api/v1", api);

// Interactive API documentation (Swagger UI) and the raw OpenAPI document.
app.get("/api/docs.json", (_req, res) => {
  res.json(openApiDocument);
});
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument, {
    customSiteTitle: "توثيق واجهة رَقْمي",
    customCss:
      "html,body,.swagger-ui{direction:rtl;text-align:right}" +
      ".swagger-ui .scheme-container,.swagger-ui .topbar{direction:ltr}" +
      ".swagger-ui .parameters-col_description,.swagger-ui .parameter__name,.swagger-ui .response-col_description{text-align:right}",
    customJs:
      "document.documentElement.lang='ar';document.documentElement.dir='rtl';",
    swaggerOptions: {
      deepLinking: true,
      docExpansion: "list",
      defaultModelsExpandDepth: 1,
    },
  }),
);

app.use(notFound);
app.use(errorHandler);
