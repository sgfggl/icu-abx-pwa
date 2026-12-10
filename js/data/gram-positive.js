export const GRAM_POSITIVE = [
  {
    id: 'vancomycin',
    name: '万古霉素',
    englishName: 'Vancomycin',
    pinyin: 'wgms wangumeisu wkx wenkexin',
    brands: ['稳可信 (原研)', '来可信 / 凡克欣 (国产)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    spectrum: ['MRSA', '耐甲氧西林凝固酶阴性葡萄球菌', '氨苄西林耐药肠球菌', '艰难梭菌(仅口服)'],
    pkpd: {
      type: '浓度+时间依赖性 (核心靶值 AUC/MIC 400–600)',
      elimination: '>80%–90% 经肾小球滤过原形排泄',
      proteinBinding: '~50%–55%',
      csfPenetration: '脑膜炎时有一定穿透，需维持高谷浓度/AUC'
    },
    standardDosing: {
      nmpa: '常规 1 g q12h 或 0.5 g q6h IV（按实际体重 15 mg/kg q12h），静滴 ≥60 min（滴速 ≤10–15 mg/min）。',
      guideline: '🔥 2020 ASHP/IDSA 及中国万古霉素 TDM 指南：重症 MRSA 感染首剂给予负荷剂量 25–30 mg/kg（按实际体重，单次上限 3 g，静滴 ≥2 h）；维持 15–20 mg/kg q8–12h，随后依据 TDM（AUC/MIC 400–600 或谷浓度 10–20 mg/L）个体化调整。',
      note: '肾功能不全患者【首剂负荷剂量】通常不减量，仅调整后续维持剂量与间隔！'
    },
    administration: '稀释后终浓度 ≤5 mg/mL（中心静脉可 ≤10 mg/mL）；滴速过快易致“红人综合征”（组胺释放，非真过敏，减慢滴速即可）。',
    renal: {
      summary: '高度依赖肾排泄且本身具肾毒性！CrCl <50 需延长间隔并依赖 TDM 滴定；首剂负荷通常不减。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '1 g q12h（或 15 mg/kg q12h）', guideline: '重症负荷 25–30 mg/kg，维持 15–20 mg/kg q8–12h，第 4 剂前查 TDM' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '15 mg/kg q12–24h，根据血药浓度调整', guideline: '负荷 25 mg/kg，维持 15 mg/kg q12–24h，务必在 24–48 h 查谷浓度' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '15 mg/kg q24–48h，按 TDM 给药', guideline: '负荷 20–25 mg/kg，24 h 后查随机/谷浓度，待浓度 <15–20 mg/L 时再给下一剂' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '按 TDM 脉冲式给药（约每 3–7 天 1 次）', guideline: '负荷 20–25 mg/kg，后续完全依据血药浓度（<15 mg/L 时追加 15 mg/kg）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '高通量透析膜可清除约 30%–50%', guideline: '负荷 20–25 mg/kg，之后每次血透后追加 500–1000 mg（或 7.5–10 mg/kg），透析前查谷浓度维持 15–20 mg/L' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：负荷 25–30 mg/kg，维持 7.5–10 mg/kg q12h（或 15 mg/kg q24h），24 h 后查 TDM 滴定至谷浓度 10–20 mg/L（AUC 400–600）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '负荷 15–20 mg/kg，之后每 4–7 天或按血药浓度给药（腹膜炎可腹腔给药）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '常规 q12h 极易谷浓度不达标！建议 15 mg/kg q8h 或持续输注（负荷 25 mg/kg 后 30–40 mg/kg/24h）并尽早查 TDM' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（注意肝硬化患者常伴肌酐低估肾损，建议结合 TDM）' }
      ]
    },
    special: {
      tdm: '🔥 核心目标：AUC0–24/MIC 400–600 mg·h/L（重症 MRSA）；若仅测谷浓度，一般感染 10–15 mg/L，重症/脑膜炎/心内膜炎 15–20 mg/L（>20 mg/L 肾毒性骤增）。',
      obesity: '按实际体重计算剂量，单次负荷 ≤3 g，单次维持一般 ≤2 g，尽早 TDM。',
      adverseEffects: '急性肾损伤 (AKI)、耳毒性、红人综合征、中性粒细胞减少/血小板减少、DRESS 综合征。',
      interactions: '⚠️ 尽量避免与哌拉西林他唑巴坦、氨基糖苷类、多黏菌素、两性霉素 B、大剂量袢利尿剂联用（肾毒性叠加）。'
    },
    references: [
      'NMPA 注射用盐酸万古霉素说明书（稳可信）',
      '中国万古霉素治疗药物监测指南 (2020 更新版)',
      'ASHP/IDSA 万古霉素 TDM 共识指南 (2020)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'teicoplanin',
    name: '替考拉宁',
    englishName: 'Teicoplanin',
    pinyin: 'tkln tikaolaning tgs tageshi',
    brands: ['他格适 (原研)', '加立信 / 替考拉宁 (国产)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    spectrum: ['MRSA', '凝固酶阴性葡萄球菌', '链球菌', '肠球菌(部分VanB型敏感)'],
    pkpd: {
      type: 'AUC/MIC 依赖性（半衰期极长 70–100 h，必须给足负荷剂量！）',
      elimination: '主要经肾小球滤过原形排泄 (>80%)',
      proteinBinding: '极高 (90%–95%)，低白蛋白血症影响游离浓度',
      csfPenetration: '极差，❌ 不用于中枢神经系统感染'
    },
    standardDosing: {
      nmpa: '常规感染：负荷 400 mg (6 mg/kg) q12h × 3 次，随后 400 mg (6 mg/kg) q24h。骨关节/心内膜炎/重症：负荷 800 mg (12 mg/kg) q12h × 3–5 次，随后 800 mg (12 mg/kg) q24h。',
      guideline: '🔥 ICU 重症 MRSA 肺炎/血流感染：必须高负荷（12 mg/kg q12h × 3–5 剂），否则前 3 天血药浓度严重不达标！维持 12 mg/kg q24h。',
      note: '肾毒性显著低于万古霉素，无“红人综合征”，是肾功能不全/老年 MRSA 患者的常用替代。'
    },
    administration: '可 30 min 静滴或缓慢静推；溶解时切忌剧烈摇晃（易产生大量泡沫，若起泡需静置 15 min）。',
    renal: {
      summary: '🔥 极其重要：无论肾功多差，【前 3 天的负荷剂量均无需减量】！第 4 天起根据 CrCl 调整维持剂量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 80 mL/min', level: 'safe', nmpa: '负荷后常规 6 mg/kg q24h（重症 12 mg/kg q24h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–80 mL/min', level: 'caution', nmpa: '前 3 天正常负荷；第 4 天起减半（原剂量 q48h，或半量 q24h）' },
        { key: 'crcl_10_30', label: 'CrCl < 30 mL/min', level: 'caution', nmpa: '前 3 天正常负荷；第 4 天起减为原剂量的 1/3（原剂量 q72h，或 1/3 量 q24h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '前 3 天正常负荷；第 4 天起原剂量 q72h 或 1/3 量 q24h' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '不被血液透析清除！前 3 天正常负荷，第 4 天起 1/3 维持量 q24h 或原量 q72h，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '蛋白结合率高，CRRT 清除有限：前 3 天正常负荷（12 mg/kg q12h × 3–5 剂），维持 6–12 mg/kg q24–48h（低白蛋白/高流量倾向 q24h，建议 TDM）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '同 CrCl <30；腹膜炎可腹腔给药' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '无特殊说明', guideline: '采用高剂量方案（12 mg/kg q12h × 5 次负荷，随后 12 mg/kg q24h）' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（低白蛋白血症可能增加游离药物清除）' }
      ]
    },
    special: {
      tdm: '一般感染谷浓度 ≥15 mg/L；重症 MRSA/心内膜炎/骨髓炎谷浓度 20–30 mg/L（避免 >60 mg/L）。',
      adverseEffects: '皮疹、药物热、血小板减少、转氨酶升高；肾毒性及耳毒性明显低于万古霉素。',
      interactions: '与氨基糖苷类合用仍需注意监测肾功和听力。'
    },
    references: [
      'NMPA 注射用替考拉宁说明书（他格适）',
      '中国替考拉宁临床应用剂量专家共识 (2022)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'linezolid',
    name: '利奈唑胺',
    englishName: 'Linezolid',
    pinyin: 'lnza linaizuoan sw siwo',
    brands: ['斯沃 (原研)', '正大天晴/豪森等 (国产)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    spectrum: ['MRSA (肺组织穿透极佳)', 'VRE (耐万古霉素肠球菌)', '奴卡菌', '耐药结核'],
    pkpd: {
      type: '时间+浓度依赖性 (%fT>MIC >85%，AUC/MIC 80–120)',
      elimination: '非酶氧化代谢为主 (~65%)，约 30% 经肾原形排泄',
      proteinBinding: '~31%',
      csfPenetration: '极佳 (~70%)，肺泡上皮衬液浓度极高'
    },
    standardDosing: {
      nmpa: '600 mg q12h IV（静滴 30–120 min）或 PO（口服生物利用度 ~100%，可无缝序贯）。',
      guideline: 'MRSA 院内肺炎 (HAP/VAP) 一线首选之一；肾功能不全时虽说明书无需减量，但 ICU 真实世界研究证实 CrCl <30–50 血小板减少风险显著增加！'
    },
    administration: '原液避光静滴 30–120 min，无需额外稀释；不可在同一管路中加入其他药物。',
    renal: {
      summary: '说明书标注肾损无需调整，但【两种主要代谢物在肾损时蓄积】，CrCl <30–50 时血小板减少风险剧增！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '600 mg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '说明书：无需调整剂量（600 mg q12h）', guideline: '⚠️ 临床预警：血小板减少风险增加 2–3 倍！每周至少复查 2 次血常规，疗程 >7 天有条件查 TDM（谷浓度目标 2–8 mg/L），若谷浓度 >8 mg/L 可减至 300 mg q12h 或换用康替唑胺' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '说明书：无需调整，但代谢产物蓄积增加', guideline: '高出血/血小板减少风险，强烈建议监测血小板或 TDM；可考虑减量至 300 mg q12h（需 TDM 支持）或换药' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '说明书：无需调整，代谢物蓄积 7–8 倍', guideline: '慎用长疗程，密切监测 PLT 及血乳酸' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '约 30% 被血透清除，建议于血透结束后给药（600 mg q12h）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '600 mg q12h', guideline: 'CRRT 可部分清除原药及代谢物，常规 600 mg q12h，仍需密切监测 PLT（必要时 TDM）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '600 mg q12h，密切监测血常规' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '600 mg q12h', guideline: '重症脓毒症/ARC 时部分患者可能谷浓度偏低，有条件可监测 TDM' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝硬化 (Child-Pugh C) 清除减慢，血小板减少及乳酸酸中毒风险显著升高！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '600 mg q12h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '说明书无需调整', guideline: '肝硬化患者基线 PLT 偏低，用药后骨髓抑制风险显著增高，密切监测' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '缺乏充分数据，权衡利弊慎用', guideline: '⚠️ 重度肝损时利奈唑胺清除明显下降，极易发生严重血小板减少及高乳酸血症，建议 TDM 指导减量或换药' }
      ]
    },
    special: {
      tdm: '推荐谷浓度 2–8 mg/L（>8–10 mg/L 血小板减少发生率极高）。',
      adverseEffects: '⚠️ 骨髓抑制（血小板减少最常见，多在用药 >10–14 天或肾损/肝损时提前出现）、乳酸酸中毒（线粒体毒性）、周围/视神经病变（长疗程 >28 天）。',
      interactions: '⚠️ 弱单胺氧化酶抑制剂 (MAOI)：与 SSRI/SNRI、去甲肾上腺素/多巴胺/肾上腺素合用有【5-羟色胺综合征】及血压骤升风险（ICU 联用血管活性药时需密切监测血压及神经症状）。'
    },
    references: [
      'NMPA 利奈唑胺葡萄糖注射液说明书（斯沃）',
      '中国恶唑烷酮类抗菌药物临床应用专家共识',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'contezolid',
    name: '康替唑胺',
    englishName: 'Contezolid',
    pinyin: 'ktza kangtizuoan yxt youxitai',
    brands: ['优喜泰 (中国原研 1类新药，盟科药业)'],
    category: 'gram_pos',
    isDomesticFeatured: true,
    spectrum: ['MRSA', '耐药链球菌', '肠球菌(含VRE体外活性)', '骨髓抑制风险显著低于利奈唑胺'],
    pkpd: {
      type: 'AUC/MIC 依赖性',
      elimination: '主要经肝脏非 CYP 途径（FMO5 酶）代谢，肾原形排泄 <2%',
      proteinBinding: '~90%',
      csfPenetration: '临床数据有限，目前国内获批为口服片剂（注：静脉前药康替唑胺磷酸钠临床推进中）'
    },
    standardDosing: {
      nmpa: '800 mg (2片) q12h PO，餐中或餐后 30 min 内服用（进食显著提高吸收！），疗程通常 7–14 天。',
      guideline: '🔥 国内 ICU/血液科/老年科对【血小板减少高危、肾功能不全或不能耐受利奈唑胺骨髓抑制/MAOI 相互作用】的胃肠功能尚可患者，常作为利奈唑胺的优选替代或序贯口服方案。',
      note: '中国自主研发的新一代恶唑烷酮，MAOI 活性及骨髓抑制毒性大幅降低；ICU 鼻饲/经口给药需注意与肠内营养同服以保证生物利用度。'
    },
    administration: '口服 800 mg q12h，必须随餐或餐后 30 min 内服用（空腹吸收明显下降）。',
    renal: {
      summary: '几乎不经肾原形排泄 (<2%)，轻至重度肾功能不全均无需调整剂量！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '800 mg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（800 mg q12h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整（800 mg q12h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '终末期肾病/透析患者数据有限，慎用并监测血常规' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '缺乏充分透析数据，蛋白结合率高预计不易被清除，谨慎使用' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '缺乏 CRRT 临床数据，监测疗效与血常规' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '缺乏充分数据，谨慎使用' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整（非肾脏消除为主）' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝损 (Child-Pugh C) 缺乏数据，慎用。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '800 mg q12h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '说明书：轻至中度肝损无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏重度肝损研究数据，慎用并密切监测肝功与血常规' }
      ]
    },
    special: {
      adverseEffects: '总体耐受性显著优于利奈唑胺，血小板减少发生率极低；偶见轻度胃肠道反应、转氨酶升高。',
      interactions: '对 MAO 抑制极弱，与 5-羟色胺能药物及血管活性药相互作用风险远低于利奈唑胺；非 CYP450 底物，药物相互作用少。'
    },
    references: [
      'NMPA 康替唑胺片说明书（优喜泰）',
      '中国恶唑烷酮类抗菌药物临床应用专家共识'
    ]
  },
  {
    id: 'daptomycin',
    name: '达托霉素',
    englishName: 'Daptomycin',
    pinyin: 'dtms datuomeisu kbx kebixin',
    brands: ['克必信 (原研)', '华东医药/恒瑞等 (国产)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    spectrum: ['MRSA血流感染/右侧心内膜炎', 'VRE', '复杂皮肤软组织感染', '❌ 绝对不能用于肺炎(被肺表面活性物质灭活)!'],
    pkpd: {
      type: '浓度依赖性 (Cmax/MIC, AUC/MIC)',
      elimination: '约 78% 经肾排泄（其中 ~54% 为原形）',
      proteinBinding: '极高 (~90%–93%)',
      csfPenetration: '极低，不用于中枢感染'
    },
    standardDosing: {
      nmpa: '复杂皮肤软组织感染 4 mg/kg q24h IV；金葡菌血流感染/右侧心内膜炎 6 mg/kg q24h IV。',
      guideline: '🔥 IDSA 指南：重症 MRSA 血流感染/感染性心内膜炎推荐高剂量 8–10 mg/kg q24h；VRE 血流感染推荐 8–12 mg/kg q24h（按实际体重；极度肥胖可考虑调整体重）。',
      note: '🚨 严禁用于肺部感染（肺泡表面活性物质可将其完全灭活）！'
    },
    administration: '只能用 NS 稀释（❌ 不可用含葡萄糖溶液！），静滴 30 min（或 2 min 静推）。',
    renal: {
      summary: 'CrCl <30 mL/min 需将给药间隔延长至 q48h；CRRT 清除显著，需保持 q24h 或 q48h 视流量而定。',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 30 mL/min', level: 'safe', nmpa: '4–6 mg/kg q24h', guideline: '重症 MRSA/VRE 血流感染 8–10 mg/kg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（保持 q24h）' },
        { key: 'crcl_10_30', label: 'CrCl < 30 mL/min', level: 'caution', nmpa: '4–6 mg/kg q48h', guideline: '重症 MRSA 血流感染可用 8–10 mg/kg q48h，每周监测 CK' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '4–6 mg/kg q48h' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '4–6 mg/kg q48h（血透日于透析结束后给药）', guideline: '每周三次血透间隔 72h 时，透析后可给较高剂量（如 6–9 mg/kg）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：CRRT 清除达托霉素显著！推荐 6–8 mg/kg q24h（低流量 <20 mL/kg/h 可考虑 q48h），每周至少查 2 次 CK 防肌溶解' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '4–6 mg/kg q48h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '按高剂量 8–10 mg/kg q24h' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝损缺乏数据。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏充分数据，谨慎使用并监测 CK' }
      ]
    },
    special: {
      adverseEffects: '⚠️ 肌酸激酶 (CK) 升高与横纹肌溶解（用药前及每周监测 CK，肾损或联用他汀时更勤）；嗜酸性粒细胞性肺炎（罕见但严重）。',
      interactions: '尽量暂停他汀类降脂药（降低肌病/横纹肌溶解风险）。'
    },
    references: [
      'NMPA 注射用达托霉素说明书（克必信）',
      'IDSA MRSA 感染诊治指南',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'norvancomycin',
    name: '去甲万古霉素',
    englishName: 'Norvancomycin',
    pinyin: 'qjwgms qujiawangumeisu wjs wanjunsu',
    brands: ['万迅 / 华北制药 (中国自主研发糖肽类)'],
    category: 'gram_pos',
    isDomesticFeatured: true,
    spectrum: ['MRSA', '凝固酶阴性葡萄球菌', '肠球菌', '抗菌谱与万古霉素基本一致'],
    pkpd: {
      type: 'AUC/MIC 依赖性（分子结构比万古霉素少一个甲基）',
      elimination: '主要经肾小球滤过原形排泄 (>80%)',
      proteinBinding: '~45%–55%',
      csfPenetration: '脑膜炎时有一定穿透'
    },
    standardDosing: {
      nmpa: '成人 0.8–1.6 g/日，分 2 次静滴（常用 0.8 g q12h IV，静滴 ≥60 min）。',
      guideline: '中国自主研发并临床应用数十年的糖肽类药物，0.8 g 约等效于万古霉素 1.0 g；重症可参考万古霉素原则给予首剂负荷并监测血药浓度（谷浓度目标 10–20 mg/L）。',
      note: '常见国产规格 0.4 g/支，切勿按万古霉素的 0.5 g/支误算剂量！'
    },
    administration: 'NS 或 5% GS 稀释后静滴 ≥60 min，防滴速过快致“红人综合征”。',
    renal: {
      summary: '经肾排泄为主且具肾毒性，CrCl <50 需减量或延长间隔，强烈建议监测肾功及血药浓度。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '0.8 g q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '0.4 g q12h 或 0.8 g q24h' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '0.4 g q24h（或 0.8 g q48h），有条件查 TDM' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '0.4 g 每 2–4 日一次，依据血药浓度调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '参考万古霉素，高通量透析后酌情追加 0.4 g，建议查 TDM' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '参考万古霉素 CRRT 原则：首剂负荷 0.8–1.2 g，维持 0.4 g q12h（或 0.8 g q24h）并监测血药浓度' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.4–0.8 g 每 3–5 天一次' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '可增至 0.8 g q8h 并查 TDM' }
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
      adverseEffects: '肾毒性、耳毒性、红人综合征、静脉炎（与万古霉素相似）。',
      interactions: '避免与肾毒性药物（氨基糖苷类、多黏菌素、哌拉西林他唑巴坦）联用。'
    },
    references: [
      'NMPA 注射用盐酸去甲万古霉素说明书',
      '国家抗微生物治疗指南 (第3版)'
    ]
  }
];
