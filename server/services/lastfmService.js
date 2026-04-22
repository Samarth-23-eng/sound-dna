const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.LASTFM_API_KEY;
const BASE_URL = 'http://ws.audioscrobbler.com/2.0/';

const USELESS_TAGS = new Set(['seen live', 'favorites', 'love', 'top hits', 'recommended']);

async function getTrackTags(title, artist) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        method: 'track.getTopTags',
        artist: artist,
        track: title,
        api_key: API_KEY,
        format: 'json'
      }
    });

    let tags = response.data.toptags?.tag || [];
    
    // Filter useless tags
    tags = tags.slice(0, 10).filter(tag => !USELESS_TAGS.has(tag.name.toLowerCase()));

    if (tags.length === 0) {
      // Fallback to artist tags
      const artistRes = await axios.get(BASE_URL, {
        params: {
          method: 'artist.getTopTags',
          artist: artist,
          api_key: API_KEY,
          format: 'json'
        }
      });
      tags = artistRes.data.toptags?.tag || [];
      tags = tags.slice(0, 5).filter(tag => !USELESS_TAGS.has(tag.name.toLowerCase()));
    }

    return tags.map(t => t.name);
  } catch (error) {
    console.error(`Last.fm Error for ${title} by ${artist}:`, error.response?.data || error.message);
    return [];
  }
}

async function fetchAllLastfmData(songs) {
  const results = await Promise.all(
    songs.map(async (song) => {
      const tags = await getTrackTags(song.title, song.artist);
      return {
        title: song.title,
        artist: song.artist,
        tags: tags
      };
    })
  );
  return results;
}

module.exports = { fetchAllLastfmData };
