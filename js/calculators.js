/**
 * Bedside Renal & Hepatic Clinical Calculators
 * Defaults tailored for Chinese hospitals (SCr in μmol/L, optional mg/dL toggle)
 */

export function calcIdealBodyWeight(sex, heightCm) {
  if (!heightCm || heightCm < 100) return null;
  const inches = heightCm / 2.54;
  const over60 = Math.max(0, inches - 60);
  const base = sex === 'female' ? 45.5 : 50.0;
  return Number((base + 2.3 * over60).toFixed(1));
}

export function calcAdjustedBodyWeight(actualKg, ibwKg) {
  if (!actualKg || !ibwKg) return null;
  if (actualKg <= ibwKg) return actualKg;
  return Number((ibwKg + 0.4 * (actualKg - ibwKg)).toFixed(1));
}

/**
 * Cockcroft-Gault Creatinine Clearance (mL/min)
 * @param {object} params
 * @param {'male'|'female'} params.sex
 * @param {number} params.age
 * @param {number} params.weightKg
 * @param {number} params.scr
 * @param {'umol'|'mgdl'} params.scrUnit
 * @param {number|null} params.heightCm
 */
export function calcCockcroftGault({ sex, age, weightKg, scr, scrUnit, heightCm }) {
  if (!age || !weightKg || !scr || age <= 0 || weightKg <= 0 || scr <= 0) return null;

  const scrMgDl = scrUnit === 'umol' ? scr / 88.4 : scr;
  const ibw = calcIdealBodyWeight(sex, heightCm);
  const adjBw = ibw ? calcAdjustedBodyWeight(weightKg, ibw) : null;

  // Clinical weight selection rule for CrCl:
  // If actual < IBW -> use actual; if actual > 1.25 * IBW -> use AdjBW; else use IBW or actual
  let dosingWeight = weightKg;
  let weightBasis = '实际体重 (ABW)';
  if (ibw) {
    if (weightKg < ibw) {
      dosingWeight = weightKg;
      weightBasis = '实际体重 (低于理想体重)';
    } else if (weightKg > ibw * 1.25) {
      dosingWeight = adjBw;
      weightBasis = '调整体重 (AdjBW，肥胖患者推荐)';
    } else {
      dosingWeight = ibw;
      weightBasis = '理想体重 (IBW)';
    }
  }

  const sexFactor = sex === 'female' ? 0.85 : 1.0;
  const crcl = ((140 - age) * dosingWeight * sexFactor) / (72 * scrMgDl);
  const crclActual = ((140 - age) * weightKg * sexFactor) / (72 * scrMgDl);

  return {
    crcl: Number(crcl.toFixed(1)),
    crclActual: Number(crclActual.toFixed(1)),
    ibw,
    adjBw,
    dosingWeight,
    weightBasis,
    scrMgDl: Number(scrMgDl.toFixed(2))
  };
}

/**
 * CKD-EPI 2021 (Race-free) eGFR (mL/min/1.73m²)
 */
export function calcCkdEpi2021({ sex, age, scr, scrUnit }) {
  if (!age || !scr || age <= 0 || scr <= 0) return null;
  const scrMgDl = scrUnit === 'umol' ? scr / 88.4 : scr;
  const kappa = sex === 'female' ? 0.7 : 0.9;
  const alpha = sex === 'female' ? -0.241 : -0.302;
  const sexMult = sex === 'female' ? 1.012 : 1.0;

  const ratio = scrMgDl / kappa;
  const egfr =
    142 *
    Math.pow(Math.min(ratio, 1), alpha) *
    Math.pow(Math.max(ratio, 1), -1.2) *
    Math.pow(0.9938, age) *
    sexMult;

  return Number(egfr.toFixed(1));
}

/**
 * Child-Pugh Score & Class
 * Each param is 1, 2, or 3 points
 */
export function calcChildPugh({ bilirubin, albumin, inr, ascites, encephalopathy }) {
  const score =
    Number(bilirubin) +
    Number(albumin) +
    Number(inr) +
    Number(ascites) +
    Number(encephalopathy);

  let grade = 'A';
  let hepaticKey = 'cp_a';
  let desc = '轻度肝功能损害 (5–6分)';
  if (score >= 7 && score <= 9) {
    grade = 'B';
    hepaticKey = 'cp_b';
    desc = '中度肝功能损害 (7–9分)';
  } else if (score >= 10) {
    grade = 'C';
    hepaticKey = 'cp_c';
    desc = '重度肝功能损害 (10–15分)';
  }

  return { score, grade, hepaticKey, desc };
}
