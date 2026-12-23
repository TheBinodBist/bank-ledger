const app = require("./src/app");
const { configDotenv } = require("dotenv");

configDotenv();
PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running in port https://localhost:${PORT}`);
});
