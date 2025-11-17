const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();

const db = new Sequelize({
    dialect: 'sqlite',
    storage: `database/${process.env.DB_NAME}`,
    logging: console.log
});

// track model
const track = db.define('track', {
    trackId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    songTitle: {
        type: DataTypes.STRING,
        allowNull: false
    },
    artistName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    albumName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duration: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    releaseYear: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

// test
async function setupDatabase() { 
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.'); 
        await db.sync();
        console.log('Database file created at:', `database/${process.env.DB_NAME}`); 
    } catch (error) {
        console.error('Unable to connect to the database:', error); 
    }
}

if (require.main === module) {
    setupDatabase();
}

module.exports = { db, track }