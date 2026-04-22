import { NextRequest, NextResponse } from 'next/server';
import { fetchAllSpotifyData } from '@/lib/spotifyService';
import { fetchAllLastfmData } from '@/lib/lastfmService';
import { structureData } from '@/lib/dataStructure';
import { analyzeProfile } from '@/lib/groqService';

export async function POST(request: NextRequest) {
  try {
    const { songs } = await request.json();

    if (!songs || !Array.isArray(songs) || songs.length < 1) {
      return NextResponse.json({ success: false, error: 'Minimum 1 song required' }, { status: 400 });
    }
    if (songs.length > 10) {
      return NextResponse.json({ success: false, error: 'Maximum 10 songs allowed' }, { status: 400 });
    }

    const [spotifyResults, lastfmResults] = await Promise.all([
      fetchAllSpotifyData(songs),
      fetchAllLastfmData(songs)
    ]);

    const structuredData = structureData(songs, spotifyResults, lastfmResults);

    console.log('>>> Calling Groq service...');
    const profile = await analyzeProfile(structuredData);
    console.log('>>> Groq returned:', JSON.stringify(profile, null, 2));

    return NextResponse.json({
      success: true,
      profile,
      rawData: {
        audioFeatures: structuredData.audioFeatures,
        tagFrequency: structuredData.tagFrequency
      }
    });

  } catch (error: any) {
    console.error('Analyze Route Error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}