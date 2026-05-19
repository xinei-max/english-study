const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Database = require('better-sqlite3')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3001
const JWT_SECRET = process.env.JWT_SECRET || 'english-study-secret-key-change-in-production'

app.use(cors())
app.use(express.json())

// 初始化数据库
const db = new Database(path.join(__dirname, 'data.db'))
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS sync_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    data_type TEXT NOT NULL,
    data_content TEXT NOT NULL,
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`)

// 认证中间件
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: '未登录' })
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    next()
  } catch {
    return res.status(401).json({ error: '登录已过期' })
  }
}

// 注册
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body
  if (!username || !email || !password) {
    return res.status(400).json({ error: '请填写完整信息' })
  }
  if (password.length < 6) {
    return res.status(400).json({ error: '密码至少6位' })
  }
  const existing = db.prepare('SELECT id FROM users WHERE username = ? OR email = ?').get(username, email)
  if (existing) {
    return res.status(409).json({ error: '用户名或邮箱已存在' })
  }
  const hashed = bcrypt.hashSync(password, 10)
  const result = db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)').run(username, email, hashed)
  const token = jwt.sign({ userId: result.lastInsertRowid }, JWT_SECRET, { expiresIn: '30d' })
  res.json({ token, user: { id: result.lastInsertRowid, username, email } })
})

// 登录
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body
  const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, username)
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: '用户名或密码错误' })
  }
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' })
  res.json({ token, user: { id: user.id, username: user.username, email: user.email } })
})

// 获取用户信息
app.get('/api/user/profile', authMiddleware, (req, res) => {
  const user = db.prepare('SELECT id, username, email, created_at FROM users WHERE id = ?').get(req.userId)
  res.json(user)
})

// 同步上传
app.post('/api/sync/upload', authMiddleware, (req, res) => {
  const { dataType, dataContent } = req.body
  if (!dataType || !dataContent) {
    return res.status(400).json({ error: '缺少数据' })
  }
  const existing = db.prepare('SELECT id FROM sync_data WHERE user_id = ? AND data_type = ?').get(req.userId, dataType)
  if (existing) {
    db.prepare('UPDATE sync_data SET data_content = ?, updated_at = datetime("now") WHERE id = ?').run(JSON.stringify(dataContent), existing.id)
  } else {
    db.prepare('INSERT INTO sync_data (user_id, data_type, data_content) VALUES (?, ?, ?)').run(req.userId, dataType, JSON.stringify(dataContent))
  }
  res.json({ success: true })
})

// 同步下载
app.get('/api/sync/download', authMiddleware, (req, res) => {
  const { dataType } = req.query
  let rows
  if (dataType) {
    rows = db.prepare('SELECT data_type, data_content, updated_at FROM sync_data WHERE user_id = ? AND data_type = ?').all(req.userId, dataType)
  } else {
    rows = db.prepare('SELECT data_type, data_content, updated_at FROM sync_data WHERE user_id = ?').all(req.userId)
  }
  const result = {}
  rows.forEach((r) => {
    result[r.data_type] = JSON.parse(r.data_content)
  })
  res.json(result)
})

// 生产环境：托管前端静态文件
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
