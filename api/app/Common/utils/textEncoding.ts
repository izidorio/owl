import iconv from "iconv-lite";

const REPLACEMENT = "\uFFFD";

function countChar(s: string, ch: string): number {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === ch) n++;
  }
  return n;
}

function countUtf8ReplacementTriple(s: string): number {
  let count = 0;
  let i = 0;
  while (i <= s.length - 3) {
    if (
      s.charCodeAt(i) === 0xef &&
      s.charCodeAt(i + 1) === 0xbf &&
      s.charCodeAt(i + 2) === 0xbd
    ) {
      count++;
      i += 3;
    } else {
      i++;
    }
  }
  return count;
}

/**
 * Heurística: texto provavelmente corrompido (mojibake) ou com caractere substituto.
 */
function looksSuspicious(s: string): boolean {
  if (s.includes(REPLACEMENT)) return true;
  if (countUtf8ReplacementTriple(s) > 0) return true;
  // UTF-8 lido como Latin-1: primeiro byte (ex. C3 = "Ã") + byte de continuação 80–BF
  if (/Ã[\u0080-\u00BF]/.test(s)) return true;
  return false;
}

function hasUtf8MisreadAsLatin1Pattern(s: string): boolean {
  return /Ã[\u0080-\u00BF]/.test(s);
}

function scoreText(s: string): number {
  let sc = 0;
  sc -= countChar(s, REPLACEMENT) * 200;
  sc -= countUtf8ReplacementTriple(s) * 100;
  if (hasUtf8MisreadAsLatin1Pattern(s)) sc -= 80;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code < 32 && s[i] !== "\t" && s[i] !== "\n") sc -= 15;
  }
  if (/[áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]/u.test(s)) sc += 25;
  return sc;
}

function tryLatin1BytesAsUtf8(s: string): string {
  return Buffer.from(s, "latin1").toString("utf8");
}

function tryLatin1BytesAsCp1252(s: string): string {
  return iconv.decode(Buffer.from(s, "latin1"), "windows-1252");
}

/**
 * Normaliza campos de texto vindos de CSV quando o encoding do arquivo não bate
 * com o usado no cliente (ex.: UTF-8 lido como ISO-8859-1).
 * Só altera o texto quando uma variante candidata melhora o score; caso contrário
 * devolve o valor trimado.
 */
export function normalizeCsvTextField(value: string | undefined | null): string {
  if (value == null) return "";
  const trimmed = value.trim();
  if (trimmed === "") return "";

  if (!looksSuspicious(trimmed)) {
    return trimmed;
  }

  const candidates: string[] = [trimmed];

  try {
    candidates.push(tryLatin1BytesAsUtf8(trimmed));
  } catch {
    /* ignore */
  }

  try {
    const viaCp1252 = tryLatin1BytesAsCp1252(trimmed);
    if (viaCp1252 !== trimmed) {
      candidates.push(viaCp1252);
    }
  } catch {
    /* ignore */
  }

  let best = trimmed;
  let bestScore = scoreText(trimmed);

  for (const c of candidates) {
    if (c === trimmed) continue;
    const sc = scoreText(c);
    if (sc > bestScore) {
      bestScore = sc;
      best = c;
    }
  }

  return best;
}
