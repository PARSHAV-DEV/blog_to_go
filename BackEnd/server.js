require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const adminRoutes = require('./routes/admin');

const app = express();  // ✅ MUST BE BEFORE ROUTES

app.use(cors());
app.use(express.json({ limit: "10mb" })); // ✅ REQUIRED FOR LOGIN BODY

connectDB(process.env.MONGODB_URI);

// ROUTES MUST COME AFTER express.json()
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => res.send('MERN Blog API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
