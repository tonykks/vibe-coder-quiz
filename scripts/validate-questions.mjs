import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.resolve(__dirname, '../data/questions.json');

console.log('====================================================');
console.log('🔍 Vibe Coder Question Bank Validation System v2.0');
console.log('====================================================\n');

if (!fs.existsSync(dataPath)) {
  console.error(`❌ Error: Data file not found at ${dataPath}`);
  process.exit(1);
}

const rawData = fs.readFileSync(dataPath, 'utf-8');
let questions;
try {
  questions = JSON.parse(rawData);
} catch (e) {
  console.error(`❌ Error: Failed to parse JSON: ${e.message}`);
  process.exit(1);
}

const errors = [];
const warnings = [];

// 1. Total count
if (questions.length !== 100) {
  errors.push(`Expected 100 questions, found ${questions.length}`);
}

const validCategories = [
  'cat01', 'cat02', 'cat03', 'cat04', 'cat05',
  'cat06', 'cat07', 'cat08', 'cat09', 'cat10'
];

const categoryExpectedDuplicateIndex = {
  cat01: 0,
  cat05: 0,
  cat09: 0,
  cat02: 1,
  cat06: 1,
  cat10: 1,
  cat03: 2,
  cat07: 2,
  cat04: 3,
  cat08: 3,
};

const categoryMap = new Map();
validCategories.forEach(catId => {
  categoryMap.set(catId, []);
});

const seenIds = new Set();
const seenQuestions = new Set();

let totalOXCount = 0;
let totalOX_O_Count = 0; // index 0
let totalOX_X_Count = 0; // index 1

let totalMultipleCount = 0;
const multipleChoiceDistribution = { 0: 0, 1: 0, 2: 0, 3: 0 };
const difficultyDistribution = { '하': 0, '중': 0, '상': 0 };

