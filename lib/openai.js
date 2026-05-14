import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  // Fail fast on the server so misconfiguration is obvious during boot.
  // The error message intentionally avoids leaking any environment values.
  throw new Error(
    'Missing OPENAI_API_KEY environment variable. Add it to .env.local before running the app.',
  );
}

/**
 * Singleton OpenAI client. Reusing one instance across requests keeps the
 * underlying HTTP keep-alive pool warm and avoids repeated client setup cost.
 *
 * @type {OpenAI}
 */
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default openai;
