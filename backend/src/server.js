import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

const PORT = process.env.PORT || 8000
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me'

function authenticateToken(req, res, next) {
	const authHeader = req.headers['authorization']
	const token = authHeader && authHeader.split(' ')[1]
	if (!token) return res.status(401).json({ message: 'Missing token' })
	jwt.verify(token, JWT_SECRET, (err, user) => {
		if (err) return res.status(403).json({ message: 'Invalid token' })
		req.user = user
		next()
	})
}

app.get('/health', (req, res) => {
	res.json({ status: 'ok', service: 'backend' })
})

app.post('/auth/login', (req, res) => {
	const { email } = req.body || {}
	if (!email) return res.status(400).json({ message: 'email required' })
	const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1h' })
	res.json({ token })
})

app.get('/usage', authenticateToken, (req, res) => {
	res.json({
		user: req.user.email,
		data: [
			{ date: '2025-09-01', liters: 120 },
			{ date: '2025-09-02', liters: 115 },
			{ date: '2025-09-03', liters: 130 }
		]
	})
})

app.listen(PORT, () => {
	console.log(`Backend listening on http://localhost:${PORT}`)
})
