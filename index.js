const express = require("express");
const dotenv = require("dotenv");
const whoisRoutes = require("./routes/whois");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use("/whois", whoisRoutes);

app.get("/", (req, res) => {
  res.send("WHOIS Domain Age Checker API is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
