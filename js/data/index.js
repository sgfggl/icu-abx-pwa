import { BETA_LACTAMS } from './beta-lactams.js';
import { GRAM_POSITIVE } from './gram-positive.js';
import { GRAM_NEGATIVE } from './gram-negative.js';
import { OTHER_ABX } from './other-abx.js';
import { ANTIFUNGALS } from './antifungals.js';
import { ANTIVIRALS } from './antivirals.js';

export const CATEGORIES = [
  { id: 'all', label: '全部药品' },
  { id: 'carbapenem', label: '碳青霉烯' },
  { id: 'bl_bli', label: '酶抑制剂复方' },
  { id: 'cephalosporin', label: '头孢/单环类' },
  { id: 'gram_pos', label: '抗G+球菌' },
  { id: 'mdr_gn', label: '抗耐药G-菌' },
  { id: 'other_abx', label: '喹诺酮/其他' },
  { id: 'antifungal', label: '抗真菌药' },
  { id: 'antiviral', label: '抗病毒药' },
  { id: 'domestic', label: '国产特色/新药' }
];

export const RENAL_OPTIONS = [
  { key: 'normal', short: '肾功正常', label: 'CrCl > 50 mL/min' },
  { key: 'crcl_30_50', short: 'CrCl 30-50', label: 'CrCl 30–50 mL/min' },
  { key: 'crcl_10_30', short: 'CrCl 10-30', label: 'CrCl 10–30 mL/min' },
  { key: 'crcl_lt_10', short: 'CrCl <10', label: 'CrCl < 10 mL/min' },
  { key: 'ihd', short: '血透 IHD', label: '间歇性血液透析 (IHD)' },
  { key: 'crrt', short: 'CRRT', label: '连续性肾脏替代 (CRRT)' },
  { key: 'capd', short: '腹透', label: '腹膜透析 (CAPD)' },
  { key: 'arc', short: 'ARC 亢进', label: '肾功能亢进 (CrCl > 130)' }
];

export const HEPATIC_OPTIONS = [
  { key: 'normal', short: '肝功正常', label: '肝功能正常' },
  { key: 'cp_a', short: 'Child A', label: 'Child-Pugh A级 (5–6分)' },
  { key: 'cp_b', short: 'Child B', label: 'Child-Pugh B级 (7–9分)' },
  { key: 'cp_c', short: 'Child C', label: 'Child-Pugh C级 (10–15分)' }
];

export const ALL_DRUGS = [
  ...BETA_LACTAMS,
  ...GRAM_POSITIVE,
  ...GRAM_NEGATIVE,
  ...OTHER_ABX,
  ...ANTIFUNGALS,
  ...ANTIVIRALS
];

export function getDrugById(id) {
  return ALL_DRUGS.find((d) => d.id === id) || null;
}

export function crclToRenalKey(crcl) {
  if (crcl == null || Number.isNaN(crcl)) return 'normal';
  if (crcl > 130) return 'arc';
  if (crcl > 50) return 'normal';
  if (crcl >= 30) return 'crcl_30_50';
  if (crcl >= 10) return 'crcl_10_30';
  return 'crcl_lt_10';
}
