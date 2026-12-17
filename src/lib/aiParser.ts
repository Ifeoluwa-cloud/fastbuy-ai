import OpenAI from 'openai';

export interface ParsedBuyerIntent {
  intent: 'SEARCH' | 'GREETING' | 'SELLER_HELP' | 'UNKNOWN';
  search_keyword: string;
  max_price: number | null;
  location: string | null;
}

function parseBuyerMessageFallback(message: string): ParsedBuyerIntent {
  const normalized = message.trim().toLowerCase();
  const emptyResult: ParsedBuyerIntent = {
    intent: 'UNKNOWN',
    search_keyword: '',
    max_price: null,
    location: null,
  };

  if (/^(hi|hello|hey|how far|how you dey|good morning|good afternoon|good evening)[!.\s]*$/.test(normalized)) {
    return { ...emptyResult, intent: 'GREETING' };
  }
  if (/\b(sell|seller|vendor|list my product|wan sell|want to sell)\b/.test(normalized)) {
    return { ...emptyResult, intent: 'SELLER_HELP' };
  }

  const priceMatch = message.match(
    /(?:under|below|max(?:imum)?|budget(?:\s+of)?|less than|up to|around|no\s+pass(?:\s+than)?|wey\s+no\s+pass|not\s+more\s+than)\s*(?:₦|ngn)?\s*([\d,]+(?:\.\d+)?)\s*(k|m)?|\b(?:₦|ngn)\s*([\d,]+(?:\.\d+)?)\s*(k|m)?|\b([\d,]+(?:\.\d+)?)\s*(k|m)\b/i,
  );
  const priceValue = priceMatch?.[1] ?? priceMatch?.[3] ?? priceMatch?.[5];
  const priceSuffix = (priceMatch?.[2] ?? priceMatch?.[4] ?? priceMatch?.[6] ?? '').toLowerCase();
  const parsedPrice = priceValue
    ? Number(priceValue.replace(/,/g, '')) * (priceSuffix === 'm' ? 1_000_000 : priceSuffix === 'k' ? 1_000 : 1)
    : null;

  const cities = [
    'port harcourt', 'abuja', 'lagos', 'ibadan', 'benin city', 'enugu', 'kano', 'kaduna',
    'ilorin', 'jos', 'abeokuta', 'warri', 'owerri', 'ikeja', 'lekki', 'surulere',
  ];
  const location = cities.find((city) => new RegExp(`\\b${city.replace(/ /g, '\\s+')}\\b`, 'i').test(message)) ?? null;

  const searchKeyword = message
    .replace(priceMatch?.[0] ?? /$^/, ' ')
    .replace(/\b(?:in|around|near|for|inside)\s+(?:port\s+harcourt|benin\s+city|abuja|lagos|ibadan|enugu|kano|kaduna|ilorin|jos|abeokuta|warri|owerri|ikeja|lekki|surulere)\b/gi, ' ')
    .replace(/\b(?:abeg|please|find|search|show|me|wey|dey|no|pass|wan|make|i|am|looking|for|want|need|buy|shop|a|an|the|under|below|maximum|budget|less|than|up|to)\b/gi, ' ')
    .replace(/[₦,?!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!searchKeyword) return emptyResult;
  return {
    intent: 'SEARCH',
    search_keyword: searchKeyword.slice(0, 80),
    max_price: parsedPrice && Number.isFinite(parsedPrice) ? parsedPrice : null,
    location,
  };
}

export async function parseBuyerMessage(message: string): Promise<ParsedBuyerIntent> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return parseBuyerMessageFallback(message);

  try {
    const openai = new OpenAI({ apiKey });
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0,
      messages: [
        {
          role: 'system',
          content:
            'You are the intent extraction engine for SafeBuy AI, a Nigerian shopping assistant. Understand both English and Nigerian Pidgin, including phrases like "abeg find me", "wey dey", "for Lagos", and "wey no pass 350k". Extract only product search keywords, maximum budget in Naira (convert "350k" to 350000), and Nigerian city/location if mentioned. If the user greets you (including "how far"), return GREETING. If the user asks how to sell or register as a vendor, return SELLER_HELP.',
        },
        { role: 'user', content: message },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'buyer_intent',
          strict: true,
          schema: {
            type: 'object',
            properties: {
              intent: {
                type: 'string',
                enum: ['SEARCH', 'GREETING', 'SELLER_HELP', 'UNKNOWN'],
              },
              search_keyword: {
                type: 'string',
                description: 'Core product name, brand, or model (e.g., "iPhone 13", "Samsung")',
              },
              max_price: {
                type: ['number', 'null'],
                description: 'Maximum budget in Naira as an integer, or null if not specified',
              },
              location: {
                type: ['string', 'null'],
                description: 'Nigerian city/state like Lagos, Abuja, Osogbo, Port Harcourt, or null',
              },
            },
            required: ['intent', 'search_keyword', 'max_price', 'location'],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('Empty OpenAI response');
    return JSON.parse(content) as ParsedBuyerIntent;
  } catch (error) {
    console.error('AI Parser Error:', error);
    return parseBuyerMessageFallback(message);
  }
}
