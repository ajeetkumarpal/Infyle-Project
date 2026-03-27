import express from "express";
import { PORT } from "./src/config/serverConfig.js";
import userRouter from "./src/routes/userRoutes.js";
import cors from "cors";
import connectDB from "./src/config/connectDB.js";
const app=express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}));
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"]
}));

app.use("/user",userRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

app.listen(PORT,async()=>{
await connectDB();
    console.log("server is connected")
})