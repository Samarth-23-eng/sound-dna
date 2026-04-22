const axios = require('axios');
require('dotenv').config();

let cachedToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  const now = Date.now();
  if (cachedToken && now < tokenExpiry) {
    return cachedToken;
  }

  const authOptions = {
    method: 'post',
    url: 'https://accounts.spotify.com/api/token',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64')}`,
    },
    data: 'grant_type=client_credentials',
  };

  try {
    const response = await axios(authOptions);
    cachedToken = response.data.access_token;
    tokenExpiry = now + response.data.expires_in * 1000;
    return cachedToken;
  } catch (error) {
    console.error('Spotify Token Error:', error.response?.data || error.message);
    throw error;
  }
}

async function getTrackData(title, artist) {
  try {
    const token = await getAccessToken();
    
    // 1. Search for track
    const searchUrl = `https://api.spotify.com/v1/search?q=track:${encodeURIComponent(title)}+artist:${encodeURIComponent(artist)}&type=track&limit=1`;
    const searchRes = await axios.get(searchUrl, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const track = searchRes.data.tracks.items[0];
    if (!track) {
      console.warn(`Spotify: Track not found - ${title} by ${artist}`);
      return null;
    }

    // 2. Get audio features
    const featuresUrl = `https://api.spotify.com/v1/audio-features/${track.id}`;
    const featuresRes = await axios.get(featuresUrl, {
      headers: { Authorization: `Bearer ${token}` }
    });

    return {
      title: track.name,
      artist: track.artists[0].name,
      spotifyId: track.id,
      audioFeatures: featuresRes.data
    };
  } catch (error) {
    console.error(`Spotify Error for ${title} by ${artist}:`, error.response?.data || error.message);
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
