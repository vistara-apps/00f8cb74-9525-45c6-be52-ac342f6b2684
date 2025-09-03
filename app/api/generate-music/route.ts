import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { MusicGenerationRequest, GeneratedTrack } from '../../types';

// Initialize OpenAI client only if API key is available
const getOpenAIClient = () => {
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'dummy-key-for-build';
  
  return new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
};

export async function POST(request: NextRequest) {
  try {
    const body: MusicGenerationRequest = await request.json();
    
    // Generate a detailed music description using AI
    const musicDescription = await generateMusicDescription(body);
    
    // Create a mock generated track (in real implementation, this would interface with music generation API)
    const track: GeneratedTrack = {
      trackId: `track_${Date.now()}`,
      userId: 'user_demo', // In real app, get from auth
      prompt: body.prompt,
      genre: body.genre,
      mood: body.mood,
      parameters: body.parameters,
      status: 'generating',
      createdAt: new Date(),
    };

    // Simulate music generation delay
    setTimeout(() => {
      // In real implementation, this would be handled by a background job
      // and the status would be updated in the database
    }, 5000);

    return NextResponse.json({ 
      success: true, 
      track,
      description: musicDescription 
    });
  } catch (error) {
    console.error('Music generation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate music' },
      { status: 500 }
    );
  }
}

async function generateMusicDescription(request: MusicGenerationRequest): Promise<string> {
  try {
    // Only attempt to use OpenAI if we're not in build mode
    if (process.env.NODE_ENV === 'production' && 
        !process.env.OPENROUTER_API_KEY && 
        !process.env.OPENAI_API_KEY) {
      return 'A custom AI-generated track based on your requirements.';
    }
    
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a music producer AI. Generate a detailed, professional description of a music track based on the user's requirements. Focus on instrumentation, arrangement, and sonic characteristics."
        },
        {
          role: "user",
          content: `Generate a professional music track description for:
          Prompt: ${request.prompt}
          Genre: ${request.genre}
          Mood: ${request.mood}
          Tempo: ${request.parameters.tempo} BPM
          Energy: ${request.parameters.energy}%
          Complexity: ${request.parameters.complexity}%
          Duration: ${request.parameters.duration} seconds
          
          Describe the instrumentation, arrangement, and sonic characteristics in 2-3 sentences.`
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    });

    return completion.choices[0]?.message?.content || 'A unique AI-generated track tailored to your specifications.';
  } catch (error) {
    console.error('Error generating music description:', error);
    return 'A custom AI-generated track based on your requirements.';
  }
}
