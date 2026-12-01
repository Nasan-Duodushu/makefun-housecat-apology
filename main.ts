// Sincerely Not Sorry: A Housecat's One-Line Apology.
// One sentence from the cat, zero genuine regret, concrete feline logic,
// joke lands in the last few words. Gate: 1-200 chars, single line.
import * as fs from "node:fs";
import * as path from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 200;

class HousecatApology {
  private readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  validate(): void {
    const t = this.text;
    if (t.trim().length === 0) throw new Error("gate: entry is blank");
    if (t.length < 1 || t.length > MAX_CHARS) {
      throw new Error(`gate: entry must be 1-${MAX_CHARS} chars, got ${t.length}`);
    }
    if (/[\r\n]/.test(t)) throw new Error("gate: entry must be a single line");
    if (!t.endsWith(".")) throw new Error("gate: entry must end a sentence");
    if (t.includes(". ") || t.includes("? ") || t.includes("! ")) {
      throw new Error("gate: entry must be one sentence");
    }
  }

  render(): string {
    return this.text;
  }
}

const APOLOGY =
  "I regret to inform you that your keyboard failed its spill test, which I conducted personally, at 3 a.m., with your coffee.";

const apology = new HousecatApology(APOLOGY);
apology.validate();
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "entry.txt"), apology.render(), "utf8");
console.log(`apology written (${APOLOGY.length}/${MAX_CHARS} chars) -> ${path.join(OUT_DIR, "entry.txt")}`);
