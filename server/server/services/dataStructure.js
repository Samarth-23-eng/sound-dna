function structureData(songs, spotifyResults, lastfmResults) {
  const validSpotifyResults = spotifyResults || [];
  const validLastfmResults = lastfmResults || [];

  const audioFeatures = validSpotifyResults.map(r => r.audioFeatures);

  const avg = (key) => {
    if (audioFeatures.length === 0) return 0;
    const sum = audioFeatures.reduce((acc, curr) => acc + (curr[key] || 0), 0);
    return Math.round(sum / audioFeatures.length);
  };

  const allTags = validLastfmResults.flatMap(r => r.tags);
  const tagFrequency = {};
  allTags.forEach(tag => {
    const normalized = tag.toLowerCase();
    tagFrequency[normalized] = (tagFrequency[normalized] || 0) + 1;
  });

  const perSong = songs.map(song => {
    const spotify = validSpotifyResults.find(r => r.title.toLowerCase() === song.title.toLowerCase());
    const lastfm = validLastfmResults.find(r => r.title.toLowerCase() === song.title.toLowerCase());
    return {
      ...song,
      audioFeatures: spotify?.audioFeatures || null,
      tags: lastfm?.tags || []
    };
  });

  return {
    songs,
    audioFeatures: {
      avgEnergy: avg('energy'),
      avgValence: avg('valence'),
      avgDanceability: avg('danceability'),
      avgTempo: avg('tempo'),
      avgAcousticness: avg('acousticness'),
      avgListeners: avg('listeners'),
      avgPlaycount: avg('playcount')
    },
    allTags,
    tagFrequency,
    perSong
  };
}

module.exports = { structureData };