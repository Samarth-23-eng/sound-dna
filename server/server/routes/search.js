const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.LASTFM_API_KEY;
const BASE_URL = 'http://ws.audioscrobbler.com/2.0/';

router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, error: 'Search query is required' });
    }

    console.log(`Searching Last.fm for: ${q}`);

    const response = await axios.get(BASE_URL, {
      params: {
        method: 'track.search',
        track: q,
        api_key: API_KEY,
        format: 'json',
        limit: 6
      }
    });

    const trackMatches = response.data.results?.trackmatches?.track;
    console.log('trackMatches type:', typeof trackMatches, Array.isArray(trackMatches));
    console.log('Raw trackMatches:', JSON.stringify(trackMatches, null, 2));
    const tracks = Array.isArray(trackMatches) ? trackMatches : (trackMatches ? [trackMatches] : []);

    console.log('Track count:', tracks.length);
    console.log('First track raw:', JSON.stringify(tracks[0], null, 2));

    const formattedTracks = tracks.map(track => ({
      id: track.mbid || `${track.artist}-${track.name}`,
      title: track.name,
      artist: track.artist,
      album: 'N/A',
      albumArt: track.image?.[3]?.['#text'] || track.image?.[2]?.['#text'] || ''
    }));

    res.json({ success: true, data: formattedTracks });
  } catch (error) {
    const errorMsg = error.response?.data?.error || error.message;
    console.error(`Last.fm Search Error for ${req.query.q}:`, errorMsg);
    res.status(500).json({ success: false, error: `Last.fm API Error: ${errorMsg}` });
  }
});

module.exports = router;