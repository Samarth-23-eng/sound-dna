import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const API_KEY = process.env.LASTFM_API_KEY;
const BASE_URL = 'http://ws.audioscrobbler.com/2.0/';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q) {
      return NextResponse.json({ success: false, error: 'Search query is required' }, { status: 400 });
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
    const tracks = Array.isArray(trackMatches) ? trackMatches : (trackMatches ? [trackMatches] : []);

    console.log('Track count:', tracks.length);

    const formattedTracks = tracks.map((track: any) => ({
      id: track.mbid || `${track.artist}-${track.name}`,
      title: track.name,
      artist: track.artist,
      album: 'N/A',
      albumArt: track.image?.[3]?.['#text'] || track.image?.[2]?.['#text'] || ''
    }));

    return NextResponse.json({ success: true, data: formattedTracks });
  } catch (error: any) {
    const errorMsg = error.response?.data?.error || error.message;
    console.error(`Last.fm Search Error:`, errorMsg);
    return NextResponse.json({ success: false, error: `Last.fm API Error: ${errorMsg}` }, { status: 500 });
  }
}