questions.forEach((q, idx) => {
  const qNum = idx + 1;
  const prefix = `[#${qNum} / ${q.id || 'NO_ID'}]`;

  // ID check
  if (!q.id) {
    errors.push(`${prefix} Missing 'id' field`);
  } else if (seenIds.has(q.id)) {
    errors.push(`${prefix} Duplicate id: ${q.id}`);
  } else {
    seenIds.add(q.id);
  }

  // Question stem uniqueness
  if (!q.question || typeof q.question !== 'string' || q.question.trim().length === 0) {
    errors.push(`${prefix} Missing or empty 'question' text`);
  } else {
    const trimmed = q.question.trim();
    if (seenQuestions.has(trimmed)) {
      errors.push(`${prefix} Duplicate question text: "${trimmed.substring(0, 30)}..."`);
    } else {
      seenQuestions.add(trimmed);
    }
  }

  // Category
  if (!validCategories.includes(q.categoryId)) {
    errors.push(`${prefix} Invalid categoryId: ${q.categoryId}`);
  } else {
    categoryMap.get(q.categoryId).push(q);
  }

  // Difficulty
  if (!['하', '중', '상'].includes(q.difficulty)) {
    errors.push(`${prefix} Invalid difficulty: ${q.difficulty}`);
  } else {
    difficultyDistribution[q.difficulty] = (difficultyDistribution[q.difficulty] || 0) + 1;
  }

  // Type & Options
  if (!['ox', 'multiple'].includes(q.type)) {
    errors.push(`${prefix} Invalid type: ${q.type}`);
  } else if (q.type === 'ox') {
    totalOXCount++;
    if (!Array.isArray(q.options) || q.options.length !== 2 || q.options[0] !== 'O' || q.options[1] !== 'X') {
      errors.push(`${prefix} OX question options must be exactly ["O", "X"]`);
    }
    if (q.correctIndex !== 0 && q.correctIndex !== 1) {
      errors.push(`${prefix} OX correctIndex must be 0 or 1, got ${q.correctIndex}`);
    } else {
      if (q.correctIndex === 0) totalOX_O_Count++;
      if (q.correctIndex === 1) totalOX_X_Count++;
    }
  } else if (q.type === 'multiple') {
    totalMultipleCount++;
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${prefix} Multiple choice options must have exactly 4 items`);
    } else {
      const distinctOpts = new Set(q.options.map(opt => String(opt).trim()));
      if (distinctOpts.size !== 4) {
        errors.push(`${prefix} Multiple choice options must be 4 distinct choices`);
      }
      q.options.forEach((opt, optIdx) => {
        if (!opt || typeof opt !== 'string' || opt.trim().length === 0) {
          errors.push(`${prefix} Option #${optIdx} is empty`);
        }
      });

      // Distractor balance warning check
      const lengths = q.options.map(opt => opt.length);
      const avgLen = lengths.reduce((a, b) => a + b, 0) / 4;
      lengths.forEach((len, optIdx) => {
        if (len > avgLen * 3.5 && len > 100) {
          warnings.push(`${prefix} Option #${optIdx} is significantly longer than peers (${len} chars vs avg ${avgLen.toFixed(1)})`);
        }
      });
    }

    if (![0, 1, 2, 3].includes(q.correctIndex)) {
      errors.push(`${prefix} Multiple choice correctIndex must be 0, 1, 2, or 3, got ${q.correctIndex}`);
    } else {
      multipleChoiceDistribution[q.correctIndex] = (multipleChoiceDistribution[q.correctIndex] || 0) + 1;
    }
  }

  // Explanation & Learning Objective
  if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.trim().length < 15) {
    errors.push(`${prefix} Explanation is missing or too short (< 15 chars)`);
  }
  if (!q.learningObjective || typeof q.learningObjective !== 'string' || q.learningObjective.trim().length < 10) {
    errors.push(`${prefix} learningObjective is missing or too short (< 10 chars)`);
  }

  // sourceRefs
  if (!q.sourceRefs || typeof q.sourceRefs !== 'object') {
    errors.push(`${prefix} sourceRefs must be an object`);
  } else {
    const { sourceFile, section, evidenceSummary } = q.sourceRefs;
    if (!sourceFile || typeof sourceFile !== 'string') {
      errors.push(`${prefix} sourceRefs.sourceFile is missing`);
    }
    if (!section || typeof section !== 'string') {
      errors.push(`${prefix} sourceRefs.section is missing`);
    }
    if (!evidenceSummary || typeof evidenceSummary !== 'string') {
      errors.push(`${prefix} sourceRefs.evidenceSummary is missing`);
    }
  }

  // Anti-Pattern Security Heuristics
  const fullText = `${q.question} ${q.explanation} ${(q.options || []).join(' ')}`;

  // 1) localStorage JWT safe default check
  if (
    /localStorage/i.test(fullText) &&
    /JWT|토큰|인증/i.test(fullText) &&
    /가장 안전|안전하게 보관|권장 보관/i.test(fullText) &&
    q.correctIndex === 0 && q.type === 'ox'
  ) {
    errors.push(`${prefix} Insecure pattern detected: Recommending localStorage as safe storage for auth tokens.`);
  }

  // 2) Raw log paste check
  if (
    /에러 로그|스택 트레이스/i.test(fullText) &&
    /그대로|전부|확인 없이/i.test(fullText) &&
    /안전한 디버깅|바람직/i.test(fullText) &&
    q.correctIndex === 0 && q.type === 'ox'
  ) {
    errors.push(`${prefix} Insecure pattern detected: Recommending unsanitized error log sharing.`);
  }
});

// Category-specific validations
validCategories.forEach(catId => {
  const catQuestions = categoryMap.get(catId);
  if (catQuestions.length !== 10) {
    errors.push(`Category ${catId} has ${catQuestions.length} questions, expected 10`);
    return;
  }

  const oxList = catQuestions.filter(q => q.type === 'ox');
  const multiList = catQuestions.filter(q => q.type === 'multiple');

  if (oxList.length !== 5) {
    errors.push(`Category ${catId} has ${oxList.length} OX questions, expected 5`);
  }
  if (multiList.length !== 5) {
    errors.push(`Category ${catId} has ${multiList.length} Multiple Choice questions, expected 5`);
  }

  // Difficulty count check per category
  const diffCounts = { '하': 0, '중': 0, '상': 0 };
  catQuestions.forEach(q => {
    diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
  });
  if (diffCounts['하'] !== 3 || diffCounts['중'] !== 4 || diffCounts['상'] !== 3) {
    errors.push(`Category ${catId} difficulty distribution mismatch: 하 ${diffCounts['하']}, 중 ${diffCounts['중']}, 상 ${diffCounts['상']} (Expected 3, 4, 3)`);
  }

  // Category OX Odd/Even distribution check
  const isOddCategory = ['cat01', 'cat03', 'cat05', 'cat07', 'cat09'].includes(catId);
  const catO = oxList.filter(q => q.correctIndex === 0).length;
  const catX = oxList.filter(q => q.correctIndex === 1).length;

  if (isOddCategory) {
    if (catO !== 3 || catX !== 2) {
      errors.push(`Category ${catId} (Odd) OX mismatch: O=${catO}, X=${catX} (Expected 3 O, 2 X)`);
    }
  } else {
    if (catO !== 2 || catX !== 3) {
      errors.push(`Category ${catId} (Even) OX mismatch: O=${catO}, X=${catX} (Expected 2 O, 3 X)`);
    }
  }

  // Category Multiple Choice Distribution check
  const indices = multiList.map(q => q.correctIndex);
  const indexCounts = { 0: 0, 1: 0, 2: 0, 3: 0 };
  indices.forEach(idx => {
    if (indexCounts[idx] !== undefined) indexCounts[idx]++;
  });

  // Must use all 4 indices
  [0, 1, 2, 3].forEach(idx => {
    if (indexCounts[idx] < 1) {
      errors.push(`Category ${catId} multiple choice missing index ${idx} (Indices used: ${indices.join(', ')})`);
    }
  });

  // Expected duplicate index check
  const expectedDup = categoryExpectedDuplicateIndex[catId];
  if (indexCounts[expectedDup] !== 2) {
    errors.push(`Category ${catId} expected index ${expectedDup} to appear twice, got count ${indexCounts[expectedDup]} (Counts: 0:${indexCounts[0]}, 1:${indexCounts[1]}, 2:${indexCounts[2]}, 3:${indexCounts[3]})`);
  }
});

