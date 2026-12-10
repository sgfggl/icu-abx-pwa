export const BETA_LACTAMS = [
  {
    id: 'meropenem',
    name: '美罗培南',
    englishName: 'Meropenem',
    pinyin: 'mlpn meiluopeinan mp meiping',
    brands: ['美平 (原研)', '倍能 / 海正美特 (国产)'],
    category: 'carbapenem',
    isDomesticFeatured: false,
    spectrum: ['ESBL肠杆菌', '铜绿假单胞菌', '鲍曼不动杆菌(部分)', '厌氧菌', 'CNS感染'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC ≥40%~100%)',
      elimination: '主要经肾小球滤过及肾小管分泌原形排泄 (~70%)',
      proteinBinding: '极低 (~2%)',
      csfPenetration: '脑膜炎时良好，可用于细菌性脑膜炎'
    },
    standardDosing: {
      nmpa: '常规 0.5–1 g q8h IV（静滴 15–30 min）；细菌性脑膜炎/囊性纤维化 2 g q8h。',
      guideline: '脓毒症/重症感染或高 MIC 菌株：建议 1–2 g q8h，延长输注 3 h（首剂可 30 min 负荷给药），以提高 %fT>MIC 达标率。',
      note: '国产与原研规格常见 0.5 g / 1.0 g 粉针，注意室温配置后稳定性（NS 中 3h 内稳定，GS 稳定性较差）。'
    },
    administration: '推荐生理盐水 (NS) 稀释；延长输注 (3 h) 时务必使用 NS，避免使用 5% GS（易降解）。',
    renal: {
      summary: '高度依赖肾功能排泄，CrCl ≤50 mL/min 需减量或延长间隔；CRRT 清除率高，重症切忌过度减量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '常规剂量：0.5–1 g q8h（脑膜炎 2 g q8h）', guideline: '重症/耐药菌：1–2 g q8h，延长输注 3 h' },
        { key: 'crcl_30_50', label: 'CrCl 26–50 mL/min', level: 'caution', nmpa: '推荐单次剂量（0.5–1 g）q12h', guideline: '重症感染早期（前 24–48 h）可维持 1 g q8h，后续视肾功调整为 1 g q12h（延长输注 3 h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–25 mL/min', level: 'caution', nmpa: '1/2 推荐单次剂量（0.5 g）q12h', guideline: '重症可 0.5 g q8h 或 1 g q12h（延长输注 3 h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '1/2 推荐单次剂量（0.5 g）q24h', guideline: '重症/脑膜炎需适当提高（如 0.5–1 g q24h），密切监测神经毒性' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '0.5 g q24h，透析日应于透析后给药', guideline: '约 50% 可被血透清除，透析日务必在透析结束后给药或追加 0.5 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无明确 CRRT 推荐剂量', guideline: '废液流量 20–25 mL/kg/h：1 g q8–12h（延长输注 3 h）；高流量 (≥30 mL/kg/h) 或重症高 MIC：1 g q8h（延长输注 3 h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.5 g q24h', guideline: '腹膜炎时可腹腔给药或静脉 0.5–1 g q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '易出现亚治疗浓度！建议 1–2 g q8h 延长输注 3 h 或持续输注（负荷 1 g 后 3–6 g/24h）' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（监测转氨酶即可）' }
      ]
    },
    special: {
      tdm: '重症/CRRT/ARC 患者如有条件可监测谷浓度，目标 fCmin ≥ 1–4 × MIC。',
      adverseEffects: '癫痫发作风险低于亚胺培南（但重度肾损过量仍可诱发）；腹泻、皮疹、转氨酶轻度升高。',
      interactions: '⚠️ 严禁与丙戊酸钠合用（可使丙戊酸血药浓度骤降 60%–90%，诱发癫痫大发作）。'
    },
    references: [
      'NMPA 注射用美罗培南说明书（美平）',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)',
      'Sanford Guide 热病抗微生物治疗指南 (第53/54版)',
      'Surviving Sepsis Campaign 脓毒症指南 (2021)'
    ]
  },
  {
    id: 'imipenem-cilastatin',
    name: '亚胺培南西司他丁',
    englishName: 'Imipenem / Cilastatin',
    pinyin: 'yapnxstd yananpeinan tn taineng',
    brands: ['泰能 (原研)', '齐佩 / 瑞斯林 (国产)'],
    category: 'carbapenem',
    isDomesticFeatured: false,
    spectrum: ['ESBL肠杆菌', '铜绿假单胞菌', '粪肠球菌(有活性)', '厌氧菌'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC ≥40%)',
      elimination: '约 70% 经肾排泄（西司他丁抑制肾脱氢肽酶 I）',
      proteinBinding: '亚胺培南 ~20%，西司他丁 ~40%',
      csfPenetration: '不推荐用于中枢神经系统感染（癫痫风险高）'
    },
    standardDosing: {
      nmpa: '常规 0.5 g q6h 或 0.5 g q8h IV（按亚胺培南计）；重症耐药菌最高 1 g q6h（不超过 4 g/日）。',
      guideline: '对铜绿假单胞菌或重症感染：0.5 g q6h 或 1 g q8h；因水溶液稳定性差，不推荐超长时间持续输注，可延长至 1–2 h（室温稳定限度内）。',
      note: '单次剂量 ≤0.5 g 静滴 20–30 min；>0.5 g 静滴 40–60 min。'
    },
    administration: '用 NS 稀释；若滴速过快易引起恶心呕吐。严禁用于脑膜炎。',
    renal: {
      summary: '肾功能减退时西司他丁及代谢物蓄积，显著增加癫痫发作风险！CrCl <70 即需关注，CrCl <15 除非 48h 内透析否则不建议使用。',
      tiers: [
        { key: 'normal', label: 'CrCl > 60 mL/min', level: 'safe', nmpa: '0.5 g q6h 或 0.5 g q8h（重症 1 g q8h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–59 mL/min', level: 'caution', nmpa: '0.5 g q8h（中度感染 0.25 g q6h）', guideline: '重症铜绿/耐药菌可用 0.5 g q6h，但需密切观察中枢神经症状' },
        { key: 'crcl_10_30', label: 'CrCl 15–29 mL/min', level: 'caution', nmpa: '0.25 g q6h 或 0.5 g q12h', guideline: 'CrCl <20 时癫痫风险显著上升，可考虑换用美罗培南' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min', level: 'danger', nmpa: '说明书：除非 48 h 内行血液透析，否则不应使用！', guideline: '非透析终末期肾病尽量避免使用，首选美罗培南替代' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '0.25–0.5 g q12h，血透结束后立即给药，之后每 12h 一次', guideline: '高癫痫风险人群（如脑卒中史）建议换药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '0.5 g q6–8h（废液流量 20–25 mL/kg/h 常用 0.5 g q8h，高流量可 0.5 g q6h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.25 g q12h', guideline: '注意西司他丁蓄积风险' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '可增至 1 g q6–8h（最大日剂量 4 g）' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '⚠️ 碳青霉烯中癫痫诱发风险最高（尤其肾损、高龄、既往脑部病变者）；胃肠道反应（恶心呕吐与滴速相关）。',
      interactions: '⚠️ 禁忌与丙戊酸钠合用；与更昔洛韦合用增加癫痫发作风险。'
    },
    references: [
      'NMPA 注射用亚胺培南西司他丁钠说明书（泰能）',
      'Sanford Guide 热病 (第54版)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'biapenem',
    name: '比阿培南',
    englishName: 'Biapenem',
    pinyin: 'bapn biapeinan ax anxin',
    brands: ['安信 / 嘉诺欣 / 天册 (国产主流)', 'Omegacin (日本原研)'],
    category: 'carbapenem',
    isDomesticFeatured: true,
    spectrum: ['ESBL肠杆菌', '铜绿假单胞菌', '厌氧菌', '革兰阳性球菌(部分)'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '对肾脱氢肽酶 I 稳定，约 60% 经肾原形排泄',
      proteinBinding: '极低 (~3.7%)',
      csfPenetration: '中枢毒性低，但脑脊液渗透有限，一般不首选于脑膜炎'
    },
    standardDosing: {
      nmpa: '常规 0.3 g q12h IV（静滴 30–60 min）；重症/难治性感染可增至 0.6 g q12h 或 0.3 g q6h（每日最大 1.2 g）。',
      guideline: '国内 ICU 重症感染常采用 0.3 g q6h 或 0.6 g q8–12h，延长输注 2–3 h 可显著改善 %fT>MIC。',
      note: '无需配伍西司他丁，肾毒性及癫痫风险均低于亚胺培南，国内住院及 ICU 广泛使用。'
    },
    administration: '推荐 100 mL NS 或 5% GS 溶解后 30–60 min 静滴；国产常见 0.3 g/支。',
    renal: {
      summary: '经肾排泄为主，CrCl <50 mL/min 需减量或延长给药间隔。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '0.3 g q12h（重症 0.3 g q6h 或 0.6 g q12h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '酌情减量或延长间隔', guideline: '参考日本及国内专家建议：0.3 g q12h' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '需减量并延长给药间隔', guideline: '0.3 g q12–24h（或 0.15 g q12h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '严重肾损慎用，减量延长间隔', guideline: '0.3 g q24h（或 0.15 g q24h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '血透可清除约 40%–50%', guideline: '0.3 g q24h，透析日于透析后给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: 'CRRT 清除显著，重症常用 0.3 g q8–12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.3 g q24h（参考重度肾损）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '建议 0.3 g q6h 或 0.6 g q8h 延长输注' }
      ]
    },
    hepatic: {
      summary: '肝功能不全一般无需调整剂量，重度肝损监测肝酶。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝功能' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '谨慎使用，监测肝酶变化' }
      ]
    },
    special: {
      adverseEffects: '神经毒性（癫痫）发生率极低；偶见皮疹、肝酶升高、嗜酸性粒细胞增多。',
      interactions: '⚠️ 禁忌与丙戊酸钠合用（显著降低丙戊酸血药浓度）。'
    },
    references: [
      'NMPA 注射用比阿培南说明书',
      '日本化学疗法学会比阿培南临床用药参考',
      '中国碳青霉烯类抗菌药物临床应用专家共识'
    ]
  },
  {
    id: 'ertapenem',
    name: '厄他培南',
    englishName: 'Ertapenem',
    pinyin: 'etpn etapeinan ywz yiwanzhi',
    brands: ['怡万之 (原研)', '国产仿制药'],
    category: 'carbapenem',
    isDomesticFeatured: false,
    spectrum: ['ESBL肠杆菌', '厌氧菌', '肺炎链球菌', '❌ 无铜绿/鲍曼活性'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '约 80% 经肾排泄（原形及代谢物），10% 经粪便',
      proteinBinding: '极高 (85%–95%)，低白蛋白血症时游离药物清除加快！',
      csfPenetration: '极低，不用于中枢感染'
    },
    standardDosing: {
      nmpa: '1 g q24h IV（静滴 30 min）或 IM。',
      guideline: '⚠️ ICU 重度低白蛋白血症（Alb < 20–25 g/L）患者游离药物半衰期显著缩短，常规 1 g q24h 可能谷浓度不足，重症脓毒症更建议选美罗培南。',
      note: '无抗铜绿假单胞菌和不动杆菌活性，适合社区获得性或产 ESBL 肠杆菌的降阶梯治疗。'
    },
    administration: '必须用 NS 稀释，不可使用含葡萄糖的稀释液！',
    renal: {
      summary: 'CrCl ≤30 mL/min 需减半至 0.5 g q24h；血透患者需注意透析后补充。',
      tiers: [
        { key: 'normal', label: 'CrCl > 30 mL/min', level: 'safe', nmpa: '1 g q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '1 g q24h（>30 无需减量）' },
        { key: 'crcl_10_30', label: 'CrCl ≤ 30 mL/min', level: 'caution', nmpa: '0.5 g q24h' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '0.5 g q24h' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '0.5 g q24h；若给药在透析前 6 h 内，透析后需追加 150 mg', guideline: '若安排在透析后给药，则无需追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '0.5–1 g q24h（蛋白结合率高，CRRT 清除受白蛋白水平影响大，低白蛋白重症建议 1 g q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.5 g q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '1 g q24h', guideline: '合并低白蛋白血症时易达标不足，建议改用美罗培南' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（注意低白蛋白对游离浓度的影响）' }
      ]
    },
    special: {
      adverseEffects: '腹泻、静脉炎、肾损蓄积可致神经毒性/意识障碍或癫痫。',
      interactions: '⚠️ 禁忌与丙戊酸钠合用。'
    },
    references: [
      'NMPA 注射用厄他培南钠说明书（怡万之）',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'piperacillin-tazobactam',
    name: '哌拉西林他唑巴坦',
    englishName: 'Piperacillin / Tazobactam',
    pinyin: 'plxltzbt pailaxilintazuobatan tzx tezhixing',
    brands: ['特治星 (原研 8:1)', '邦达 / 仙特明 (国产 8:1)'],
    category: 'bl_bli',
    isDomesticFeatured: false,
    spectrum: ['铜绿假单胞菌', '肠杆菌科(产ESBL重症慎单用)', '厌氧菌', '粪肠球菌(有活性)'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC ≥50%~100%)',
      elimination: '双药均主要经肾小球滤过和肾小管分泌排泄（哌拉西林 68%、他唑巴坦 80%）',
      proteinBinding: '~30%',
      csfPenetration: '较低，不推荐用于脑膜炎'
    },
    standardDosing: {
      nmpa: '常规 4.5 g q8h IV（静滴 30 min）；院内肺炎 (HAP/VAP) 或粒缺发热 4.5 g q6h。',
      guideline: 'ICU 脓毒症/铜绿感染：首剂 4.5 g 30 min 负荷输注后，4.5 g q6–8h 延长输注 3–4 h（或持续输注）。',
      note: '配比统一为 8:1（4.5 g = 哌拉西林 4 g + 他唑巴坦 0.5 g）。注意每 4.5 g 含钠约 216 mg (9.4 mEq)。'
    },
    administration: 'NS 或 5% GS 均可稀释；❌ 严禁与乳酸林格氏液配伍；与氨基糖苷类必须分开管路输注（否则体外失活）。',
    renal: {
      summary: 'CrCl ≤40 mL/min 需减量；⚠️ 与万古霉素联用显著增加急性肾损伤 (AKI) 风险，ICU 需高度警惕！',
      tiers: [
        { key: 'normal', label: 'CrCl > 40 mL/min', level: 'safe', nmpa: '4.5 g q8h（HAP/重症 4.5 g q6h）', guideline: '重症建议 4.5 g q6–8h 延长输注 3–4 h' },
        { key: 'crcl_30_50', label: 'CrCl 20–40 mL/min', level: 'caution', nmpa: '常规 2.25 g q6h；院内肺炎 3.375 g q6h', guideline: '重症早期 24–48 h 可维持全量，后续 3.375 g q6h 或 4.5 g q8h（延长输注）' },
        { key: 'crcl_10_30', label: 'CrCl < 20 mL/min', level: 'caution', nmpa: '常规 2.25 g q8h；院内肺炎 2.25 g q6h', guideline: '延长输注 3–4 h 可减少峰浓度神经毒性' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '2.25 g q8h（HAP 2.25 g q6h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '2.25 g q8–12h，每次血透结束后追加 0.75 g', guideline: '约 30%–40% 被血透清除' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '废液流量 20–25 mL/kg/h：4.5 g q8h（或 3.375 g q6h）延长输注 3 h；高流量/耐药菌：4.5 g q6h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '2.25 g q8–12h（HAP 2.25 g q8h）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '4.5 g q6h 延长输注 4 h 或持续输注 18 g/24h' }
      ]
    },
    hepatic: {
      summary: '肝硬化患者无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（注意钠负荷及腹水情况）' }
      ]
    },
    special: {
      adverseEffects: '⚠️ 与万古霉素联用 AKI 风险显著升高（建议有条件换用头孢吡肟或美罗培南）；低钾血症、血小板减少、高钠负荷。',
      interactions: '与甲氨蝶呤合用降低其清除；与氨基糖苷类禁止同管路混合。'
    },
    references: [
      'NMPA 注射用哌拉西林钠他唑巴坦钠说明书（特治星）',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)',
      'IDSA / Sanford Guide (第54版)'
    ]
  },
  {
    id: 'cefoperazone-sulbactam',
    name: '头孢哌酮舒巴坦',
    englishName: 'Cefoperazone / Sulbactam',
    pinyin: 'tbptsbt toubaopaitongshubatansps shupushen',
    brands: ['舒普深 (原研 1:1)', '铃兰欣 / 凯斯 / 瑞普欣 (国产 1:1 或 2:1)'],
    category: 'bl_bli',
    isDomesticFeatured: true,
    spectrum: ['铜绿假单胞菌', '鲍曼不动杆菌(依赖舒巴坦)', '产ESBL肠杆菌', '厌氧菌'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '头孢哌酮主要经胆汁排泄 (~75%)，肾排泄 ~25%；舒巴坦主要经肾排泄 (~75%–85%)！',
      proteinBinding: '头孢哌酮 82%–93%，舒巴坦 ~38%',
      csfPenetration: '较低，不首选于脑膜炎'
    },
    standardDosing: {
      nmpa: '【1:1 制剂】常规 2–4 g/日，分 q12h 静滴；重症可达 8 g/日（头孢哌酮 4 g + 舒巴坦 4 g）。【2:1 制剂】常规 1.5–3 g q12h；重症 3 g q8h（头孢哌酮 6 g + 舒巴坦 3 g）。',
      guideline: '⚠️ 抗碳青霉烯耐药鲍曼不动杆菌 (CRAB)：指南强调按舒巴坦剂量计算，每日需舒巴坦 ≥6–9 g（单靠复方易导致头孢哌酮超量/出血风险，必要时联合单方舒巴坦或改用 1:1 规格）。',
      note: '🔥 国产极易混淆点：务必核对医院规格是 1:1（如 1g/2g 支）还是 2:1（如 1.5g/3g 支）！两者舒巴坦含量差一倍！'
    },
    administration: 'NS 或 5% GS 均可稀释；静滴 30–60 min。用药期间及停药后 5 天内严禁饮酒及含乙醇制剂（双硫仑样反应）。',
    renal: {
      summary: '头孢哌酮几乎不需因肾损减量，但【舒巴坦】高度依赖肾排泄！CrCl <30 必须限制舒巴坦日剂量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 30 mL/min', level: 'safe', nmpa: '按常规剂量（1:1 常用 2 g q8–12h；2:1 常用 3 g q8–12h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（CrCl >30 舒巴坦排泄尚可）' },
        { key: 'crcl_10_30', label: 'CrCl 15–30 mL/min', level: 'caution', nmpa: '舒巴坦每次不超过 1 g，q12h（日最大舒巴坦 2 g）；若需补充头孢哌酮可单用头孢哌酮' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min', level: 'caution', nmpa: '舒巴坦每次不超过 0.5 g，q12h（日最大舒巴坦 1 g）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '舒巴坦可被血透清除，给药应安排在血透结束后；舒巴坦日剂量限 1 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '舒巴坦可被 CRRT 有效清除，头孢哌酮清除极少：1:1 制剂常用 2–3 g q8–12h（2:1 制剂 3 g q8–12h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl <15，舒巴坦每日不超过 1 g' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '舒巴坦清除加快，重症建议 q6–8h 给药或延长输注' }
      ]
    },
    hepatic: {
      summary: '⚠️ 头孢哌酮主要经胆道排泄！严重胆道梗阻或重度肝病时半衰期延长 2–4 倍，头孢哌酮日剂量不得超过 4 g。',
      dualOrganWarning: '🚨 肝肾功能同时受损：头孢哌酮（胆道）与舒巴坦（肾脏）两条排泄通路均受阻！头孢哌酮每日不得超过 2 g，且必须监测血药浓度及凝血功能（PT/INR）！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '一般无需调整，监测凝血功能' },
        { key: 'cp_b', label: 'Child-Pugh B 级 / 胆道梗阻', level: 'caution', nmpa: '头孢哌酮日剂量不超过 4 g，密切监测 PT/INR（预防维生素 K 缺乏出血）' },
        { key: 'cp_c', label: 'Child-Pugh C 级 / 严重肝损', level: 'danger', nmpa: '头孢哌酮日剂量严格限 ≤4 g（若合并肾损则 ≤2 g）；高出血风险，建议预防性补充维生素 K1 或换药' }
      ]
    },
    special: {
      adverseEffects: '⚠️ 凝血功能障碍/低凝血酶原血症（含 N-甲基四唑硫甲基侧链，ICU 禁食/营养不良/肝肾损患者极易出现 INR 飙升和出血，注意监测并补充 Vit K1）；双硫仑样反应。',
      interactions: '与抗凝药（华法林、肝素）合用出血风险大增；与乙醇发生严重双硫仑反应。'
    },
    references: [
      'NMPA 注射用头孢哌酮钠舒巴坦钠说明书（舒普深 1:1 及国产 2:1）',
      '中国鲍曼不动杆菌感染诊治与防控专家共识',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'ceftazidime-avibactam',
    name: '头孢他啶阿维巴坦',
    englishName: 'Ceftazidime / Avibactam',
    pinyin: 'tbtdawbt toubaotadingaweibatan sft sifutuo',
    brands: ['思福妥 (原研)', '齐鲁/正大天晴等 (国产仿制)'],
    category: 'bl_bli',
    isDomesticFeatured: false,
    spectrum: ['产KPC/OXA-48碳青霉烯耐药肠杆菌(CRE)', 'MDR铜绿假单胞菌', '❌ 对金属酶(NDM)无效(需联用氨曲南)'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC 及 %fT>CT)',
      elimination: '双药均 >80% 经肾原形排泄',
      proteinBinding: '极低 (<10%)',
      csfPenetration: '脑膜炎时有一定穿透，临床有挽救性成功案例'
    },
    standardDosing: {
      nmpa: '2.5 g (头孢他啶 2 g + 阿维巴坦 0.5 g) q8h IV，静滴 2 h。',
      guideline: 'IDSA / 中国 CRE 指南：对产金属酶 (NDM) CRE，推荐头孢他啶阿维巴坦 2.5 g q8h 联合氨曲南 2 g q8h（同时间窗输注）。',
      note: '务必按要求静滴 2 h（不可快速静推）。'
    },
    administration: 'NS / 5% GS 稀释后持续静滴 2 h；联合氨曲南时建议 Y 型管或双通道同步输注 2 h。',
    renal: {
      summary: '高度依赖肾脏清除，CrCl ≤50 mL/min 需严格减量；⚠️ 早期急性肾损伤 (AKI) 若 48h 内肾功迅速恢复，切忌过早过度减量导致治疗失败！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '2.5 g q8h（静滴 2 h）' },
        { key: 'crcl_30_50', label: 'CrCl 31–50 mL/min', level: 'caution', nmpa: '1.25 g q8h（静滴 2 h）', guideline: '注意：一过性 AKI 在前 24–48 h 充分补液后常迅速恢复，指南提醒密切复查 CrCl 及时恢复全量，防止欠剂量' },
        { key: 'crcl_10_30', label: 'CrCl 16–30 mL/min', level: 'caution', nmpa: '0.94 g q12h（静滴 2 h）' },
        { key: 'crcl_lt_10', label: 'CrCl 6–15 / ≤5 mL/min', level: 'caution', nmpa: 'CrCl 6–15：0.94 g q24h；CrCl ≤5：0.94 g q48h（均静滴 2 h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '0.94 g q48h，血透日应于血透结束后给药', guideline: '双药均可被血透清除约 50%' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 2023 中国 CRRT 共识及国际研究：CRRT 清除率高！推荐 1.25 g q8h 至 2.5 g q8h（高流量/重症 CRE 倾向 2.5 g q8–12h，静滴 2 h），切勿按 CrCl <15 减量！' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl 6–15：0.94 g q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '2.5 g q8h', guideline: '建议延长输注 3–4 h 或持续输注以防达标不足' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '腹泻、恶心、肝酶轻度升高；肾损过量可致头孢他啶神经毒性（脑病、肌阵挛、癫痫）。',
      interactions: '避免与丙磺舒合用（抑制阿维巴坦肾小管分泌）。'
    },
    references: [
      'NMPA 注射用头孢他啶阿维巴坦钠说明书（思福妥）',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'piperacillin-sulbactam',
    name: '哌拉西林舒巴坦',
    englishName: 'Piperacillin / Sulbactam',
    pinyin: 'plxlsbt pailaxilinshubatansbt',
    brands: ['新瑞普欣 / 瑞普欣 / 丽珠 (中国国产特有复方 4:1)'],
    category: 'bl_bli',
    isDomesticFeatured: true,
    spectrum: ['铜绿假单胞菌', '肠杆菌科', '鲍曼不动杆菌(含舒巴坦)', '厌氧菌'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '双药均主要经肾排泄（哌拉西林 ~68%，舒巴坦 ~75%）',
      proteinBinding: '~30%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【4:1 复方，常见 2.5 g/支 = 哌拉西林 2 g + 舒巴坦 0.5 g】常规 2.5–5 g q12h IV；重症感染 5 g q8h（每日最大 15–20 g，舒巴坦 ≤4 g/日）。',
      guideline: '国内 ICU 经验性抗 G- 菌重症感染常采用 5 g q8h（静滴 30–60 min 或延长至 3 h）。',
      note: '为中国本土特有的 4:1 复方制剂，国外指南无收录，肾损调整可同时参考哌拉西林与舒巴坦的肾排泄特征。'
    },
    administration: 'NS 或 5% GS 稀释后静滴 30–60 min；勿与氨基糖苷类同瓶混合。',
    renal: {
      summary: '双成分均经肾排泄，CrCl <40 mL/min 需延长间隔或减量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 40 mL/min', level: 'safe', nmpa: '常规 2.5–5 g q12h；重症 5 g q8h' },
        { key: 'crcl_30_50', label: 'CrCl 20–40 mL/min', level: 'caution', nmpa: '2.5 g q6–8h（或 5 g q12h）' },
        { key: 'crcl_10_30', label: 'CrCl < 20 mL/min', level: 'caution', nmpa: '2.5 g q8–12h（舒巴坦日剂量建议 ≤2 g）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '2.5 g q12h（舒巴坦日剂量 ≤1 g）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '2.5 g q12h，每次血透后追加 1.25 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '参考哌拉西林他唑巴坦及舒巴坦 CRRT 清除特性：重症常用 5 g q8–12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '2.5 g q12h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '5 g q6–8h 延长输注' }
      ]
    },
    hepatic: {
      summary: '肝功能不全一般无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（注意钠负荷）' }
      ]
    },
    special: {
      adverseEffects: '青霉素类过敏反应（用药前需皮试）、腹泻、低钾血症、与万古霉素联用注意监测肾功能。',
      interactions: '与氨基糖苷类分开输注；与丙磺舒合用延长半衰期。'
    },
    references: [
      'NMPA 注射用哌拉西林钠舒巴坦钠说明书',
      '国家抗微生物治疗指南 (第3版)'
    ]
  },
  {
    id: 'mezlocillin-sulbactam',
    name: '美洛西林舒巴坦',
    englishName: 'Mezlocillin / Sulbactam',
    pinyin: 'mlxlsbt meiluoxilinshubatansbt',
    brands: ['凯韦可 / 帅先 / 力扬 (中国国产特有复方 4:1)'],
    category: 'bl_bli',
    isDomesticFeatured: true,
    spectrum: ['肠杆菌科', '肠球菌', '厌氧菌', '铜绿假单胞菌(活性弱于哌拉西林)'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '美洛西林经肾 (~60%) 及胆汁 (~20%) 双通道排泄；舒巴坦经肾 (~75%) 排泄',
      proteinBinding: '美洛西林 ~30%，舒巴坦 ~38%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【4:1 复方，常见 1.25 g / 2.5 g / 3.75 g】常规 2.5–3.75 g q8–12h IV（静滴 30–45 min）；重症可用 3.75 g q6–8h。',
      guideline: '适合轻中度腹腔、胆道（胆汁浓度高）及院内非耐药 G- 菌感染；重症铜绿感染优先选哌拉西林他唑巴坦或头孢他啶。',
      note: '中国国内广泛使用的 4:1 国产复方，青霉素过敏者禁用，用药前需做青霉素皮试。'
    },
    administration: 'NS 或 5% GS 稀释后静滴 30–45 min。',
    renal: {
      summary: 'CrCl <30 mL/min 需延长给药间隔并限制舒巴坦总量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 30 mL/min', level: 'safe', nmpa: '2.5–3.75 g q8–12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '常规剂量即可' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '2.5–3.75 g q12h（舒巴坦 ≤2 g/日）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '2.5 g q12–24h（舒巴坦 ≤1 g/日）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '2.5 g q12–24h，透析后追加 1.25 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '参考同类酰脲青霉素复方：2.5–3.75 g q8–12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '2.5 g q12h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '可 q6–8h 给药' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；严重肝损合并肾损时需减量。',
      dualOrganWarning: '合并严重肝损及肾损时，美洛西林清除显著减慢，建议减量至常规的 50%。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '一般无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '谨慎使用，若伴肾损需减半' }
      ]
    },
    special: {
      adverseEffects: '青霉素过敏反应、低钾血症、大剂量可影响血小板聚集。',
      interactions: '与氨基糖苷类禁止同瓶混合。'
    },
    references: [
      'NMPA 注射用美洛西林钠舒巴坦钠说明书',
      '国家抗微生物治疗指南 (第3版)'
    ]
  },
  {
    id: 'ceftriaxone',
    name: '头孢曲松',
    englishName: 'Ceftriaxone',
    pinyin: 'tbqs toubaoqusong lsf luoshifen',
    brands: ['罗氏芬 (原研)', '国产仿制药'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    spectrum: ['肺炎链球菌', '非ESBL肠杆菌', '脑膜炎奈瑟菌', '流感嗜血杆菌', '❌ 无铜绿活性'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '肾脏 (33%–67%) 与胆汁 (33%–67%) 均衡双通道排泄',
      proteinBinding: '极高 (85%–95%)，低白蛋白时游离分数升高',
      csfPenetration: '脑膜炎时良好，细菌性脑膜炎一线用药'
    },
    standardDosing: {
      nmpa: '常规 1–2 g q24h IV；细菌性脑膜炎/感染性心内膜炎 2 g q12h（最大 4 g/日）。',
      guideline: '重症脓毒症合并重度低白蛋白血症时，2 g q24h 或 1 g q12h 更易维持谷浓度达标。'
    },
    administration: '❌ 严禁与含钙溶液（如乳酸林格氏液、复方氯化钠、肠外营养液含钙剂）同一通路输注或混合（易产生致命性头孢曲松-钙沉淀）！',
    renal: {
      summary: '双通道代偿排泄，单纯肾功能不全（包括血透/CRRT）一般无需减量！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '1–2 g q24h（脑膜炎 2 g q12h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整（单纯肾损日剂量 ≤2 g 时无需调整）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '单纯肾损无需调整（日剂量建议 ≤2 g）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '1–2 g q24h（无需减量）', guideline: '合并低白蛋白重症脑膜炎仍可 2 g q12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '常规 2 g q24h', guideline: '合并低白蛋白血症时建议 2 g q12h 或 1 g q12h' }
      ]
    },
    hepatic: {
      summary: '单纯肝功能不全通常无需调整；但肝肾同时严重受损时需限高 ≤2 g/日。',
      dualOrganWarning: '🚨 严重肝肾功能同时受损：两条排泄通道均受阻，每日剂量严禁超过 2 g！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '单纯肝损无需调整；注意胆道假性结石风险' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '单纯肝损一般无需调整；若伴肾损则日剂量 ≤2 g' }
      ]
    },
    special: {
      adverseEffects: '胆囊假性结石/胆泥淤积（大剂量/禁食患者常见，停药可逆）、高胆红素血症新生儿禁用（核黄疸风险）。',
      interactions: '❌ 严禁与含钙静脉液配伍（乳酸林格氏液等）。'
    },
    references: [
      'NMPA 注射用头孢曲松钠说明书（罗氏芬）',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'ceftazidime',
    name: '头孢他啶',
    englishName: 'Ceftazidime',
    pinyin: 'tbtd toubaotading fdx fudaxin',
    brands: ['复达欣 (原研)', '国产仿制药'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    spectrum: ['铜绿假单胞菌(强效)', '非ESBL肠杆菌', '脑脊液穿透佳', '❌ 对G+球菌及厌氧菌极弱'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '约 80%–90% 经肾小球滤过原形排泄',
      proteinBinding: '极低 (<10%)',
      csfPenetration: '良好，可用于铜绿假单胞菌脑膜炎'
    },
    standardDosing: {
      nmpa: '常规 1–2 g q8h IV；铜绿重症/脑膜炎/粒缺发热 2 g q8h。',
      guideline: '重症铜绿感染推荐 2 g q8h 延长输注 3 h（或首剂 2 g 后持续输注 6 g/24h）。'
    },
    administration: 'NS 或 5% GS 稀释，静滴 30 min 或延长至 3 h。',
    renal: {
      summary: '几乎完全经肾排泄，CrCl ≤50 mL/min 必须减量，蓄积易致神经毒性/脑病。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '2 g q8h（中度感染 1 g q8h）' },
        { key: 'crcl_30_50', label: 'CrCl 31–50 mL/min', level: 'caution', nmpa: '1 g q12h', guideline: '重症铜绿感染可用 2 g q12h' },
        { key: 'crcl_10_30', label: 'CrCl 16–30 mL/min', level: 'caution', nmpa: '1 g q24h', guideline: '重症可用 1 g q12h 或 2 g q24h' },
        { key: 'crcl_lt_10', label: 'CrCl ≤ 15 mL/min', level: 'caution', nmpa: 'CrCl 6–15：0.5 g q24h；CrCl ≤5：0.5 g q48h', guideline: '重症负荷 1 g 后 0.5–1 g q24h' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '负荷 1 g，之后每次血透结束后给药 1 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: 'CRRT 清除显著：常用 1–2 g q8–12h（重症铜绿建议 2 g q8–12h 延长输注）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '负荷 1 g，之后 0.5 g q24h（腹膜炎可腹腔给药）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '2 g q8h 延长输注 3 h 或持续输注 6 g/24h' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '⚠️ 肾损蓄积可致头孢菌素脑病、意识模糊、肌阵挛、非惊厥性癫痫持续状态 (NCSE)。',
      interactions: '避免与氨基糖苷类同瓶混合。'
    },
    references: [
      'NMPA 注射用头孢他啶说明书（复达欣）',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'cefepime',
    name: '头孢吡肟',
    englishName: 'Cefepime',
    pinyin: 'tbbw toubaobiwo msp masiping',
    brands: ['马斯平 (原研)', '国产仿制药'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    spectrum: ['铜绿假单胞菌', '产AmpC肠杆菌(阴沟/产气肠杆菌)', 'MSSA/链球菌', '❌ 无厌氧菌活性'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '约 85% 经肾原形排泄',
      proteinBinding: '~20%',
      csfPenetration: '良好，可用于铜绿/肠杆菌脑膜炎'
    },
    standardDosing: {
      nmpa: '常规 1–2 g q12h IV；重症铜绿/粒缺发热/HAP 2 g q8h。',
      guideline: '与万古霉素联用时 AKI 风险显著低于哌拉西林他唑巴坦，是 ICU 经验性覆盖铜绿+MRSA 的优选 β-内酰胺之一；重症可延长输注 3 h。'
    },
    administration: 'NS 或 5% GS 稀释，静滴 30 min（重症延长至 3 h）。',
    renal: {
      summary: '🚨 ICU 高度警示：肾功能不全时极易蓄积诱发【头孢吡肟神经毒性/脑病/NCSE】！CrCl ≤60 必须严格减量！',
      tiers: [
        { key: 'normal', label: 'CrCl > 60 mL/min', level: 'safe', nmpa: '2 g q8h（中度感染 1–2 g q12h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–60 mL/min', level: 'caution', nmpa: '重症 2 g q12h（中度感染 1–2 g q24h）' },
        { key: 'crcl_10_30', label: 'CrCl 11–29 mL/min', level: 'caution', nmpa: '重症 2 g q24h（中度感染 1 g q24h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 11 mL/min', level: 'danger', nmpa: '重症 1 g q24h（中度感染 0.5 g q24h）；高度警惕脑病/肌阵挛！' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '首剂 1 g，之后 0.5–1 g q24h（血透日透析结束后给药；或每次血透后 1–2 g）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '废液流量 20–25 mL/kg/h：1–2 g q12h（重症耐药菌 2 g q8–12h，密切监测意识状态，防脑病！）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '1–2 g q48h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '2 g q8h', guideline: '延长输注 3 h 提高达标率' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      tdm: '若可测谷浓度，建议 fCmin < 20 mg/L（>20–35 mg/L 神经毒性风险陡增）。',
      adverseEffects: '🚨 头孢吡肟相关神经毒性 (Cefepime-induced neurotoxicity)：表现为意识模糊、谵妄、失语、肌阵挛、非惊厥性癫痫持续状态 (NCSE)，ICU 肾损患者不明原因意识障碍务必首先排查！停药后多可逆。',
      interactions: '与氨基糖苷类分开管路输注。'
    },
    references: [
      'NMPA 注射用盐酸头孢吡肟说明书（马斯平）',
      'FDA 头孢吡肟肾损神经毒性安全警示',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'aztreonam',
    name: '氨曲南',
    englishName: 'Aztreonam',
    pinyin: 'aqn anqunan',
    brands: ['君刻单 (原研)', '国产仿制药'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    spectrum: ['仅覆盖需氧G-杆菌(含铜绿)', '耐受金属β-内酰胺酶(NDM)', '❌ 无G+及厌氧菌活性'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '约 60%–70% 经肾原形排泄',
      proteinBinding: '~56%',
      csfPenetration: '脑膜炎时有一定穿透'
    },
    standardDosing: {
      nmpa: '常规 1–2 g q8–12h IV；危重感染/铜绿感染 2 g q6–8h（最大 8 g/日）。',
      guideline: '🔥 重症产金属酶 (NDM) CRE 治疗核心：氨曲南 2 g q8h + 头孢他啶阿维巴坦 2.5 g q8h（同步静滴 2 h）。青霉素严重过敏者的安全替代选择（与头孢他啶侧链相同需注意）。'
    },
    administration: 'NS 或 5% GS 稀释，静滴 30–60 min（联用 CAZ-AVI 时同步静滴 2 h）。',
    renal: {
      summary: '主要经肾排泄，CrCl ≤30 mL/min 需减半。',
      tiers: [
        { key: 'normal', label: 'CrCl > 30 mL/min', level: 'safe', nmpa: '1–2 g q8h（重症 2 g q6–8h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: 'CrCl >30 常规剂量即可' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '首剂全量（1–2 g），随后减半（0.5–1 g q8h 或 1 g q12h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '首剂全量（1–2 g），随后减为常规单次量的 1/4（0.5 g q8–12h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '按 CrCl <10 维持，每次血透结束后追加首剂量的 1/8（约 0.25 g）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '重症常用 1–2 g q8–12h（联用 CAZ-AVI 治 NDM-CRE 时建议 2 g q8–12h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '同 CrCl <10' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '2 g q6–8h 延长输注' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；严重肝硬化伴肾损时酌情减量 20%–25%。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '一般无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '重度酒精性肝硬化等长期用药可考虑减量 20%–25%' }
      ]
    },
    special: {
      adverseEffects: '与青霉素几乎无交叉过敏，但与头孢他啶共享 R1 侧链（对头孢他啶严重过敏者慎用）；偶见肝酶升高。',
      interactions: '极少。'
    },
    references: [
      'NMPA 注射用氨曲南说明书',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  },
  {
    id: 'sulbactam-durlobactam',
    name: '舒巴坦/度洛巴坦',
    englishName: 'Sulbactam / Durlobactam (SUL-DUR)',
    pinyin: 'sbtdlbt shubatanduluobatan dyl dingyoule xacduro',
    brands: ['鼎优乐 / Xacduro (再鼎医药，2024中国获批新药)'],
    category: 'bl_bli',
    isDomesticFeatured: true,
    spectrum: ['CRAB (耐碳青霉烯鲍曼不动杆菌 HAP/VAP 一线首选!)', '专一覆盖鲍曼不动杆菌复合群', '❌ 不覆盖铜绿/肠杆菌/G+菌(混合感染需联用碳青霉烯)'],
    pkpd: {
      type: '时间依赖性（舒巴坦靶向鲍曼 PBP1/3，度洛巴坦强效抑制 OXA 类碳青霉烯酶）',
      elimination: '双药均主要经肾小球滤过原形排泄 (>75%–80%)',
      proteinBinding: '舒巴坦 ~38%，度洛巴坦 ~10%',
      csfPenetration: '临床数据有限，主要用于鲍曼 HAP/VAP'
    },
    standardDosing: {
      nmpa: '【每套含舒巴坦 1 g + 度洛巴坦 1 g】CrCl 45–129 mL/min：2 g (1g/1g) q6h IV，静滴 3 h。',
      guideline: '🔥 2024 IDSA CRAB 指南将【舒巴坦/度洛巴坦 + 碳青霉烯（亚胺培南或美罗培南）】列为 CRAB 感染的首选一线方案！注意：CRAB 常合并其他革兰阴性菌感染，联用碳青霉烯既覆盖混合菌群又具协同作用。',
      note: '🔥 必须严格静滴 3 小时！且肾功能亢进 (CrCl ≥130) 需缩短间隔至 q4h！'
    },
    administration: '复溶后稀释于 NS 100 mL 中，严格静滴 3 h（不可快速滴注）。',
    renal: {
      summary: '高度经肾排泄，CrCl <45 mL/min 需按阶梯延长给药间隔；CrCl ≥130 (ARC) 必须加密至 q4h！',
      tiers: [
        { key: 'normal', label: 'CrCl 45–129 mL/min', level: 'safe', nmpa: '1 g / 1 g q6h（静滴 3 h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–44 mL/min', level: 'caution', nmpa: '1 g / 1 g q8h（静滴 3 h）' },
        { key: 'crcl_10_30', label: 'CrCl 15–29 mL/min', level: 'caution', nmpa: '1 g / 1 g q12h（静滴 3 h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min', level: 'caution', nmpa: '首 3 剂 1 g / 1 g q12h，随后 1 g / 1 g q24h（静滴 3 h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '按 CrCl <15 给药（首 3 剂 q12h 后 q24h），血透日务必于【透析结束后】给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书提示 CRRT 需根据废液流量调整', guideline: '🔥 参考 FDA/NMPA 药代模型及 ICU 共识：CVVH 常用 1 g / 1 g q8h；CVVHD/CVVHDF 常用 1 g / 1 g q6–8h（静滴 3 h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '缺乏充分数据，参考 CrCl <15（q24h）' },
        { key: 'arc', label: '肾功能亢进 (CrCl ≥ 130)', level: 'caution', nmpa: '🔥 说明书明确要求加量：1 g / 1 g q4h（静滴 3 h）！' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '总体安全性远优于多黏菌素（肾毒性显著降低）；常见肝酶轻度升高、低钾血症、贫血、腹泻。',
      interactions: '⚠️ 避免与 OAT1 抑制剂（如丙磺舒）合用（会升高舒巴坦浓度）。'
    },
    references: [
      'NMPA 注射用舒巴坦钠/注射用度洛巴坦钠说明书（鼎优乐，2024）',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      'FDA Xacduro Prescribing Information'
    ]
  },
  {
    id: 'ceftolozane-tazobactam',
    name: '头孢洛扎/他唑巴坦',
    englishName: 'Ceftolozane / Tazobactam',
    pinyin: 'tblztzbt toubaoluozhatazuobatan zba zhuobeian zerbaxa',
    brands: ['卓倍安 / Zerbaxa (默沙东，中国获批)'],
    category: 'bl_bli',
    isDomesticFeatured: false,
    spectrum: ['DTR-PA (难治性耐药铜绿假单胞菌一线首选!)', '产ESBL肠杆菌', '❌ 对碳青霉烯酶(KPC/NDM)及CRAB无效!'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC)',
      elimination: '头孢洛扎 >95% 经肾原形排泄，他唑巴坦 >80% 经肾排泄',
      proteinBinding: '头孢洛扎 ~20%，他唑巴坦 ~30%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【复杂腹腔/尿路感染】1.5 g (1g/0.5g) q8h IV（静滴 1 h）；【院内肺炎 HAP/VAP】必须加倍至 3 g (2g/1g) q8h IV（静滴 1 h）！',
      guideline: '🔥 IDSA 指南：难治性耐药铜绿假单胞菌 (DTR-PA) 肺炎及血流感染的首选一线药！ICU 治疗肺炎务必用 **3 g q8h**（1.5 g q8h 肺泡浓度不足易失败）；危重可延长输注至 3 h。'
    },
    administration: 'NS 或 5% GS 100 mL 稀释，静滴 1 h（重症铜绿可延长至 3 h）。',
    renal: {
      summary: '高度经肾排泄，CrCl ≤50 mL/min 需按适应症（HAP/VAP 为常规的 2 倍剂量！）分别严格减量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: 'HAP/VAP：3 g q8h；腹腔/尿路：1.5 g q8h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: 'HAP/VAP：1.5 g q8h；腹腔/尿路：0.75 g q8h' },
        { key: 'crcl_10_30', label: 'CrCl 15–29 mL/min', level: 'caution', nmpa: 'HAP/VAP：0.75 g q8h；腹腔/尿路：0.375 g q8h' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min (非透析)', level: 'danger', nmpa: '缺乏非透析终末期肾病推荐剂量，慎用或参照血透/换药' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: 'HAP/VAP：负荷 2.25 g，随后 0.45 g q8h；腹腔/尿路：负荷 0.75 g，随后 0.15 g q8h（血透日于透析后尽快给药）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识 & 国际 PK 研究：CRRT 清除显著！HAP/VAP 重症铜绿推荐 1.5–3 g q8h（至少 1.5 g q8h，高流量可用 3 g q8h 延长输注 3 h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '缺乏数据，慎用' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: 'HAP/VAP 用 3 g q8h', guideline: '强烈建议 3 g q8h 延长输注 3 h 以防铜绿欠剂量' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '腹泻、恶心、肝酶轻度升高、发热、低钾血症；肾损过量注意神经毒性。',
      interactions: '极少。'
    },
    references: [
      'NMPA 注射用头孢洛扎他唑巴坦钠说明书（卓倍安）',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'cefiderocol',
    name: '头孢地尔',
    englishName: 'Cefiderocol',
    pinyin: 'tbde toubaodier fetroja',
    brands: ['Fetroja / Fetcroja (盐野义，新型铁载体头孢，海南乐城/港澳药械通可及)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    spectrum: ['产金属酶(NDM/VIM/IMP)与KPC/OXA-48 CRE', 'DTR-PA(耐药铜绿)', 'CRAB(鲍曼)', '嗜麦芽窄食单胞菌', '❌ 无G+及厌氧菌活性'],
    pkpd: {
      type: '时间依赖性 (%fT>MIC，通过细菌铁转运通道主动“特洛伊木马”入菌)',
      elimination: '约 90% 经肾原形排泄',
      proteinBinding: '40%–60%',
      csfPenetration: '脑膜炎时有一定穿透，临床有挽救性成功案例'
    },
    standardDosing: {
      nmpa: '【FDA/EMA 说明书】CrCl 60–119 mL/min：2 g q8h IV，必须严格静滴 3 h！',
      guideline: '🔥 2024 IDSA 指南：对产金属酶 (NDM) CRE、DTR-PA 和嗜麦芽窄食单胞菌的一线/核心挽救方案；对 CRAB 建议联合其他活性药（单药在 CREDIBLE-CR 研究中 CRAB 死亡率信号提示需谨慎）。',
      note: '🔥 极其独特的肾功分级：CrCl ≥120 (ARC) 必须加量至 **2 g q6h**；CrCl <60 才开始减量！'
    },
    administration: 'NS 或 5% GS 100 mL 稀释，必须严格静滴 3 h。',
    renal: {
      summary: '严格按 CrCl 调整（含 ARC 加密至 q6h 及明确 CRRT 废液流量推荐）。',
      tiers: [
        { key: 'normal', label: 'CrCl 60–119 mL/min', level: 'safe', nmpa: '2 g q8h（静滴 3 h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–59 mL/min', level: 'caution', nmpa: '1.5 g q8h（静滴 3 h）' },
        { key: 'crcl_10_30', label: 'CrCl 15–29 mL/min', level: 'caution', nmpa: '1 g q8h（静滴 3 h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min', level: 'caution', nmpa: '0.75 g q12h（静滴 3 h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '0.75 g q12h（静滴 3 h），血透可清除约 60%，血透日务必于透析后尽快给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '🔥 说明书明确给出 CRRT 剂量：CVVH 用 1.5 g q12h；CVVHD/CVVHDF 废液 ≤2 L/h 用 1.5 g q12h，2.1–3 L/h 用 2 g q12h，3.1–4 L/h 用 1.5 g q8h，≥4.1 L/h 用 2 g q8h（均静滴 3 h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl <15：0.75 g q12h' },
        { key: 'arc', label: '肾功能亢进 (CrCl ≥ 120)', level: 'caution', nmpa: '🔥 说明书明确加量：2 g q6h（静滴 3 h）！' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '腹泻、肝酶升高、低钾血症、输液反应；偶见尿液试纸法假阳性（不影响临床）。',
      interactions: '极少。'
    },
    references: [
      'FDA Fetroja / EMA Fetcroja 官方说明书',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  },
  {
    id: 'aztreonam-avibactam',
    name: '氨曲南/阿维巴坦',
    englishName: 'Aztreonam / Avibactam',
    pinyin: 'aqnawbt anqunanaweibatan emblaveo',
    brands: ['Emblaveo (辉瑞，2024 EMA/2025 FDA获批，国内推进中)'],
    category: 'bl_bli',
    isDomesticFeatured: false,
    spectrum: ['产金属酶(NDM/VIM/IMP)与KPC/OXA-48 全谱CRE (一线突破新药!)', '嗜麦芽窄食单胞菌(部分)', '❌ 无G+及厌氧菌活性，对CRAB无效'],
    pkpd: {
      type: '时间依赖性（单药合剂替代“头孢他啶阿维巴坦 + 氨曲南”双药拼装！）',
      elimination: '双药均主要经肾原形排泄',
      proteinBinding: '氨曲南 ~56%，阿维巴坦 ~8%',
      csfPenetration: '临床数据积累中'
    },
    standardDosing: {
      nmpa: '【EMA/FDA 说明书】必须先给负荷剂量：2 g / 0.67 g (总 2.67 g) IV（静滴 3 h），随后维持 1.5 g / 0.5 g (总 2 g) q6h IV（静滴 3 h）。',
      guideline: '🔥 2024 欧美获批的全新固定复方，专门解决产金属酶 (NDM) CRE 治疗难题；国内尚未全面铺开前，临床常以【头孢他啶阿维巴坦 2.5 g q8h + 氨曲南 2 g q8h】替代。'
    },
    administration: 'NS 或 5% GS 稀释，负荷及维持均严格静滴 3 h。',
    renal: {
      summary: '经肾排泄，CrCl ≤50 mL/min 需按阶梯下调负荷与维持剂量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '负荷 2g/0.67g，随后 1.5g/0.5g q6h（静滴 3 h）' },
        { key: 'crcl_30_50', label: 'CrCl 31–50 mL/min', level: 'caution', nmpa: '负荷 2g/0.67g，随后 0.75g/0.25g q6h（静滴 3 h）' },
        { key: 'crcl_10_30', label: 'CrCl 16–30 mL/min', level: 'caution', nmpa: '负荷 1.35g/0.45g，随后 0.675g/0.225g q8h（静滴 3 h）' },
        { key: 'crcl_lt_10', label: 'CrCl ≤ 15 mL/min', level: 'caution', nmpa: '负荷 1g/0.33g，随后 0.675g/0.225g q12h（静滴 3 h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '同 CrCl ≤15，血透日务必于透析结束后给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书暂无明确 CRRT 推荐', guideline: '参考氨曲南及阿维巴坦 CRRT 清除率：重症 NDM-CRE 预计需 0.75g/0.25g q6h 至 1.5g/0.5g q8h（静滴 3 h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl ≤15' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '常规负荷 + 1.5g/0.5g q6h（静滴 3 h）' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量，但用药期间需监测转氨酶。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '无需减量，密切监测转氨酶' }
      ]
    },
    special: {
      adverseEffects: '转氨酶升高（较常见，注意监测肝功）、贫血、腹泻、低钾血症。',
      interactions: '避免与丙磺舒合用。'
    },
    references: [
      'EMA Emblaveo / FDA Aztreonam-Avibactam 官方说明书 (2024/2025)',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  }
];
