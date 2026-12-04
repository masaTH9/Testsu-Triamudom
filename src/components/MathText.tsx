import { Fragment, useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'math'; latex: string; displayMode: boolean };

const LATEX_DELIM_RE = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n\\])+?\$)/g;

/**
 * Fallback parser for un-delimited plain-text math tokens (e.g. "3/4", "√(12² + 5²)", "5√2")
 * so even plain-text science/math strings render with real math notation without affecting
 * Thai text, units (m/s, กม./ชม.), or URLs.
 */
const PLAIN_MATH_RE =
  /(√\([^()\n]+\)|√[0-9A-Za-z]+|(?<![\w./-])(-?\d+)\/(\d+)(?![\w./-])|\s->\s)/g;

function normalizePlainTokenToLatex(token: string): string | null {
  if (token === ' -> ') {
    return '\\rightarrow';
  }
  if (token.startsWith('√(') && token.endsWith(')')) {
    const inner = token
      .slice(2, -1)
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/×/g, '\\times ');
    return `\\sqrt{${inner}}`;
  }
  if (token.startsWith('√')) {
    return `\\sqrt{${token.slice(1)}}`;
  }
  const fracMatch = /^(-?\d+)\/(\d+)$/.exec(token);
  if (fracMatch) {
    const [, num, den] = fracMatch;
    if (num.startsWith('-')) {
      return `-\\frac{${num.slice(1)}}{${den}}`;
    }
    return `\\frac{${num}}{${den}}`;
  }
  return null;
}

function splitPlainTextWithMathFallback(plain: string): Segment[] {
  const result: Segment[] = [];
  let lastIndex = 0;

  for (const match of plain.matchAll(PLAIN_MATH_RE)) {
    const idx = match.index ?? 0;
    const raw = match[0];

    if (idx > lastIndex) {
      result.push({ type: 'text', value: plain.slice(lastIndex, idx) });
    }

    if (raw === ' -> ') {
      result.push({ type: 'text', value: ' ' });
      result.push({ type: 'math', latex: '\\rightarrow', displayMode: false });
      result.push({ type: 'text', value: ' ' });
    } else {
      const latex = normalizePlainTokenToLatex(raw);
      if (latex) {
        result.push({ type: 'math', latex, displayMode: false });
      } else {
        result.push({ type: 'text', value: raw });
      }
    }

    lastIndex = idx + raw.length;
  }

  if (lastIndex < plain.length) {
    result.push({ type: 'text', value: plain.slice(lastIndex) });
  }

  return result;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(LATEX_DELIM_RE)) {
    const idx = match.index ?? 0;
    const raw = match[0];

    if (idx > lastIndex) {
      segments.push(...splitPlainTextWithMathFallback(input.slice(lastIndex, idx)));
    }

    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      segments.push({
        type: 'math',
        latex: raw.slice(2, -2).trim(),
        displayMode: true,
      });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      segments.push({
        type: 'math',
        latex: raw.slice(1, -1).trim(),
        displayMode: false,
      });
    }

    lastIndex = idx + raw.length;
  }

  if (lastIndex < input.length) {
    segments.push(...splitPlainTextWithMathFallback(input.slice(lastIndex)));
  }

  return segments;
}

function renderLatexHtml(latex: string, displayMode: boolean): string {
  return katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

export function MathText({ text, className }: MathTextProps) {
  const rendered = useMemo(() => {
    const segments = parseMathSegments(text);
    return segments.map((seg, index) => {
      if (seg.type === 'text') {
        return { key: index, type: 'text' as const, value: seg.value };
      }
      return {
        key: index,
        type: 'math' as const,
        displayMode: seg.displayMode,
        html: renderLatexHtml(seg.latex, seg.displayMode),
      };
    });
  }, [text]);

  return (
    <span className={className}>
      {rendered.map((item) =>
        item.type === 'text' ? (
          <Fragment key={item.key}>{item.value}</Fragment>
        ) : item.displayMode ? (
          <span
            key={item.key}
            className="math-display block my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        ) : (
          <span
            key={item.key}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        )
      )}
    </span>
  );
}
