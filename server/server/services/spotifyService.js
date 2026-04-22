// This file is now a proxy for Last.fm metadata retrieval to maintain consistency with existing calls
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.LASTFM_API_KEY;
const BASE_URL = 'http://ws.audioscrobbler.com/2.0/';

async function getTrackData(title, artist) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        method: 'track.getInfo',
        artist: artist,
        track: title,
        api_key: API_KEY,
        format: 'json'
      }
    });

    const track = response.data.track;
    if (!track) {
      console.warn(`Last.fm: Track info not found - ${title} by ${artist}`);
      return null;
    }

    // Mapping Last.fm data to simulate audio features for Phase 2
    const listeners = parseInt(track.listeners || '0');
    const playcount = parseInt(track.playcount || '0');

    return {
      title: track.name,
      artist: track.artist,
      lastfmId: track.mbid,
      audioFeatures: {
        energy: Math.min(100, (listeners / 100000) * 10),
        valence: 50,
        danceability: 50,
        tempo: 120,
        acousticness: 20,
        listeners: listeners,
        playcount: playcount
      }
    };
  } catch (error) {
    console.error(`Last.fm Error for ${title} by ${artist}:`, error.response?.data || error.message);
    return null;
  }
}

async function fetchAllSpotifyData(songs) {
  const results = await Promise.all(
    songs.map(song => getTrackData(song.title, song.artist))
  );
  return results.filter(res => res !== null);
}

module.exports = { fetchAllSpotifyData };