require("dotenv").config();const express=require("express");const cors=require("cors");const swaggerUi=require("swagger-ui-express");require("./db");
const authRoutes=require("./routes/authRoutes");const taskRoutes=require("./routes/taskRoutes");const app=express();app.use(cors());app.use(express.json());
const swagger={openapi:"3.0.0",info:{title:"Secure REST API",version:"1.0.0"},paths:{}};
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swagger));app.use("/auth",authRoutes);app.use("/tasks",taskRoutes);
app.listen(process.env.PORT||5000);