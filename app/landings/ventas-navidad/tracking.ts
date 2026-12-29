// Stable codes independent of carousel order. At most 30 characters with a 24-digit ID.
const codes: Record<string, string> = {
  conta: "c", jornada: "j", ia: "i", potencial: "p", mastermind: "m", fiscal: "f", total: "t",
};

export function checkoutCode(program: string, source: string) {
  return `n26r2${codes[program]}${source}`;
}

export function parseCode(value: unknown) {
  if (typeof value !== "string") return;
  const old = /^nav26r2x([a-z]+)x(direct|\d{5,24})$/.exec(value);
  if (old && Object.hasOwn(codes, old[1])) return { program: old[1], ad: old[2] };
  const match = /^n26r2([a-z])(direct|\d{5,24})$/.exec(value);
  if (!match) return;
  const program = Object.keys(codes).find(key => codes[key] === match[1]);
  if (program) return { program, ad: match[2] };
}
