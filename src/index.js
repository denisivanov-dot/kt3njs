const express = require('express');
const { port } = require('./config');
const users = require('./routes/users');
const posts = require('./routes/posts');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use('/api/users', users);
app.use('/api/posts', posts);
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});
app.use(errorHandler);

app.listen(port, error => {
  if (error) {
    console.error('Ошибка запуска:', error.message);
    process.exitCode = 1;
    return;
  }
  console.log('Сервер запущен на http://localhost:' + port);
});
