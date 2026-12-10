/**
 * LCS line-by-line diff utility for Text Diff and Markdown Diff.
 */

export interface DiffRow {
  type: 'equal' | 'add' | 'remove';
  lineA?: number;
  lineB?: number;
  text: string;
}

export function diffLines(
  textA: string,
  textB: string,
  options: { ignoreWhitespace?: boolean; ignoreCase?: boolean } = {}
): DiffRow[] {
  const aLines = textA.replace(/\r\n/g, '\n').split('\n');
  const bLines = textB.replace(/\r\n/g, '\n').split('\n');

  const norm = (s: string) => {
    let r = s;
    if (options.ignoreWhitespace) r = r.trim().replace(/\s+/g, ' ');
    if (options.ignoreCase) r = r.toLowerCase();
    return r;
  };

  const n = aLines.length;
  const m = bLines.length;

  // Guard huge inputs against O(n*m) memory spikes
  if (n * m > 250000) {
    const maxLen = Math.max(n, m);
    const fallback: DiffRow[] = [];
    for (let i = 0; i < maxLen; i++) {
      const la = aLines[i];
      const lb = bLines[i];
      if (la !== undefined && lb !== undefined && norm(la) === norm(lb)) {
        fallback.push({ type: 'equal', lineA: i + 1, lineB: i + 1, text: la });
      } else {
        if (la !== undefined) fallback.push({ type: 'remove', lineA: i + 1, text: la });
        if (lb !== undefined) fallback.push({ type: 'add', lineB: i + 1, text: lb });
      }
    }
    return fallback;
  }

  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    const normA = norm(aLines[i]);
    for (let j = m - 1; j >= 0; j--) {
      if (normA === norm(bLines[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (norm(aLines[i]) === norm(bLines[j])) {
      rows.push({ type: 'equal', lineA: i + 1, lineB: j + 1, text: bLines[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: 'remove', lineA: i + 1, text: aLines[i] });
      i++;
    } else {
      rows.push({ type: 'add', lineB: j + 1, text: bLines[j] });
      j++;
    }
  }
  while (i < n) {
    rows.push({ type: 'remove', lineA: i + 1, text: aLines[i] });
    i++;
  }
  while (j < m) {
    rows.push({ type: 'add', lineB: j + 1, text: bLines[j] });
    j++;
  }
  return rows;
}
