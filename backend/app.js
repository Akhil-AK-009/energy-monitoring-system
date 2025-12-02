const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const mysql = require("mysql");
const bodyParser = require('body-parser');

// ✅ Load environment variables
dotenv.config();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// ✅ Database connection
const { connection } = require("./config/dbSql");
const { AutoGenerateAlerts } = require("./Akhil/CRON/AlertGeneratorCron");

// ✅ Route Imports
const segregationRoute = require("./routes/segregationcron");
const viewSegregatedData = require("./routes/viewSegregatedData");
const reportRoute = require("./routes/report");
const machineRoutes = require("./routes/machines");
const alertsRoutes = require("./routes/alerts");
// Destructure router from auth module
const { router: authRoutes } = require("./routes/auth");


// ✅ CRON Jobs
const { Segregation } = require("./Akhil/CRON/SegregationCron");
const { SimulateInsert } = require("./Akhil/CRON/SimulateInsert");

// ✅ Start background jobs
Segregation();
SimulateInsert();
AutoGenerateAlerts();

// ✅ API Routes
app.use("/api", reportRoute);
app.use("/api", machineRoutes);
app.use("/api", alertsRoutes);
app.use("/api", viewSegregatedData);
app.use("/api/auth", authRoutes);
segregationRoute(app);



// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
