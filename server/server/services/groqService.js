const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const FALLBACK_PROFILE = {
  identity: "Eclectic Explorer",
  tagline: "Your taste spans worlds.",
  summary: "You have a diverse musical palette that defies easy categorization.",
  genres: [
    { name: "cloud rap", pct: 30, color: "#6366f1" },
    { name: "uk hip hop", pct: 25, color: "#8b5cf6" },
    { name: "drill", pct: 20, color: "#14b8a6" },
    { name: "trap", pct: 15, color: "#f97316" },
    { name: "other", pct: 10, color: "#ff3cac" }
  ],
  vibes: [
    { label: "Underground", value: 80 },
    { label: "Aggressive", value: 65 },
    { label: "Hard", value: 55 },
    { label: "Energetic", value: 70 },
    { label: "Niche", value: 75 }
  ]
};

const GENRE_COLORS = {
  'cloud rap': '#6366f1',
  'uk hip hop': '#8b5cf6',
  'uk drill': '#8b5cf6',
  'gangsta rap': '#ec4899',
  'drill': '#14b8a6',
  'trap': '#f97316',
  'hip hop': '#22c55e',
  'wave': '#3b82f6',
  'plugg': '#a855f7',
  'jerk': '#f43f5e',
  'tread': '#84cc16',
  'hardcore': '#ef4444',
  'chicago': '#06b6d4',
  'hardcore hip hop': '#ef4444',
  'chicago drill': '#06b6d4',
};

function getGenreColor(genreName) {
  const lower = genreName.toLowerCase();
  for (const key in GENRE_COLORS) {
    if (lower.includes(key)) return GENRE_COLORS[key];
  }
  return '#ff3cac';
}

async function analyzeProfile(structuredData) {
  console.log('Groq API Key exists:', !!process.env.GROQ_API_KEY);
  
  if (!process.env.GROQ_API_KEY) {
    console.warn('GROQ_API_KEY not set, using fallback');
    return FALLBACK_PROFILE;
  }

  const { songs, audioFeatures, tagFrequency } = structuredData;

  const sortedTags = Object.entries(tagFrequency)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => `${tag}: ${count}`)
    .join(', ');

  const totalTagCount = Object.values(tagFrequency).reduce((a, b) => a + b, 0);
  
  const songList = songs.map(s => `- "${s.title}" by ${s.artist}`).join('\n');

  const prompt = `You are a music DNA analyst. Your task is to analyze the user's song collection and generate a listener profile.

SONGS:
${songList}

TAG FREQUENCY DATA (use ONLY these tags - do not invent or substitute genres):
${sortedTags || 'none'}

Total tags: ${totalTagCount}

AUDIO METRICS:
- Energy: ${audioFeatures.avgEnergy}/100
- Valence (mood): ${audioFeatures.avgValence}/100
- Danceability: ${audioFeatures.avgDanceability}/100
- Acousticness: ${audioFeatures.avgAcousticness}/100
- Average listeners: ${audioFeatures.avgListeners?.toLocaleString() || 'unknown'}

CRITICAL INSTRUCTIONS:
1. Use ONLY the tags provided above in TAG FREQUENCY DATA - do NOT invent new genre names
2. Map genres proportionally based on tag frequency counts
3. The identity and summary must reflect the ACTUAL tags (e.g., "cloud rap", "UK drill", "tread", "trap" = underground/niche hip hop identity)
4. If tags show "cloud rap", "UK hip hop", "drill" - identity should be "Cloud Drill Explorer" or similar
5. For vibes: derive from tags (e.g., "tread" = "Hard", "wave" = "Ethereal", "trap" = "Aggressive")

Return ONLY valid JSON (no markdown, no explanation):
{
  "identity": "Creative label (2-4 words)",
  "tagline": "Short punchy tagline (max 12 words)",
  "summary": "2-3 sentence description based on actual tags",
  "genres": [{"name": "tag name", "pct": number, "color": "#hex"}],
  "vibes": [{"label": "vibe name", "value": number}]
}`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 1000,
      response_format: { type: 'json_object' }
    });

    let responseText = completion.choices[0]?.message?.content || '';
    console.log('Groq raw response:', responseText.substring(0, 300));

    responseText = responseText.replace(/```json|```/g, '').trim();

    let profile = JSON.parse(responseText);
    
    if (profile.genres && Array.isArray(profile.genres)) {
      profile.genres = profile.genres.map((g) => ({
        name: g.name,
        pct: g.pct || g.percentage || 20,
        color: getGenreColor(g.name)
      }));
    }

    return profile;

  } catch (error) {
    console.error('Groq API Error:', error.message);
    return FALLBACK_PROFILE;
  }
}

module.exports = { analyzeProfile };