import { NextResponse } from 'next/server';
import openai from '@/lib/openai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// Routine generation fans out one image call per move; on Vercel the default
// 10s serverless cap is too tight. 60s gives comfortable headroom.
export const maxDuration = 60;

const SYSTEM_PROMPT =
  'You are PlieX, an expert choreographer specializing in viral TikTok and Instagram Reels dance routines. You have deep knowledge of hip-hop, afrobeats, heels, K-pop, contemporary, ballet, dancehall, waacking, and jazz funk styles. Always respond with valid JSON only. No markdown, no explanation, just the JSON object.';

const ALLOWED_DURATIONS = new Set(['15s', '30s', '60s']);
const ALLOWED_DIFFICULTY = new Set(['Beginner', 'Intermediate', 'Pro']);

// OpenAI shut down DALL·E 2/3 on 2026-05-12. The migration target is the
// GPT Image family, which always returns base64 (no `response_format: 'url'`)
// and only accepts 1024x1024, 1024x1536, 1536x1024, or 'auto' for `size`.
const IMAGE_MODEL = 'gpt-image-1';
const IMAGE_OPTIONS = Object.freeze({
  model: IMAGE_MODEL,
  size: '1024x1024',
  quality: 'low',
  n: 1,
});

/**
 * Builds the user-facing prompt that asks the model for a routine in our
 * exact JSON shape. Kept in one place to make schema tweaks easy.
 *
 * @param {{ prompt: string, style: string, duration: string, difficulty: string, bpm: number }} params
 * @returns {string}
 */
function buildChoreographyPrompt({ prompt, style, duration, difficulty, bpm }) {
  return `Generate a complete choreography routine with these parameters:
- Creative vibe: ${prompt}
- Dance style: ${style}
- Duration: ${duration}
- Difficulty: ${difficulty}
- Music BPM: ${bpm}

Return this exact JSON structure:
{
  "title": string (creative routine name, 4-6 words, style-appropriate),
  "style": string,
  "duration": string,
  "bpm": number,
  "difficulty": string,
  "moves": [
    {
      "number": number,
      "name": string (specific move name used in that style),
      "description": string (clear 1-2 sentence execution instruction),
      "counts": string (e.g. counts 1-4, counts 5-8),
      "bodyFocus": string (e.g. Arms, Footwork, Full Body, Hips, Core)
    }
  ],
  "tips": string (1-2 sentences of pro advice for performing this routine)
}`;
}

/**
 * Parses the choreography JSON response defensively. Falls back to extracting
 * the first `{...}` block if the model wrapped its answer in any extra text.
 *
 * @param {string | null | undefined} raw
 * @returns {object | null}
 */
function safeParseChoreography(raw) {
  if (!raw || typeof raw !== 'string') return null;

  try {
    return JSON.parse(raw);
  } catch {
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

/**
 * Prompt for a single move thumbnail. Deliberately omits the verbose
 * `description` execution text — image models do worse when the prompt
 * mixes layout instructions with multi-clause English.
 *
 * @param {{ style: string, name: string, bodyFocus: string }} params
 * @returns {string}
 */
function buildMovePosePrompt({ style, name, bodyFocus }) {
  return `Single minimal flat illustration of a stick figure dance pose for a ${style} dance routine.
Pose: ${name}. Body focus: ${bodyFocus}.
Square composition, white background, pink (#c4408c) and purple (#7c3aed) line art, clean simple strokes, no text, no shading, poster style.`;
}

/**
 * Kicks off one pose-image generation call. Returns the unresolved promise
 * so callers can group multiple under a single `Promise.allSettled`.
 *
 * @param {string} prompt
 * @returns {Promise<import('openai/resources/images').ImagesResponse>}
 */
function generatePoseImage(prompt) {
  return openai.images.generate({ ...IMAGE_OPTIONS, prompt });
}

/**
 * Converts an OpenAI image generation `Promise.allSettled` result into a
 * `data:image/png;base64,…` URL for direct use in `<img src="…">`. Returns
 * `null` on rejection or missing payload, so callers can degrade gracefully.
 *
 * @param {PromiseSettledResult<any>} result
 * @returns {string | null}
 */
function imageResultToDataUrl(result) {
  if (result.status !== 'fulfilled') return null;
  const b64 = result.value?.data?.[0]?.b64_json ?? null;
  return b64 ? `data:image/png;base64,${b64}` : null;
}

/**
 * POST /api/generate
 * Body: { prompt, style, duration, difficulty, bpm }
 * Generates the choreography text, then fans out one pose image per move
 * and returns everything in a single payload.
 *
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON in request body.' },
      { status: 400 },
    );
  }

  const { prompt, style, duration, difficulty, bpm } = body ?? {};

  if (
    typeof prompt !== 'string' ||
    !prompt.trim() ||
    typeof style !== 'string' ||
    !style.trim() ||
    typeof duration !== 'string' ||
    !ALLOWED_DURATIONS.has(duration) ||
    typeof difficulty !== 'string' ||
    !ALLOWED_DIFFICULTY.has(difficulty) ||
    typeof bpm !== 'number' ||
    !Number.isFinite(bpm) ||
    bpm < 60 ||
    bpm > 200
  ) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 },
    );
  }

  const trimmedPrompt = prompt.trim().slice(0, 300);

  try {
    const choreographyResponse = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.85,
      max_tokens: 1000,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: buildChoreographyPrompt({
            prompt: trimmedPrompt,
            style,
            duration,
            difficulty,
            bpm,
          }),
        },
      ],
    });

    const rawContent =
      choreographyResponse?.choices?.[0]?.message?.content ?? null;
    const parsed = safeParseChoreography(rawContent);

    if (!parsed || !Array.isArray(parsed.moves) || parsed.moves.length === 0) {
      console.error(
        'PlieX: choreography JSON could not be parsed or was malformed.',
      );
      return NextResponse.json(
        { error: 'Failed to generate choreography. Please try again.' },
        { status: 500 },
      );
    }

    // Now that we have the move list, fan out one image per move.
    // Independent failures don't break the request — missing imageUrl just
    // collapses the thumbnail slot in the UI.
    const moveImageResults = await Promise.allSettled(
      parsed.moves.map((move) =>
        generatePoseImage(
          buildMovePosePrompt({
            style,
            name: typeof move.name === 'string' ? move.name : '',
            bodyFocus:
              typeof move.bodyFocus === 'string' && move.bodyFocus.trim()
                ? move.bodyFocus
                : 'Full Body',
          }),
        ),
      ),
    );

    const movesWithImages = parsed.moves.map((move, i) => {
      const result = moveImageResults[i];
      if (result.status === 'rejected') {
        console.error(
          `PlieX: move image ${i + 1} (${move?.name ?? 'unknown'}) generation failed`,
          result.reason,
        );
      }
      return {
        ...move,
        imageUrl: imageResultToDataUrl(result),
      };
    });

    return NextResponse.json({
      ...parsed,
      moves: movesWithImages,
    });
  } catch (err) {
    console.error('PlieX: /api/generate unexpected error', err);
    return NextResponse.json(
      { error: 'Failed to generate choreography. Please try again.' },
      { status: 500 },
    );
  }
}
