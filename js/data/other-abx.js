export const OTHER_ABX = [
  {
    id: 'levofloxacin',
    name: '左氧氟沙星',
    englishName: 'Levofloxacin',
    pinyin: 'zyfsx zuoyangfushaxing klbt kelebituo',
    brands: ['可乐必妥 (原研)', '来立信 / 利复星 (国产)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    spectrum: ['肺炎链球菌', '非典型病原体(军团菌/支原体)', '肠杆菌科', '铜绿假单胞菌(需750mg)'],
    pkpd: {
      type: '浓度依赖性 (fAUC/MIC)',
      elimination: '约 87% 经肾原形排泄',
      proteinBinding: '24%–38%',
      csfPenetration: '良好'
    },
    standardDosing: {
      nmpa: '常规 500 mg q24h IV/PO；重症社区肺炎/院内肺炎/铜绿感染 750 mg q24h IV（静滴 ≥90 min）。',
      guideline: 'ICU 经验性覆盖军团菌/重症 CAP 或抗铜绿联合时，强烈推荐 750 mg q24h（500 mg 对铜绿常达标不足）。口服生物利用度 ~99%，胃肠功能好时可直接序贯口服。'
    },
    administration: '500 mg 静滴 ≥60 min，750 mg 静滴 ≥90 min（滴速过快易致低血压及静脉炎）。',
    renal: {
      summary: '高度经肾排泄，CrCl <50 mL/min 必须延长给药间隔或减量！',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 50 mL/min', level: 'safe', nmpa: '750 mg q24h（或 500 mg q24h）' },
        { key: 'crcl_30_50', label: 'CrCl 20–49 mL/min', level: 'caution', nmpa: '【750 mg 方案】750 mg q48h；【500 mg 方案】首剂 500 mg，随后 250 mg q24h' },
        { key: 'crcl_10_30', label: 'CrCl 10–19 mL/min', level: 'caution', nmpa: '【750 mg 方案】首剂 750 mg，随后 500 mg q48h；【500 mg 方案】首剂 500 mg，随后 250 mg q48h' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '同 CrCl 10–19（首剂 750 mg 后 500 mg q48h；或首剂 500 mg 后 250 mg q48h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '不被血透有效清除，同 CrCl <10，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: 'CRRT 可清除约 30%–50%：首剂 750 mg，随后 500 mg q24–48h（重症高流量多用 500 mg q24h 或 750 mg q48h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '同 IHD（首剂 750 mg 后 500 mg q48h）' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '采用 750 mg q24h' }
      ]
    },
    hepatic: {
      summary: '肝脏代谢极少，肝功能不全无需调整剂量。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整' }
      ]
    },
    special: {
      adverseEffects: '⚠️ QT 间期延长（尖端扭转型室速）、血糖剧烈波动（严重低血糖/高血糖）、肌腱炎/跟腱断裂、主动脉瘤破裂风险、ICU 老年患者谵妄/癫痫。',
      interactions: '与胺碘酮、伏立康唑等合用叠加 QT 延长；口服时与铁剂/钙剂/硫糖铝间隔 ≥2 h。'
    },
    references: [
      'NMPA 左氧氟沙星氯化钠注射液说明书（可乐必妥）',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'moxifloxacin',
    name: '莫西沙星',
    englishName: 'Moxifloxacin',
    pinyin: 'mxsx moxishaxing bfl baifule',
    brands: ['拜复乐 (原研)', '优布芬 / 恒瑞等 (国产)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    spectrum: ['肺炎链球菌(强)', '非典型病原体', '厌氧菌(覆盖佳)', '结核分枝杆菌', '❌ 无铜绿活性，尿浓度低不用于UTI'],
    pkpd: {
      type: '浓度依赖性 (fAUC/MIC)',
      elimination: '肝脏硫酸/葡萄糖醛酸结合 (~52%) 与粪便排泄，仅 ~20% 经肾原形排泄',
      proteinBinding: '~40%–50%',
      csfPenetration: '良好（结核性脑膜炎二线核心药）'
    },
    standardDosing: {
      nmpa: '400 mg q24h IV（静滴 90 min）或 PO。',
      guideline: '肾功能不全重症 CAP/吸入性肺炎的理想呼吸喹诺酮（无需肾功调量）；但需警惕 QT 间期延长及肝毒性。'
    },
    administration: '原液（400 mg / 250 mL）静滴 90 min。',
    renal: {
      summary: '🔥 优势：【任何程度肾功能不全、血透及 CRRT 均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '400 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（400 mg q24h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整（400 mg q24h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整（400 mg q24h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '无需调整，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '无需调整（400 mg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝损 (Child-Pugh C) 说明书不推荐使用（肝毒性及 QT 风险）。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '400 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝功能及 QTc' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '说明书：严重肝功能不全 (Child-Pugh C) 及转氨酶 >5 倍正常上限者【禁用/不推荐使用】！' }
      ]
    },
    special: {
      adverseEffects: '⚠️ QT 间期延长风险在喹诺酮中最高（用药前查心电图及血钾/血镁，QTc >480–500 ms 避免使用）；暴发性肝炎（罕见但严重）、血糖异常、谵妄。',
      interactions: '严禁与 IA/III 类抗心律失常药（胺碘酮、索他洛尔）等显著延长 QT 药物联用。'
    },
    references: [
      'NMPA 盐酸莫西沙星氯化钠注射液说明书（拜复乐）',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'nemonoxacin',
    name: '奈诺沙星',
    englishName: 'Nemonoxacin',
    pinyin: 'nnsx nainuoshaxing tjx taijiexin',
    brands: ['太捷信 (中国原研 1.1类无氟喹诺酮，浙江医药)'],
    category: 'other_abx',
    isDomesticFeatured: true,
    spectrum: ['肺炎链球菌(含耐氟喹诺酮株)', 'MSSA/部分MRSA', '非典型病原体', '常见CAP病原体', '❌ 对铜绿活性弱'],
    pkpd: {
      type: '浓度依赖性 (fAUC/MIC)',
      elimination: '约 60%–70% 经肾原形排泄，肝脏代谢极少 (<5%)',
      proteinBinding: '~16%',
      csfPenetration: '数据有限，主要用于社区获得性肺炎 (CAP)'
    },
    standardDosing: {
      nmpa: '【苹果酸奈诺沙星氯化钠注射液 0.5 g / 100 mL】成人 500 mg q24h IV，静滴 ≥90 min（或口服胶囊 500 mg q24h 空腹服）。',
      guideline: '中国自主原研的新一代无氟喹诺酮（C-6 位去氟），对肺炎链球菌及非典型病原体活性强，光毒性及肝毒性较低；静脉滴注速度切忌过快。',
      note: '国内住院及呼吸重症 CAP 常用国产原研新药。'
    },
    administration: '静脉 500 mg (100 mL) 必须缓慢静滴 ≥90 min（不可快滴，否则静脉炎及头晕/QT 风险增高）。',
    renal: {
      summary: '主要经肾排泄，CrCl >50 无需调整；CrCl <50 需延长给药间隔。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '500 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '中度肾损暴露量轻中度增加，说明书建议谨慎使用或监测；临床常延长至 500 mg q36–48h' },
        { key: 'crcl_10_30', label: 'CrCl < 30 mL/min', level: 'danger', nmpa: '重度肾功能不全（CrCl <30）缺乏充分临床安全数据，说明书建议【禁用或避免使用】' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '避免使用' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'danger', nmpa: '缺乏数据，不建议使用' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '缺乏 CRRT 数据，ICU 重症建议换用莫西沙星或左氧氟沙星' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'danger', nmpa: '避免使用' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '500 mg q24h' }
      ]
    },
    hepatic: {
      summary: '肝脏代谢极少，轻中度肝损无需调整；重度肝损慎用。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '500 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '轻中度肝损无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏重度肝损数据，慎用' }
      ]
    },
    special: {
      adverseEffects: '注射部位静脉炎/红肿（与滴速相关）、轻度胃肠道反应、偶见 QT 间期轻度延长（低于莫西沙星）。',
      interactions: '非 CYP 代谢，药物相互作用少；避免联用明显延长 QT 药物。'
    },
    references: [
      'NMPA 苹果酸奈诺沙星氯化钠注射液说明书（太捷信）',
      '中国成人社区获得性肺炎诊断和治疗指南'
    ]
  },
  {
    id: 'tmp-smx',
    name: '复方磺胺甲噁唑 (TMP-SMX)',
    englishName: 'Trimethoprim / Sulfamethoxazole',
    pinyin: 'ffhajez tmpsmx smz huangan',
    brands: ['国产复方磺胺甲噁唑片 (TMP 80mg/SMX 400mg)', '注射用磺胺甲噁唑/甲氧苄啶 (部分医院配备)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    spectrum: ['肺孢子菌肺炎 (PJP 首选!)', '嗜麦芽窄食单胞菌 (首选!)', '奴卡菌 (首选!)', '弓形虫', 'CA-MRSA'],
    pkpd: {
      type: '时间/浓度依赖性（所有剂量均按【TMP 成分】计算！）',
      elimination: '双药均主要经肾排泄（TMP 50%–60% 原形，SMX ~30% 原形 + 乙酰化代谢物）',
      proteinBinding: 'TMP ~44%，SMX ~70%',
      csfPenetration: '极佳（奴卡菌脑脓肿首选）'
    },
    standardDosing: {
      nmpa: '常规感染：TMP 8–10 mg/kg/日，分 2–4 次。🔥 重症 PJP / 嗜麦芽窄食单胞菌 / 奴卡菌：按 TMP 计 15–20 mg/kg/日，分 3–4 次（q6–8h）口服/鼻饲或静滴。',
      guideline: '🔥 换算速记：国产普通片 1 片 = TMP 80 mg + SMX 400 mg。60 kg 重症 PJP（15 mg/kg/日 = TMP 900 mg/日）≈ 每次 3–4 片 q8h（共 11–12 片/日）！需充分水化碱化尿液防结晶尿。',
      note: '⚠️ TMP 会抑制肾小管分泌肌酐，导致【假性血肌酐升高约 10%–20%】（不代表真实 GFR 下降，可查胱抑素 C 鉴别）！'
    },
    administration: '口服/鼻饲需大量饮水/补液；静脉制剂（每支含 TMP 80 mg）需按 1:25 稀释于 5% GS 中静滴 60–90 min（液体负荷大，限制入量者需注意）。',
    renal: {
      summary: 'CrCl <30 mL/min 需减半；CrCl <15 一般不推荐（除非抢救 PJP 且严密监测高钾及骨髓抑制）。',
      tiers: [
        { key: 'normal', label: 'CrCl > 30 mL/min', level: 'safe', nmpa: '全量（重症 PJP/嗜麦芽：TMP 15–20 mg/kg/日，分 q6–8h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: 'CrCl >30 按全量给药，密切监测血钾及血肌酐' },
        { key: 'crcl_10_30', label: 'CrCl 15–30 mL/min', level: 'caution', nmpa: '减半（常规量的 50%）；重症 PJP 可先全量 48 h 后减半至 TMP 7.5–10 mg/kg/日' },
        { key: 'crcl_lt_10', label: 'CrCl < 15 mL/min', level: 'danger', nmpa: '说明书不推荐使用！', guideline: '危及生命的 PJP 无替代时：TMP 5 mg/kg q24h（密切防致命性高钾血症、骨髓抑制与代谢性酸中毒）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '可被血透部分清除（约 40%–50%）', guideline: '重症 PJP：TMP 5–10 mg/kg 每次血透后给药（或 5 mg/kg q24h，透析日透析后给）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：重症 PJP/嗜麦芽推荐 TMP 5 mg/kg q8h（即 15 mg/kg/日，低流量可 5 mg/kg q12h），严密监测血钾与血常规' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'danger', nmpa: '腹透清除少，同 CrCl <15 慎用' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '按高限 TMP 15–20 mg/kg/日' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损谨慎使用；重度肝实质损伤禁用（胆汁淤积及肝坏死风险）。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '常规剂量' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '一般无需调整，监测肝功' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '谨慎使用，监测胆红素与转氨酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '说明书：严重肝损害者禁用！' }
      ]
    },
    special: {
      adverseEffects: '🚨 ICU 重点警惕：【高钾血症】（TMP 类似阿米洛利阻断远曲小管排钾，极易与 ACEI/ARB/螺内酯叠加致高钾！）、假性肌酐升高、全血细胞减少（叶酸拮抗）、严重药疹（SJS/TEN）、结晶尿。',
      interactions: '⚠️ 与华法林合用 INR 剧升；与 ACEI/ARB/螺内酯合用致致命性高钾；与甲氨蝶呤合用致严重骨髓抑制。'
    },
    references: [
      'NMPA 复方磺胺甲噁唑说明书',
      'Sanford Guide 热病 (第54版)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'metronidazole',
    name: '甲硝唑',
    englishName: 'Metronidazole',
    pinyin: 'jxz jiaxiaozuo',
    brands: ['国产甲硝唑氯化钠注射液 (0.5g/100mL)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    spectrum: ['专性厌氧菌(脆弱拟杆菌强效)', '艰难梭菌(轻中度或重症联合IV)', '阿米巴原虫', '脑脓肿厌氧菌覆盖'],
    pkpd: {
      type: '浓度依赖性',
      elimination: '主要经肝脏氧化及葡萄糖醛酸结合代谢，代谢物经肾 (60%–80%) 及粪便排泄',
      proteinBinding: '极低 (<20%)',
      csfPenetration: '极佳 (~100%，脑脓肿核心用药)'
    },
    standardDosing: {
      nmpa: '0.5 g q8h IV（静滴 30–60 min）或 PO。',
      guideline: '重症暴发性艰难梭菌感染 (CDI)：作为口服万古霉素的静脉联合方案（0.5 g q8h IV）；一般腹腔厌氧菌感染部分指南亦接受 0.5 g q12h。'
    },
    administration: '原液避光静滴 30–60 min；用药期间及停药后 3 天内严禁饮酒（双硫仑反应）。',
    renal: {
      summary: '轻中重度肾损一般无需减量；终末期肾病 (CrCl <10) 代谢物蓄积，可考虑 q12h。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '0.5 g q8h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（0.5 g q8h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整（0.5 g q8h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '0.5 g q8–12h（活性代谢物蓄积，长疗程需警惕神经毒性）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '0.5 g q8–12h，血透可清除约 50%，透析日安排在血透后给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '0.5 g q8h（无需减量）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '0.5 g q12h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '0.5 g q8h' }
      ]
    },
    hepatic: {
      summary: '⚠️ 高度依赖肝脏代谢！重度肝功能不全 (Child-Pugh C) 必须减半！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '0.5 g q8h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '谨慎使用，可考虑减量至 0.5 g q12h' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '减量 50%：0.5 g q12h（或 0.25 g q8–12h），密切警惕中枢神经毒性/小脑共济失调！' }
      ]
    },
    special: {
      adverseEffects: '长疗程或重度肝损蓄积可致中枢神经毒性（甲硝唑脑病、小脑共济失调、构音障碍、周围神经病变）；金属味、尿液深褐色、双硫仑反应。',
      interactions: '显著增强华法林抗凝作用；与锂盐合用致锂中毒；严禁饮酒。'
    },
    references: [
      'NMPA 甲硝唑氯化钠注射液说明书',
      'Sanford Guide 热病 (第54版)'
    ]
  }
];
