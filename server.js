const express = require('express');
const { db, track } = require('./database/setup');
const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());

// test
async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established.');
    } catch (error) {
        console.error('Unable to connect to database.', error);
    }
}

testConnection();

// start server
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});

// endpoints
// get all
app.get('/api/tracks', async(req, res) => {
    try {
        const tracks = await track.findAll();
        res.json(tracks);
    } catch (error) {
        console.error('Error fetching tracks.', error);
        res.status(500).json({error: 'Failed to fetch tracks.'});
    }
});

// specific track
app.get('/api/tracks/:id', async (req, res) => {
    try {
        const foundTrack = await track.findByPk(req.params.id);
        if (!foundTrack) {
            return res.status(404).json({ error: 'Track not found' });
        }
        res.json(foundTrack);
    } catch (error) {
        console.error('Error fetching track:', error);
        res.status(500).json({ error: 'Failed to get track' });
    }
});

// new track
app.post('/api/tracks', async (req, res) => {
    try {
    const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
    if (!songTitle || !artistName || !albumName || !genre) {
        return res.status(400).json({ error: "Missing required fields." });
    }
    const newTrack = await track.create({
        songTitle,
        artistName,
        albumName,
        genre,
        duration,
        releaseYear 
    });
    res.status(201).json(newTrack);
    } catch (error) {
        console.error('Error creating track:', error);
        res.status(500).json({ error: 'Failed to create track' });
    }
});

// update
app.put('/api/tracks/:id', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body; 
        const [updateRowsCount] = await track.update (
            { songTitle, artistName, albumName, genre, duration, releaseYear },
            {where: {trackId: req.params.id} });
        if (updateRowsCount === 0) {
            return res.status(404).json({error: 'Track not found.'});
        }
        const updatedTrack = await track.findByPk(req.params.id);
        res.json(updatedTrack);
    } catch (error) {
        console.error('Error updating track:', error);
        res.status(500).json({error: 'Failed to update track.'});
    }
});

// delete
app.delete('/api/tracks/:id', async (req, res) => {
    try {
        const deletedRowsCount = await track.destroy({where: {trackId: req.params.id} });
        if (deletedRowsCount === 0 ) {
            return res.status(404).json({ error: 'Track not found'});
        }
        res.json({ message: 'Track deleted successfully.'});
    } catch (error) {
        console.error('Error deleting track:', error);
        res.status(500).json({error: 'Failed to delete track'});
    }
});