import dotenv from "dotenv";
dotenv.config();


import express from "express";
import cors from "cors";
import authRoute from "./router/auth-router.js";
import contactRoute from "./router/contact-router.js";
import adminRoute from "./router/admin-router.js";
import connectDb from "./utils/db.js";
import errorMiddleware from "./middlewares/error-middleware.js";
import financialRoutes from "./router/financialRoutes.js";
import reportRoutes from "./router/reportRoutes.js";
import donateRoutes from "./router/donateMessage.routes.js";

const app = express();

// CORS configuration
const corsOptions = {
  origin: [process.env.FRONTEND_URL, "http://localhost:5173"],
  methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true,
};


app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ PRAYAS 75 Backend is Live and Running Successfully!");
});

// Mount the routers
app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);
app.use("/api/admin", adminRoute);
app.use("/api/financial", financialRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/donations", donateRoutes);
app.use(errorMiddleware);

const PORT = 5000;

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running at port: ${PORT}`);
    });
});