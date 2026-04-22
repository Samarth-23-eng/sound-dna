const express = require('express');
const router = express.Router();
const { fetchAllSpotifyData } = require('../services/spotifyService');
const { fetchAllLastfmData } = require('../services/lastfmService');
const { structureData } = require('../services/dataStructure');
const { analyzeProfile } = require('../services/groqService');

router.post('/', async (req, res) => {
  try {
    const { songs } = req.body;

    if (!songs || !Array.isArray(songs) || songs.length < 1) {
      return res.status(400).json({ success: false, error: 'Minimum 1 song required' });
    }
    if (songs.length > 10) {
      return res.status(400).json({ success: false, error: 'Maximum 10 songs allowed' });
    }

    const [spotifyResults, lastfmResults] = await Promise.all([
      fetchAllSpotifyData(songs),
      fetchAllLastfmData(songs)
    ]);

    const structuredData = structureData(songs, spotifyResults, lastfmResults);

    console.log('>>> Calling Groq service...');
    const profile = await analyzeProfile(structuredData);
    console.log('>>> Groq returned:', JSON.stringify(profile, null, 2));

    res.json({
      success: true,
      profile,
      rawData: {
        audioFeatures: structuredData.audioFeatures,
        tagFrequency: structuredData.tagFrequency
      }
    });

  } catch (error) {
    console.error('Analyze Route Error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

module.exports = router;
