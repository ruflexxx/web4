require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const { connect } = require('./src/infrastructure/database/mongodb/connection');

const authRoutes = require('./src/api/routes/authRoutes');
const blogRoutes = require('./src/api/routes/blogRoutes');
const errorMiddleware = require('./src/api/middleware/errorMiddleware');

const app = express();

// Database connection
connect().then(() => console.log('MongoDB connected')).catch(console.error);

// Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
app.use('/auth', authRoutes);
app.use('/blogs', blogRoutes);

// Serve frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});