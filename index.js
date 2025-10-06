const express = require("express");
const app = express();
const PORT = 3000;

// Route gốc
app.get("/", (req, res) => {
  res.json({ message: "Xin chào! Server đang hoạt động 🚀" });
});

// Route kiểm tra trạng thái
app.get("/api/v1/status", (req, res) => {
  res.json({
    status: "Server is running OK",
    time: new Date().toLocaleString(),
  });
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
