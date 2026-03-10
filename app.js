const express = require("express");
const cors = require("cors");
require("./config/db"); 

const UserRoute = require("./routes/user.routes");
const ActivityRoute = require('./routes/activity.routes');
const OhRoute = require('./routes/oh.routes');
const MachineRoute = require('./routes/machine.routes');
const TripRoute = require('./routes/trip.routes');
const LinkRoute = require('./routes/link.routes');
const CoreDocsRoute = require('./routes/coredocs.routes');

const app = express();

app.use(cors());
app.use(express.json()); 
app.use('/uploads', express.static('uploads'));

app.use("/api/users", UserRoute);
app.use("/api/activities", ActivityRoute);
app.use("/api/ohs", OhRoute);
app.use("/api/machine", MachineRoute);
app.use("/api/trips", TripRoute);
app.use("/api/links", LinkRoute);
app.use("/api/coredocs", CoreDocsRoute);

module.exports = app;