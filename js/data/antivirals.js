export const ANTIVIRALS = [
  {
    id: 'oseltamivir',
    name: '奥司他韦',
    englishName: 'Oseltamivir',
    pinyin: 'astw aositawei df dafei kw kewei',
    brands: ['达菲 (原研)', '可威 / 东阳光等 (国产胶囊/颗粒)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    spectrum: ['甲型流感病毒 (H1N1/H3N2/禽流感)', '乙型流感病毒', '重症流感一线首选'],
    pkpd: {
      type: '神经氨酸酶抑制剂（前药经肝酯酶转化为活性奥司他韦羧酸盐）',
      elimination: '>90% 活性代谢物经肾小球滤过和肾小管分泌排泄',
      proteinBinding: '极低 (~3%)',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '治疗：75 mg q12h PO（疗程 5 天，建议起病 48 h 内启动；重症超过 48 h 仍应尽早使用）。预防：75 mg q24h。',
      guideline: '🔥 重症流感住院/ICU 指南：危重患者可适当延长疗程至 7–10 天（直至核酸转阴或临床显著改善）；部分重症甲流早期曾用 150 mg q12h，但近年 RCT 证实标准 75 mg q12h 疗效相当且耐受更好（ECMO 患者常规 75 mg q12h 即可）。胃管鼻饲可用颗粒剂或打开胶囊温水混悬。'
    },
    administration: '随餐服用可明显减轻恶心呕吐；ICU 经鼻胃管给药时，若存在胃肠麻痹/吸收障碍，应改用静脉帕拉米韦。',
    renal: {
      summary: '活性代谢物高度经肾排泄！CrCl ≤60 mL/min 必须减量，血透与 CRRT 调整差异大需注意！',
      tiers: [
        { key: 'normal', label: 'CrCl > 60 mL/min', level: 'safe', nmpa: '75 mg q12h × 5 天（重症可延至 7–10 天）' },
        { key: 'crcl_30_50', label: 'CrCl 31–60 mL/min', level: 'caution', nmpa: '30 mg q12h（减量至 30 mg bid）' },
        { key: 'crcl_10_30', label: 'CrCl 11–30 mL/min', level: 'caution', nmpa: '30 mg q24h' },
        { key: 'crcl_lt_10', label: 'CrCl ≤ 10 mL/min (非透析)', level: 'danger', nmpa: '说明书不推荐用于未透析的终末期肾病（缺乏安全剂量数据）', guideline: '危重无替代时参考 30 mg 单剂或每 48–72 h 一次' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '首剂 30 mg，随后每次血透结束后给药 30 mg（疗程不超过 5 天）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识 & ICU 药代研究：CRRT 可有效清除活性代谢物！常规废液流量 (20–25 mL/kg/h) 推荐 **30–75 mg q24h**（或 30 mg q12h）；高流量 (≥30 mL/kg/h) 推荐 **75 mg q12h**' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '30 mg 单次给药即可维持约 5 天治疗浓度（重症可第 3–5 天复查评估）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '75 mg q12h' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝损缺乏充分数据，谨慎使用。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏重度肝损临床数据，谨慎使用' }
      ]
    },
    special: {
      adverseEffects: '恶心、呕吐、腹痛；偶见神经精神异常（谵妄、幻觉，儿童/青少年及重症高热患者需观察）。',
      interactions: '与丙磺舒合用升高活性代谢物浓度约 2 倍；用药前后 48h–2周避免接种减毒活流感疫苗。'
    },
    references: [
      'NMPA 磷酸奥司他韦胶囊/颗粒说明书（达菲/可威）',
      '国家卫健委流行性感冒诊疗方案 (2025版)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'peramivir',
    name: '帕拉米韦',
    englishName: 'Peramivir',
    pinyin: 'plmw palamiwei lw liwei',
    brands: ['力纬 / 广州南新 (中国国产主流静脉抗流感药)'],
    category: 'antiviral',
    isDomesticFeatured: true,
    spectrum: ['甲型流感病毒', '乙型流感病毒', 'ICU 无法口服/胃肠麻痹重症流感首选静脉药'],
    pkpd: {
      type: '静脉神经氨酸酶抑制剂（起效极快）',
      elimination: '约 90% 经肾小球滤过原形排泄，几乎不经肝脏代谢',
      proteinBinding: '<30%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【中国 NMPA 说明书】一般流感：300 mg 单次静滴（≥30 min）；**重症流感**：300–600 mg q24h IV，可连续给药 **1–5 天**（必要时据病情延长）。',
      guideline: '🔥 中国重症流感诊疗方案：对机械通气、胃肠功能衰竭或不能耐受口服奥司他韦的 ICU 重症流感患者，推荐静脉帕拉米韦 **600 mg q24h × 5 天**（若合并肾损需严格按 CrCl 减量）。'
    },
    administration: '氯化钠注射液原液（常见 150 mg / 50 mL 或 300 mg / 100 mL），静滴 ≥30 min。',
    renal: {
      summary: '高度经肾原形排泄，CrCl <50 mL/min 必须大幅减量！',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 50 mL/min', level: 'safe', nmpa: '常规 300 mg q24h；重症 600 mg q24h × 5 天' },
        { key: 'crcl_30_50', label: 'CrCl 30–49 mL/min', level: 'caution', nmpa: '常规 100 mg q24h；重症 200 mg q24h' },
        { key: 'crcl_10_30', label: 'CrCl 10–29 mL/min', level: 'caution', nmpa: '常规 50 mg q24h；重症 100 mg q24h' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '参考 CrCl 10–29 下调（50–100 mg q48h 或血透后给药）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '可被血透清除约 70%–80%：首剂 100 mg，随后每次血透结束后给药 100 mg' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无明确 CRRT 剂量', guideline: 'CRRT 清除显著！重症流感 CRRT 患者常用 **200–300 mg q24h**（高流量可用 300 mg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl 10–29（50–100 mg q24–48h）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '重症用 600 mg q24h' }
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
      adverseEffects: '腹泻、中性粒细胞轻度减少、偶见皮疹或转氨酶轻度升高；罕见严重皮肤反应 (SJS/EM)。',
      interactions: '非 CYP 代谢，药物相互作用极少。'
    },
    references: [
      'NMPA 帕拉米韦氯化钠注射液说明书（力纬）',
      '国家卫健委流行性感冒诊疗方案 (2025版)'
    ]
  },
  {
    id: 'baloxavir',
    name: '玛巴洛沙韦',
    englishName: 'Baloxavir Marboxil',
    pinyin: 'mblsw mabaloushawei sfd sufuda',
    brands: ['速福达 / Xofluza (罗氏，中国获批)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    spectrum: ['甲型流感病毒', '乙型流感病毒', '单次口服全疗程，病毒排毒转阴极快'],
    pkpd: {
      type: 'Cap 依赖性核酸内切酶抑制剂（直接阻断病毒 mRNA 转录，半衰期长达 ~80 h）',
      elimination: '主要经 UGT1A3 代谢后随粪便排泄 (~80%)，肾排泄仅 ~15%（原形 <4%）',
      proteinBinding: '93%–94%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【单次顿服即完成全疗程】体重 40–79 kg：**40 mg 单次口服**；体重 ≥80 kg：**80 mg 单次口服**（起病 48 h 内使用）。',
      guideline: '⚠️ ICU 重症免疫抑制/危重流感注意：单药用于重度免疫缺陷或危重流感易诱发 PA/I38T 耐药突变，目前指南对 ICU 危重流感仍首选奥司他韦或帕拉米韦，玛巴洛沙韦多用于轻中度、高危早期或与奥司他韦序贯/联合评估。'
    },
    administration: '口服，随餐或空腹均可；❌ 严禁与乳制品、钙强化饮料、钙/铁/镁/铝/锌补充剂或抗酸药同服（螯合致吸收骤降！）。',
    renal: {
      summary: '🔥 优势：极少经肾排泄，轻中重度肾功能不全均无需调整剂量！',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 50 mL/min', level: 'safe', nmpa: '40 mg（≥80 kg 用 80 mg）单次口服' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '缺乏透析终末期肾病临床数据，但非肾清除预计无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '蛋白结合率高不易被透析清除，预计无需调整' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '缺乏数据，预计无需调整' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '预计无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损 (Child-Pugh A / B) 无需调整；重度肝损缺乏数据。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏重度肝损临床数据，谨慎使用' }
      ]
    },
    special: {
      adverseEffects: '总体耐受性极佳，偶见腹泻、支气管炎、恶心、罕见超敏反应。',
      interactions: '⚠️ 严禁与含多价阳离子（钙、铁、镁、铝、硒、锌）药物、乳制品或肠内营养制剂同服！'
    },
    references: [
      'NMPA 玛巴洛沙韦片说明书（速福达）',
      '国家卫健委流行性感冒诊疗方案 (2025版)'
    ]
  },
  {
    id: 'ganciclovir',
    name: '更昔洛韦',
    englishName: 'Ganciclovir',
    pinyin: 'gxlw gengxiluowei smw saimeiwei',
    brands: ['赛美维 (原研)', '丽科伟 / 科伦等 (国产注射用更昔洛韦)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    spectrum: ['巨细胞病毒 (CMV 肺炎/脑炎/肠炎/病毒血症一线首选!)', 'HSV / VZV / HHV-6'],
    pkpd: {
      type: '核苷类似物（抑制病毒 DNA 聚合酶）',
      elimination: '>90% 经肾小球滤过和肾小管分泌原形排泄',
      proteinBinding: '极低 (1%–2%)',
      csfPenetration: '较好 (~24%–70%，可用于 CMV 脑炎)'
    },
    standardDosing: {
      nmpa: '【诱导治疗】**5 mg/kg q12h IV**（静滴 ≥1 h），通常 14–21 天；【维持治疗】**5 mg/kg q24h IV**。',
      guideline: '🔥 ICU 免疫抑制患者（移植、血液病、长期激素、重症脓毒症 CMV 再激活）并发 CMV 肺炎的一线主力！务必按实际体重（肥胖可用调整体重 AdjBW）给药，且高度警惕骨髓抑制！'
    },
    administration: 'NS 或 5% GS 稀释（终浓度 ≤10 mg/mL），必须恒速静滴 ≥1 h（严禁静推或肌注！呈强碱性 pH ~11，外渗可致组织坏死，需充分水化）。',
    renal: {
      summary: '🚨 极度依赖肾脏清除！CrCl <70 mL/min 即必须严格阶梯减量，否则迅速诱发严重全血细胞减少/粒缺！',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 70 mL/min', level: 'safe', nmpa: '诱导：5 mg/kg q12h；维持：5 mg/kg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 50–69 / 25–49 mL/min', level: 'caution', nmpa: 'CrCl 50–69：诱导 2.5 mg/kg q12h（维持 2.5 mg/kg q24h）；CrCl 25–49：诱导 2.5 mg/kg q24h（维持 1.25 mg/kg q24h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–24 mL/min', level: 'caution', nmpa: '诱导：1.25 mg/kg q24h；维持：0.625 mg/kg q24h' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '诱导：1.25 mg/kg 每周 3 次；维持：0.625 mg/kg 每周 3 次；极易骨髓抑制！' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '血透清除约 50%：诱导 1.25 mg/kg 每次血透结束后给药（每周 3 次）；维持 0.625 mg/kg 每次血透后给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识 & Sanford Guide：分子小不结合蛋白，CRRT 清除显著！诱导推荐 **2.5 mg/kg q12–24h**（常规流量常用 2.5 mg/kg q24h，高流量/危重 CMV 肺炎 2.5 mg/kg q12h），每周查 2–3 次血常规' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '同 CrCl <10（1.25 mg/kg 每周 3 次）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '诱导 5 mg/kg q12h' }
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
      adverseEffects: '🚨 黑框警告：【严重骨髓抑制】（中性粒细胞减少、血小板减少、贫血，绝对中性粒细胞 <0.5×10⁹/L 或 PLT <25×10⁹/L 时需暂停或换用膦甲酸钠！）；肾功能损害、生殖毒性。',
      interactions: '⚠️ 与亚胺培南西司他丁合用显著增加癫痫发作风险！避免与其他骨髓抑制药（TMP-SMX、利奈唑胺、化疗药）或肾毒性药叠加。'
    },
    references: [
      'NMPA 注射用更昔洛韦说明书（赛美维）',
      'Sanford Guide 热病 (第54版)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'acyclovir',
    name: '阿昔洛韦 (静脉)',
    englishName: 'Acyclovir (IV)',
    pinyin: 'axlw axiluowei',
    brands: ['国产注射用阿昔洛韦'],
    category: 'antiviral',
    isDomesticFeatured: false,
    spectrum: ['单纯疱疹病毒 (HSV 脑炎一线抢救药!)', '水痘-带状疱疹病毒 (重症 VZV 肺炎/播散感染)'],
    pkpd: {
      type: '鸟苷类似物（抑制病毒 DNA 聚合酶）',
      elimination: '约 60%–90% 经肾小球滤过和肾小管分泌原形排泄',
      proteinBinding: '9%–33%',
      csfPenetration: '良好 (~50%，病毒性脑炎首选)'
    },
    standardDosing: {
      nmpa: '【HSV 脑炎 / 重症 VZV】**10 mg/kg q8h IV**（静滴 ≥1 h，疗程 14–21 天）；一般皮肤黏膜 HSV：5 mg/kg q8h IV。',
      guideline: '🔥 肥胖患者必须按【理想体重 (IBW)】或调整体重计算剂量！按实际体重给药极易导致肾小管结晶阻塞引起急性肾衰竭 (AKI)！'
    },
    administration: '稀释后终浓度 ≤7 mg/mL，必须缓慢静滴 ≥1 h，并保证**充分水化（维持尿量 ≥100 mL/h）**以防阿昔洛韦结晶肾病！',
    renal: {
      summary: '🚨 极易诱发【结晶性肾病 (AKI)】及【神经毒性/阿昔洛韦脑病】！CrCl <50 必须严格延长给药间隔！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '10 mg/kg q8h（脑炎/重症 VZV）；5 mg/kg q8h（一般 HSV）' },
        { key: 'crcl_30_50', label: 'CrCl 25–50 mL/min', level: 'caution', nmpa: '10 mg/kg q12h（一般 HSV 5 mg/kg q12h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–24 mL/min', level: 'caution', nmpa: '10 mg/kg q24h（一般 HSV 5 mg/kg q24h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '5 mg/kg q24h（一般 HSV 2.5 mg/kg q24h）；严密警惕意识障碍/震颤/幻觉（神经毒性）！' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '血透清除约 60%：5 mg/kg q24h，血透日务必于【透析结束后】给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：HSV 脑炎/重症 VZV 推荐 **5–10 mg/kg q12–24h**（常规流量多用 5–7.5 mg/kg q12h 或 10 mg/kg q24h），密切观察神经症状' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '同 CrCl <10：5 mg/kg q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '10 mg/kg q8h' }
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
      obesity: '🚨 必须按理想体重 (IBW) 计算剂量，严禁按肥胖实际体重给药！',
      adverseEffects: '🚨 结晶性急性肾损伤（滴速过快/脱水时高发）、中枢神经毒性（谵妄、嗜睡、幻觉、肌阵挛、癫痫，易与 HSV 脑炎本身进展混淆！）、静脉炎。',
      interactions: '避免联用其他肾毒性药（氨基糖苷类、万古霉素、环孢素、两性霉素 B）。'
    },
    references: [
      'NMPA 注射用阿昔洛韦说明书',
      'IDSA 脑炎诊治指南',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'nirmatrelvir-ritonavir',
    name: '奈玛特韦/利托那韦 (含先诺欣)',
    englishName: 'Nirmatrelvir / Ritonavir (Paxlovid) & Simnotrelvir',
    pinyin: 'nmtwltnw paxlovid xntw xnx xiannuoxin covid',
    brands: ['Paxlovid (辉瑞原研)', '先诺欣 (先声药业，国产先诺特韦/利托那韦)'],
    category: 'antiviral',
    isDomesticFeatured: true,
    spectrum: ['新型冠状病毒 (SARS-CoV-2 3CL 蛋白酶抑制剂)', '高危重症/免疫抑制新冠早期抗病毒'],
    pkpd: {
      type: '3CL 蛋白酶抑制剂 + 强效 CYP3A4 抑制剂（利托那韦作为药代增强剂）',
      elimination: '奈玛特韦在利托那韦抑制下主要经肾原形排泄；利托那韦经肝脏代谢',
      proteinBinding: '奈玛特韦 ~69%，利托那韦 ~98%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【Paxlovid】奈玛特韦 300 mg (2片) + 利托那韦 100 mg (1片) q12h PO × 5 天（发病 5 天内启动）。【国产先诺欣】先诺特韦 750 mg (2片) + 利托那韦 100 mg (1片) q12h PO × 5 天。',
      guideline: '🔥 ICU 用药第一铁律：处方前必须逐一核查患者全部合用药物！利托那韦是【超强效不可逆 CYP3A4 抑制剂】，停药后抑制效应仍持续 3–5 天！'
    },
    administration: '整片吞服，随餐或空腹均可；ICU 鼻饲需评估粉碎可行性（部分药学指南允许紧急压碎混悬鼻饲，但需注意先诺欣/Paxlovid 说明书原标整片吞服）。',
    renal: {
      summary: '🚨 Paxlovid 严格按 eGFR 减量：eGFR 30–59 奈玛特韦减半；eGFR <30 说明书不推荐（但近年肾病指南有超说明书低剂量参考）。',
      tiers: [
        { key: 'normal', label: 'eGFR ≥ 60 mL/min', level: 'safe', nmpa: 'Paxlovid：300 mg / 100 mg q12h × 5 天；先诺欣：750 mg / 100 mg q12h × 5 天' },
        { key: 'crcl_30_50', label: 'eGFR 30–59 mL/min', level: 'caution', nmpa: 'Paxlovid 减量：**奈玛特韦 150 mg (1片) + 利托那韦 100 mg (1片) q12h × 5 天**！先诺欣轻中度肾损慎用并参考监测' },
        { key: 'crcl_10_30', label: 'eGFR < 30 mL/min', level: 'danger', nmpa: '说明书不推荐使用！', guideline: '⚠️ 肾病/感染专家超说明书方案（无其他选择时）：Paxlovid 第 1 天 300mg/100mg × 1 剂，第 2–5 天 150mg/100mg q24h（或改用莫诺拉韦/瑞德西韦）' },
        { key: 'crcl_lt_10', label: 'eGFR < 10 mL/min', level: 'danger', nmpa: '说明书不推荐使用！', guideline: '同 eGFR <30，优先换用莫诺拉韦（无需肾功调量）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'danger', nmpa: '说明书不推荐', guideline: '超说明书参考：第 1 天 300mg/100mg，第 2–5 天 150mg/100mg q24h（透析日于透析后给药）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '缺乏说明书数据', guideline: '参考 eGFR 30–59 方案（150mg/100mg q12h），密切核查所有合用药相互作用' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'danger', nmpa: '说明书不推荐' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '常规全量' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损 (Child-Pugh A / B) 无需调整；重度肝损 (Child-Pugh C) 禁用/不推荐！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '常规全量' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '说明书：重度肝功能不全 (Child-Pugh C) 不推荐使用！' }
      ]
    },
    special: {
      adverseEffects: '味觉障碍（口苦/金属味）、腹泻、高血压、肌痛、转氨酶升高。',
      interactions: '🚨 ICU 致命级药物相互作用清单（因含利托那韦）：**严禁联用**胺碘酮、利伐沙班/阿哌沙班、替格瑞洛/氯吡格雷、咪达唑仑（口服/大剂量静脉蓄积极重）、辛伐他汀/阿托伐他汀、他克莫司/环孢素（血药浓度暴增数十倍致严重中毒！）、伏立康唑、利福平！合用前务必用 Liverpool COVID-19 相互作用表核对！'
    },
    references: [
      'NMPA 奈玛特韦片/利托那韦片组合包装说明书（Paxlovid）',
      'NMPA 先诺特韦片/利托那韦片组合包装说明书（先诺欣）',
      '国家卫健委新型冠状病毒感染诊疗方案 (试行第十版)'
    ]
  }
];
