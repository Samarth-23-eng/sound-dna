const express = require('express');
const router = express.Router();
const { fetchAllSpotifyData } = require('../services/spotifyService');
const { fetchAllLastfmData } = require('../services/lastfmService');
const { structureData } = require('../services/dataStructure');

router.post('/', async (req, res) => {
  try {
    const { songs } = req.body;

    if (!songs || !Array.isArray(songs) || songs.length < 3) {
      return res.status(400).json({ success: false, error: 'Minimum 3 songs required' });
    }
    if (songs.length > 20) {
      return res.status(400).json({ success: false, error: 'Maximum 20 songs allowed' });
    }

    // Call APIs in parallel
    const [spotifyResults, lastfmResults] = await Promise.all([
      fetchAllSpotifyData(songs),
      fetchAllLastfmData(songs)
    ]);

    const structuredData = structureData(songs, spotifyResults, lastfmResults);

    // Return result with hardcoded profile for now
    res.json({
      success: true,
      data: structuredData,
      profile: {
        identity: "The Shadow Architect",
        tagline: "You don't follow trends — you exist before them.",
        summary: "Your sonic signature is a masterclass in cinematic tension and nocturnal energy. You gravitate towards sounds that dwell in the intersection of high-fidelity industrial precision and raw, emotive vulnerability, suggesting a listener who finds solace in the structured chaos of urban midnight landscapes."
      }
    });

  } catch (error) {
    console.error('Analyze Route Error:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

module.exports = router;
