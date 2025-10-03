import OpenAI from 'openai';

import 'dotenv/config';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// dangerouslyAllowBrowser needs to be set to true in order to be able to use openai in a browser functionality
export const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});