// Overall OX Distribution Check
if (totalOX_O_Count !== 25 || totalOX_X_Count !== 25) {
  errors.push(`Total OX distribution mismatch: O=${totalOX_O_Count}, X=${totalOX_X_Count} (Expected 25 O, 25 X)`);
}

// Overall Multiple Choice Distribution Check
if (
  multipleChoiceDistribution[0] !== 13 ||
  multipleChoiceDistribution[1] !== 13 ||
  multipleChoiceDistribution[2] !== 12 ||
  multipleChoiceDistribution[3] !== 12
) {
  errors.push(`Total Multiple Choice distribution mismatch: 0:${multipleChoiceDistribution[0]}, 1:${multipleChoiceDistribution[1]}, 2:${multipleChoiceDistribution[2]}, 3:${multipleChoiceDistribution[3]} (Expected 13, 13, 12, 12)`);
}

// Global Difficulty Check
if (
  difficultyDistribution['하'] !== 30 ||
  difficultyDistribution['중'] !== 40 ||
  difficultyDistribution['상'] !== 30
) {
  errors.push(`Global difficulty mismatch: 하=${difficultyDistribution['하']}, 중=${difficultyDistribution['중']}, 상=${difficultyDistribution['상']} (Expected 30, 40, 30)`);
}

// Jaccard similarity check for questions
function getTokens(str) {
  return new Set(str.toLowerCase().replace(/[^a-z0-9가-힣\s]/g, ' ').split(/\s+/).filter(t => t.length > 1));
}

function jaccard(setA, setB) {
  let intersection = 0;
  for (const t of setA) {
    if (setB.has(t)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

for (let i = 0; i < questions.length; i++) {
  const tokensA = getTokens(questions[i].question);
  for (let j = i + 1; j < questions.length; j++) {
    const tokensB = getTokens(questions[j].question);
    const sim = jaccard(tokensA, tokensB);
    if (sim > 0.8) {
      warnings.push(`High question similarity (${(sim * 100).toFixed(1)}%) between ${questions[i].id} and ${questions[j].id}`);
    }
  }
}

// Print Summary Report
console.log('--- Summary Statistics ---');
console.log(`Total Questions: ${questions.length} / 100`);
console.log(`Difficulty: 하 ${difficultyDistribution['하']}, 중 ${difficultyDistribution['중']}, 상 ${difficultyDistribution['상']}`);
console.log(`O/X Total: ${totalOXCount} (O: ${totalOX_O_Count}, X: ${totalOX_X_Count})`);
console.log(`Multiple Choice Total: ${totalMultipleCount} (Index 0: ${multipleChoiceDistribution[0]}, Index 1: ${multipleChoiceDistribution[1]}, Index 2: ${multipleChoiceDistribution[2]}, Index 3: ${multipleChoiceDistribution[3]})`);
console.log('--------------------------\n');

if (warnings.length > 0) {
  console.log(`⚠️ Warnings (${warnings.length}):`);
  warnings.forEach(w => console.log(`  - ${w}`));
  console.log('');
}

if (errors.length > 0) {
  console.error(`❌ Validation FAILED with ${errors.length} error(s):`);
  errors.forEach(err => console.error(`  - ${err}`));
  process.exit(1);
} else {
  console.log('✅ ALL VALIDATION CHECKS PASSED PERFECTLY (0 errors)!');
  process.exit(0);
}
