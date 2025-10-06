const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
  { id: 1, username: "Alice" },
  { id: 2, username: "Bob" },
];

app.get('/api/v1/users', (req, res) => {
  res.status(200).json({
    message: "Lấy danh sách người dùng thành công (200 OK)",
    data: users,
  });
});

app.get('/api/v1/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "Không tìm thấy người dùng (404 Not Found)" });
  }
  res.status(200).json({ message: "Lấy người dùng thành công", data: user });
});

app.post('/api/v1/users', (req, res) => {
  const newUser = { id: users.length + 1, username: req.body.username };
  users.push(newUser);
  res.status(201).json({ message: "Tạo người dùng thành công (201 Created)", data: newUser });
});

app.put('/api/v1/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng để cập nhật" });
  user.username = req.body.username;
  res.status(200).json({ message: "Cập nhật người dùng thành công", data: user });
});

app.delete('/api/v1/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.status(200).json({ message: "Xóa người dùng thành công" });
});

app.listen(port, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${port}`);
});
