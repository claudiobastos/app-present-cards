export type AiReflectionPayload = {
  before: string[];
  during: string[];
  after: string[];
  grounding: string[];
  warnings: string[];
};

export type AiGenerateInput = {
  situation: string;
  apiKey: string;
  endpoint?: string;
};

const DEFAULT_ENDPOINT = 'https://api.openai.com/v1/chat/completions';

export async function generateAiReflection(input: AiGenerateInput): Promise<AiReflectionPayload> {
  const endpoint = input.endpoint ?? import.meta.env.VITE_AI_ENDPOINT ?? DEFAULT_ENDPOINT;
  const warnings: string[] = [];

  if (!input.apiKey.trim()) {
    warnings.push('Chave de API ausente.');
    return emptyPayload(warnings);
  }

  const system = [
    'Você é um assistente de regulação emocional. Responda apenas em JSON válido.',
    'Nunca diagnostique, prescreva medicamentos ou incentive autoagressão.',
    'Estruture o JSON com as chaves: before (array de strings curtas), during (array), after (array), grounding (array).',
    'Use português do Brasil. Frases curtas e acolhedoras.',
  ].join(' ');

  const user = `Situação descrita pelo usuário: ${input.situation}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${input.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });

    if (!res.ok) {
      warnings.push(`API retornou ${String(res.status)}.`);
      return emptyPayload(warnings);
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      warnings.push('Resposta vazia da API.');
      return emptyPayload(warnings);
    }

    const parsed = JSON.parse(content) as Partial<AiReflectionPayload>;
    return {
      before: Array.isArray(parsed.before) ? parsed.before.map(String) : [],
      during: Array.isArray(parsed.during) ? parsed.during.map(String) : [],
      after: Array.isArray(parsed.after) ? parsed.after.map(String) : [],
      grounding: Array.isArray(parsed.grounding) ? parsed.grounding.map(String) : [],
      warnings,
    };
  } catch (e) {
    warnings.push(e instanceof Error ? e.message : 'Falha de rede ou JSON inválido.');
    return emptyPayload(warnings);
  }
}

function emptyPayload(warnings: string[]): AiReflectionPayload {
  return { before: [], during: [], after: [], grounding: [], warnings };
}

export function screenForUnsafeSituation(text: string): string[] {
  const flags: string[] = [];
  const lower = text.toLowerCase();
  const patterns: { re: RegExp; msg: string }[] = [
    { re: /\b(matar|suicídio|suicidio|me matar)\b/i, msg: 'Conteúdo sensível detectado. Busque ajuda profissional ou CVV (188).' },
    { re: /\b(arma|explosiv)\b/i, msg: 'Conteúdo potencialmente ilegal ou perigoso.' },
  ];
  for (const p of patterns) {
    if (p.re.test(lower)) {
      flags.push(p.msg);
    }
  }
  return flags;
}
