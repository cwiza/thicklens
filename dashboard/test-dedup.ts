import { loadInterviews, extractThemes, buildThemeKeywords } from './src/lib/interviews';

const interviews = loadInterviews();
const dynamicKeywords = buildThemeKeywords(interviews);

// Check which quotes are being stolen by dedup
const themes = extractThemes(interviews);

// Check GPU Allocation Anxiety specifically
const gpuAnx = themes.find(t => t.theme === "GPU Allocation Anxiety");
console.log("GPU Allocation Anxiety:", gpuAnx?.quotes.length, "quotes");

const gpuScarcity = themes.find(t => t.theme === "GPU Scarcity & Unpredictability");
console.log("GPU Scarcity:", gpuScarcity?.quotes.length, "quotes");

const osbBreak = themes.find(t => t.theme === "OSB Usability Breakdown");
console.log("OSB Usability Breakdown:", osbBreak?.quotes.length, "quotes");
if (osbBreak) {
  for (const q of osbBreak.quotes) {
    console.log(`  [${q.participant}] "${q.text.substring(0, 80)}"`);
  }
}

// Check "Documentation Gaps"
const docGaps = themes.find(t => t.theme === "Documentation Gaps");
console.log("\nDocumentation Gaps:", docGaps?.quotes.length, "quotes");

// Check "Environment Instability"
const envInst = themes.find(t => t.theme === "Environment Instability");
console.log("Environment Instability:", envInst?.quotes.length, "quotes");
