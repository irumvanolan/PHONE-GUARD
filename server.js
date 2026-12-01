
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    name: "PHONE GUARD",
    status: "online",
    version: "1.0.0",
    message: "Protect Your Phone. Protect Your Life."
  });
});

app.listen(PORT, () => {
  console.log(`PHONE GUARD running on port ${PORT}`);
});
