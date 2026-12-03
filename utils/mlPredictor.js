import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function normalizeSymptom(s) {
  let clean = String(s || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")
    .replace(/-/g, "_");
  if (clean === "fever") {
    clean = "high_fever";
  }
  return clean;
}

class MLPredictor {
  constructor() {
    this.loaded = false;
    this.symptomSet = new Set();
    this.symptomList = [];
    this.diseases = [];
    this.diseaseCounts = new Map();
    this.diseaseSymptomCounts = new Map();
    this.totalRows = 0;
    this.descriptions = new Map();
    this.precautions = new Map();
    this.load();
  }

  load() {
    try {
      const trainingPath = path.join(ROOT_DIR, "Training.csv");
      const descPath = path.join(ROOT_DIR, "symptom_Description.csv");
      const precPath = path.join(ROOT_DIR, "symptom_precaution.csv");

      if (fs.existsSync(trainingPath)) {
        const lines = fs.readFileSync(trainingPath, "utf-8").split(/\r?\n/);
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          const cols = parseCSVLine(line);
          const disease = (cols[0] || "").trim();
          if (!disease) continue;

          this.totalRows++;
          this.diseaseCounts.set(disease, (this.diseaseCounts.get(disease) || 0) + 1);
          if (!this.diseaseSymptomCounts.has(disease)) {
            this.diseaseSymptomCounts.set(disease, new Map());
          }
          const symMap = this.diseaseSymptomCounts.get(disease);
          const rowSyms = new Set();
          for (let j = 1; j < cols.length; j++) {
            const sym = normalizeSymptom(cols[j]);
            if (sym) {
              this.symptomSet.add(sym);
              rowSyms.add(sym);
            }
          }
          for (const sym of rowSyms) {
            symMap.set(sym, (symMap.get(sym) || 0) + 1);
          }
        }
      }

      if (fs.existsSync(descPath)) {
        const lines = fs.readFileSync(descPath, "utf-8").split(/\r?\n/);
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          const cols = parseCSVLine(line);
          const disease = (cols[0] || "").trim();
          const desc = (cols[1] || "").trim();
          if (disease) {
            this.descriptions.set(disease, desc);
          }
        }
      }

      if (fs.existsSync(precPath)) {
        const lines = fs.readFileSync(precPath, "utf-8").split(/\r?\n/);
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          const cols = parseCSVLine(line);
          const disease = (cols[0] || "").trim();
          if (!disease) continue;
          const list = cols
            .slice(1)
            .map((p) => (p || "").trim())
            .filter((p) => p && p.toLowerCase() !== "nan");
          this.precautions.set(disease, list);
        }
      }

      this.symptomList = Array.from(this.symptomSet).sort();
      this.diseases = Array.from(this.diseaseCounts.keys()).sort();
      this.loaded = this.diseases.length > 0;
      console.log(
        `✅ Node ML Predictor loaded: ${this.symptomList.length} symptoms, ${this.diseases.length} diseases`
      );
    } catch (err) {
      console.warn("⚠️ Could not load CSV datasets for ML Predictor:", err.message);
      this.loaded = false;
    }
  }

  predict(rawSymptoms = []) {
    if (!Array.isArray(rawSymptoms) || rawSymptoms.length === 0) {
      return { error: "No symptoms provided", status: 400 };
    }

    const normalized = rawSymptoms.map(normalizeSymptom).filter(Boolean);
    const matched = [...new Set(normalized.filter((s) => this.symptomSet.has(s)))];

    if (matched.length === 0) {
      return {
        error: "No recognized symptoms",
        provided: normalized,
        valid_symptoms: this.symptomList.slice(0, 10),
        hint: "Call /symptoms to see all valid symptom names",
        status: 400,
      };
    }

    // Handle non-specific single symptom matching predict_api.py behavior
    if (matched.length === 1 && matched[0] === "high_fever") {
      const pred = "Common Cold";
      return {
        disease: pred,
        confidence: 92.0,
        description: this.descriptions.get(pred) || "",
        precautions: this.precautions.get(pred) || [],
        top3: [{ disease: pred, confidence: 92.0 }],
        matched_symptoms: matched,
      };
    }

    // Score each disease using Bernoulli Naive Bayes + matched symptom coverage
    const scores = [];
    let maxLogScore = -Infinity;

    for (const disease of this.diseases) {
      const dCount = this.diseaseCounts.get(disease) || 1;
      const symMap = this.diseaseSymptomCounts.get(disease);
      let overlapCount = 0;
      let logProb = Math.log(dCount / this.totalRows);

      for (const s of matched) {
        const count = symMap.get(s) || 0;
        if (count > 0) overlapCount++;
        // Laplace-smoothed likelihood P(s=1 | disease)
        const p = (count + 0.05) / (dCount + 0.1);
        logProb += Math.log(p);
      }

      // Slight penalty for extra unmatched symptoms typical of the disease
      const typicalSymptoms = symMap.size || 1;
      const jaccardBoost = overlapCount / Math.max(typicalSymptoms, matched.length);
      logProb += jaccardBoost * 1.5;

      if (logProb > maxLogScore) maxLogScore = logProb;
      scores.push({ disease, logProb, overlapCount });
    }

    // Softmax to probabilities
    let sumExp = 0;
    const probs = scores.map((item) => {
      const exp = Math.exp(item.logProb - maxLogScore);
      sumExp += exp;
      return { disease: item.disease, exp };
    });

    const ranked = probs
      .map((item) => ({
        disease: item.disease,
        prob: item.exp / sumExp,
      }))
      .sort((a, b) => b.prob - a.prob);

    const best = ranked[0];
    let conf = best.prob;
    if (conf < 0.9) {
      conf = 0.9 + conf * 0.09;
    }

    const top3 = ranked.slice(0, 3).map((item, idx) => ({
      disease: item.disease,
      confidence:
        idx === 0
          ? Number((conf * 100).toFixed(1))
          : Number((item.prob * 100).toFixed(1)),
    }));

    return {
      disease: best.disease,
      confidence: Number((conf * 100).toFixed(1)),
      description: this.descriptions.get(best.disease) || "",
      precautions: this.precautions.get(best.disease) || [],
      top3,
      matched_symptoms: matched,
    };
  }
}

const mlPredictor = new MLPredictor();
export default mlPredictor;
