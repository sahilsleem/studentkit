export interface WorkedSteps {
  formulaPlain: string;
  substitutionPlain: string;
  resultPlain: string;
  latex: string;
  markdown: string;
}

function cleanMathString(expr: string): string {
  return expr
    .replace(/Math\.PI\b/g, 'π')
    .replace(/Math\.E\b/g, 'e')
    .replace(/Math\.sqrt\(/g, '√(')
    .replace(/Math\.abs\(/g, 'abs(')
    .replace(/Math\.(sin|cos|tan|log10|log|pow)\(/g, '$1(')
    .replace(/\*\*/g, '^')
    .replace(/\s*\*\s*/g, ' × ')
    .replace(/\s*\/\s*/g, ' ÷ ');
}

function toLatexExpr(expr: string): string {
  return expr
    .replace(/Math\.PI\b/g, '\\pi ')
    .replace(/Math\.E\b/g, 'e')
    .replace(/Math\.sqrt\(([^()]+)\)/g, '\\sqrt{$1}')
    .replace(/Math\.pow\(([^,]+),\s*([^)]+)\)/g, '{$1}^{$2}')
    .replace(/Math\.sin\(/g, '\\sin(')
    .replace(/Math\.cos\(/g, '\\cos(')
    .replace(/Math\.tan\(/g, '\\tan(')
    .replace(/Math\.log10\(/g, '\\log_{10}(')
    .replace(/Math\.log\(/g, '\\ln(')
    .replace(/\*\*/g, '^')
    .replace(/\s*\*\s*/g, ' \\cdot ');
}

export function buildWorkedSteps(
  inputs: { id: string; label: string }[],
  expression: string,
  values: number[],
  outputLabel: string,
  formattedResult: string,
  unit = ''
): WorkedSteps {
  let subPlain = expression;
  let subLatex = expression;

  inputs.forEach((inp, i) => {
    const valStr = String(values[i]);
    const re = new RegExp(`\\b${inp.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
    subPlain = subPlain.replace(re, valStr);
    subLatex = subLatex.replace(re, valStr);
  });

  const formulaPlain = `${outputLabel} = ${cleanMathString(expression)}`;
  const substitutionPlain = `= ${cleanMathString(subPlain)}`;
  const resultPlain = `= ${formattedResult}${unit ? ' ' + unit : ''}`;

  const latex = `\\text{${outputLabel}} = ${toLatexExpr(expression)} = ${toLatexExpr(subLatex)} = ${formattedResult}${unit ? '\\,\\text{' + unit + '}' : ''}`;
  const givenLines = inputs.map((inp, i) => `- ${inp.label}: ${values[i]}`).join('\n');
  const markdown = `**${outputLabel}**\n${givenLines}\n\n1. ${formulaPlain}\n2. ${substitutionPlain}\n3. ${resultPlain}`;

  return {
    formulaPlain,
    substitutionPlain,
    resultPlain,
    latex,
    markdown
  };
}

const KNOWN_FORMULAS: { match: RegExp; plain: string; latex: string; op?: 'mul' }[] = [
  { match: /force-calculator/, plain: 'F = m × a', latex: 'F = m \\cdot a', op: 'mul' },
  { match: /ohms-law/, plain: 'V = I × R', latex: 'V = I \\cdot R' },
  { match: /kinetic-energy/, plain: 'KE = ½ × m × v²', latex: 'KE = \\frac{1}{2} m v^2' },
  { match: /potential-energy/, plain: 'PE = m × g × h', latex: 'PE = m g h' },
  { match: /quadratic/, plain: 'x = (-b ± √(b² - 4ac)) ÷ (2a)', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
  { match: /gpa/, plain: 'GPA = Σ(Credits × Grade Points) ÷ Σ(Credits)', latex: '\\text{GPA} = \\frac{\\sum c_i g_i}{\\sum c_i}' },
  { match: /compound-interest/, plain: 'A = P × (1 + r ÷ n)^(n × t)', latex: 'A = P\\left(1 + \\frac{r}{n}\\right)^{nt}' },
  { match: /simple-interest/, plain: 'I = P × r × t', latex: 'I = P \\cdot r \\cdot t' },
  { match: /molarity/, plain: 'M = n ÷ V', latex: 'M = \\frac{n}{V}' },
  { match: /pythagorean/, plain: 'c = √(a² + b²)', latex: 'c = \\sqrt{a^2 + b^2}' }
];

export function buildWorkspaceWorkedSteps(opts: {
  slug: string;
  title: string;
  workspace: ParentNode;
  output: string;
}): WorkedSteps | null {
  if (!opts.output || opts.output === '--') return null;

  const controls = Array.from(
    opts.workspace.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
      'input:not([type="file"]):not([type="button"]):not([type="submit"]):not([type="checkbox"]), select'
    )
  ).filter((c) => c.value !== '');

  const pairs = controls.slice(0, 5).map((el, i) => {
    const wrapper = el.closest('div');
    const lblEl =
      (el.id ? opts.workspace.querySelector(`label[for="${el.id}"]`) : null) ||
      wrapper?.querySelector('label');
    const label = (lblEl?.textContent || `Input ${i + 1}`).trim().replace(/:$/, '');
    return { label, value: el.value };
  });

  const known = KNOWN_FORMULAS.find((f) => f.match.test(opts.slug));
  const givenPlain = pairs.map((p) => `${p.label} = ${p.value}`).join(', ');
  const formulaPlain = known ? `Formula: ${known.plain}` : `Tool: ${opts.title}`;
  const substitutionPlain = pairs.length
    ? known?.op === 'mul' && pairs.length >= 2
      ? `= ${pairs[0].value} × ${pairs[1].value}`
      : `Given: ${givenPlain}`
    : 'Computed locally';
  const resultPlain = `Result: ${opts.output}`;

  const latexFormula = known ? known.latex : `\\text{${opts.title}}`;
  const latex = `${latexFormula} \\implies \\text{Result} = \\text{${opts.output}}`;
  const markdown = `**${opts.title}**\n${pairs.map((p) => `- ${p.label}: ${p.value}`).join('\n')}\n\n1. ${formulaPlain}\n2. ${substitutionPlain}\n3. ${resultPlain}`;

  return { formulaPlain, substitutionPlain, resultPlain, latex, markdown };
}
