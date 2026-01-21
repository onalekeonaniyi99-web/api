id
song url
artist name
song title
song image url
'https://musicapi-19wk.onrender.com/music/myAPI'
const express = require('express')
const app = express();
const port = 3500

const playlist = [
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
    {}
]

app.get('/playlist', (req, res) => {
    res.send(playlist)
})