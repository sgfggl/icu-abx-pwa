export const GRAM_NEGATIVE = [
  {
    id: 'polymyxin-b',
    name: '硫酸多黏菌素B',
    englishName: 'Polymyxin B Sulfate',
    pinyin: 'lsdnjsb duonianjunsub pmxb',
    brands: ['上海第一生化 / 上药 (国产，50万U/支)'],
    category: 'mdr_gn',
    isDomesticFeatured: true,
    spectrum: ['CRAB (耐碳青霉烯鲍曼)', 'CRE (耐碳青霉烯肠杆菌)', 'CRPA (耐药铜绿)', '❌ 变形杆菌/沙雷菌/洋葱伯克霍尔德菌天然耐药'],
    pkpd: {
      type: '浓度依赖性 (fAUC/MIC)',
      elimination: '主要经【非肾脏途径】清除！经肾原形排泄 <5%（但直接具肾小管毒性！）',
      proteinBinding: '~58%–90%',
      csfPenetration: '极差（中枢感染需鞘内/脑室内联合给药 5万U/日）'
    },
    standardDosing: {
      nmpa: '【国内规格 50万U = 50 mg】说明书：每日 1.5–2.5万U/kg (1.5–2.5 mg/kg)，分 2 次静滴（最大 2.5万U/kg/日）。',
      guideline: '🔥 2021 中国多黏菌素多学科专家共识 & 国际共识：必须给予负荷剂量 2.0–2.5 mg/kg（2.0–2.5万U/kg，静滴 2 h），12 h 后维持 1.25–1.5 mg/kg（1.25–1.5万U/kg）q12h（静滴 ≥1 h）；尿路感染因尿中浓度低优选多黏菌素 E (CMS)。',
      note: '🔥 换算必背：1 mg = 10,000 U（1万U）；1支 50万U = 50 mg。60 kg 患者负荷约 120–150万U，维持约 75万U q12h。'
    },
    administration: '推荐 5% GS 300–500 mL 稀释（部分说明书亦可用 NS），缓慢静滴 ≥1–2 h（防神经肌肉阻滞/呼吸抑制）；重症肺炎常联合雾化吸入（25–50万U q12h）。',
    renal: {
      summary: '🔥 颠覆直觉的核心考点：【多黏菌素 B 主要经非肾途径清除，国际及中国专家共识均明确肾功能不全及 CRRT 均无需因肾功减量！】（但需警惕其高肾毒性，务必监测肌酐/尿量！）',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '1.5–2.5万U/kg/日，分 2 次', guideline: '负荷 2.0–2.5 mg/kg，维持 1.25–1.5 mg/kg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '老版说明书提示肾损减量', guideline: '🔥 中国多黏菌素专家共识 (2021)：因非肾途径清除，肾功能不全【无需减量】！维持 1.25–1.5 mg/kg q12h（密切监测肾功，有条件 TDM）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '老版说明书提示减量', guideline: '🔥 共识推荐【无需减量】！减量会导致血药浓度严重不足、耐药及死亡率升高；建议监测 TDM（目标 AUCss,24h 50–100 mg·h/L）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '老版说明书提示减量', guideline: '🔥 共识推荐【无需减量】！仍给负荷 + 1.25–1.5 mg/kg q12h' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '几乎不被血透清除', guideline: '无需减量，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国共识 & CRRT 共识：CRRT 清除率仅 5%–12%，【无需减量，也无需额外加量】！维持负荷 + 1.25–1.5 mg/kg q12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '无需减量' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需加量（非肾脏消除）' }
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
      tdm: '🔥 目标 AUCss,24h 50–100 mg·h/L（约平均稳态浓度 Css,avg 2–4 mg/L，>4 mg/L 肾毒性剧增）。',
      adverseEffects: '⚠️ 肾毒性（发生率 20%–60%，可逆）、皮肤色素沉着（头颈部黑变，多黏菌素 B 特有，停药数月渐退）、神经毒性（口周麻木、共济失调、呼吸肌麻痹）。',
      interactions: '避免联用万古霉素、氨基糖苷类、肌松药（增强神经肌肉阻滞）。'
    },
    references: [
      'NMPA 注射用硫酸多黏菌素B说明书',
      '中国多黏菌素类抗菌药物临床合理应用多学科专家共识 (2021)',
      '国际多黏菌素最优应用共识指南 (2019)',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'colistin-cms',
    name: '多黏菌素E甲磺酸钠 (CMS)',
    englishName: 'Colistimethate Sodium (CMS)',
    pinyin: 'dnjsejhsn cms duonianjunsue nianjunsu',
    brands: ['正大天晴 / 齐鲁 / 进口多黏菌素E甲磺酸钠 (150mg CBA / 450万U 或 200万U)'],
    category: 'mdr_gn',
    isDomesticFeatured: true,
    spectrum: ['CRAB', 'CRE (尤其耐药尿路感染优于多黏菌素B)', 'CRPA'],
    pkpd: {
      type: '浓度依赖性（前药 CMS 经体内水解为活性多黏菌素 E）',
      elimination: '前药 CMS 主要经肾排泄！肾损时更多 CMS 滞留体内转化为活性药物，因此【必须严格按肾功调整】！',
      proteinBinding: '~50%',
      csfPenetration: '极差（脑室炎需鞘内/脑室内给药）'
    },
    standardDosing: {
      nmpa: '⚠️ 国内及国际单位极易混淆：100万IU (1 MU) ≈ 33.3 mg CBA（活性多黏菌素E基质）≈ 80 mg CMS。正常肾功：负荷 300 mg CBA（约 900万IU），12–24 h 后维持 300–360 mg CBA/日（约 900–1080万IU/日），分 2 次 q12h 静滴。',
      guideline: '🔥 2021 中国多黏菌素共识：务必统一换算为 CBA (mg) 或 百万IU (MU) 处方！因肾损时前药蓄积转化增加，CMS 必须严格按 CrCl 减量（与多黏菌素 B 截然相反！）。',
      note: '🔥 区分国内另一种【注射用硫酸黏菌素】（上海新先锋，50万U/支，非前药 CMS，直接为活性成分，用法通常 100–150万U/日，切勿与 CMS 混淆！）。'
    },
    administration: '现配现用（静置过久 CMS 体外水解增加毒性），静滴 30–60 min；肺炎常联合雾化吸入（100–200万IU q8–12h）。',
    renal: {
      summary: '⚠️ 与多黏菌素 B 完全不同！CMS 高度依赖肾功调整剂量：负荷剂量固定 300 mg CBA (900万U)，维持剂量严格按 CrCl 阶梯下调。',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 70 mL/min', level: 'safe', nmpa: '负荷 300 mg CBA (900万U)；维持 150–180 mg CBA q12h (450–540万U q12h)' },
        { key: 'crcl_30_50', label: 'CrCl 30–49 mL/min', level: 'caution', nmpa: '负荷 300 mg CBA (900万U)；维持 110 mg CBA q12h（共 220 mg CBA/日 ≈ 660万U/日）' },
        { key: 'crcl_10_30', label: 'CrCl 10–29 mL/min', level: 'caution', nmpa: '负荷 300 mg CBA (900万U)；维持 80–90 mg CBA q12h（共 160–180 mg CBA/日 ≈ 500–540万U/日）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '负荷 300 mg CBA (900万U)；维持 65–75 mg CBA q12h（共 130–145 mg CBA/日 ≈ 400–450万U/日）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '非透析日 130 mg CBA/日（分 2 次）；透析日于透析后追加 40–50 mg CBA（约 120–150万U）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无明确 CRRT 剂量', guideline: '🔥 国际及中国共识：CRRT 显著清除前药 CMS 和活性药！需用高剂量：负荷 300 mg CBA (900万U)，维持 220 mg CBA q12h（共 440 mg CBA/日 ≈ 1320万U/日）！' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '参考 CrCl <10：约 130 mg CBA/日' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '最大维持 360 mg CBA/日', guideline: 'CrCl >90 时 CMS 极难达标，建议优先换用多黏菌素 B！' }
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
      adverseEffects: '肾毒性发生率略高于多黏菌素 B；神经毒性（口周及四肢感觉异常、肌无力、呼吸暂停）。',
      interactions: '避免联用肾毒性药及肌松药。'
    },
    references: [
      'NMPA 注射用多黏菌素E甲磺酸钠说明书',
      '中国多黏菌素类抗菌药物临床合理应用多学科专家共识 (2021)',
      '国际多黏菌素最优应用共识指南 (2019)'
    ]
  },
  {
    id: 'tigecycline',
    name: '替加环素',
    englishName: 'Tigecycline',
    pinyin: 'tjhs tijiahuansu tg taige',
    brands: ['泰阁 (原研)', '泽坦 / 海正等 (国产)'],
    category: 'mdr_gn',
    isDomesticFeatured: false,
    spectrum: ['CRAB', 'CRE', 'MRSA/VRE', '厌氧菌', '❌ 铜绿假单胞菌/变形杆菌天然耐药！❌ 血药及尿浓度极低'],
    pkpd: {
      type: '浓度+时间依赖性 (fAUC/MIC)',
      elimination: '主要经胆汁/粪便原形排泄 (~59%)，肾原形排泄仅 ~22%',
      proteinBinding: '71%–89%',
      csfPenetration: '极低；血药浓度低，不单独用于血流感染或尿路感染'
    },
    standardDosing: {
      nmpa: '首剂负荷 100 mg IV，随后 50 mg q12h IV（静滴 30–60 min）。',
      guideline: '🔥 ICU 重症 HAP/VAP、CRAB 或 CRE 感染：常规剂量肺组织与血药浓度常不足，IDSA 及中国共识推荐【加倍剂量】：首剂 200 mg，随后 100 mg q12h（密切监测凝血与肝功！）。',
      note: '⚠️ 临床常需联合其他抗菌药，不建议单药用于脓毒性休克或血流感染。'
    },
    administration: 'NS 或 5% GS 100 mL 稀释，静滴 30–60 min（输注慢一些可减轻恶心呕吐）。',
    renal: {
      summary: '主要经胆汁排泄，【所有程度肾功能不全、血透及 CRRT 均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '首剂 100 mg，维持 50 mg q12h', guideline: '重症 VAP/CRAB：首剂 200 mg，维持 100 mg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '无需调整', guideline: 'CRRT 清除极少，重症仍按需用 50–100 mg q12h' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '⚠️ 经胆汁排泄为主！Child-Pugh C 级重度肝损必须【维持剂量减半】！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '负荷 100 mg，维持 50 mg q12h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整（监测肝功与纤维蛋白原）' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '首剂 100 mg 不变，维持剂量减半至 25 mg q12h！', guideline: '重度肝损清除率下降 55%，高剂量极易诱发低纤维蛋白原血症和肝衰竭，严格减量并严密监测凝血' }
      ]
    },
    special: {
      adverseEffects: '🚨 ICU 重点警惕：【低纤维蛋白原血症 (Hypofibrinogenemia)】及凝血障碍（尤其大剂量 100 mg q12h、长疗程、老年/肝损患者，用药 3–5 天起务必复查凝血功能/Fib！）；恶心呕吐、急性胰腺炎、胆汁淤积性肝损伤。',
      interactions: '与华法林合用需监测 INR；合用钙调磷酸酶抑制剂注意监测浓度。'
    },
    references: [
      'NMPA 注射用替加环素说明书（泰阁）',
      '中国替加环素临床应用专家共识',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  },
  {
    id: 'eravacycline',
    name: '依拉环素',
    englishName: 'Eravacycline',
    pinyin: 'ylhs yilahuansu yj yijia',
    brands: ['依嘉 (云顶新耀，中国获批新型氟环素)'],
    category: 'mdr_gn',
    isDomesticFeatured: true,
    spectrum: ['CRAB (MIC通常低于替加环素2-4倍)', 'CRE', 'MRSA/VRE', '厌氧菌', '❌ 铜绿假单胞菌天然耐药'],
    pkpd: {
      type: '浓度+时间依赖性 (fAUC/MIC)',
      elimination: '肝胆/粪便排泄 (~47%) 与肾脏 (~34%)，经 CYP3A4 及 FMO 代谢',
      proteinBinding: '79%–90%',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '1 mg/kg q12h IV（静滴 60 min），按实际体重计算。',
      guideline: '与强效 CYP3A4 诱导剂（如利福平、苯妥英、卡马西平）联用时，需增至 1.5 mg/kg q12h。',
      note: '🔥 相比替加环素：对 CRAB/CRE 体外活性更强、胃肠道反应及低纤维蛋白原血症风险相对更低，且重度肝损 (Child-Pugh C) 调整方案清晰。'
    },
    administration: 'NS 稀释（稀释后浓度 0.2–0.6 mg/mL），静滴 60 min；勿与其他药物同管路输注。',
    renal: {
      summary: '所有程度肾功能不全及透析均无需调整剂量。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '1 mg/kg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '无需调整' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '预计无需调整（1 mg/kg q12h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；Child-Pugh C 级第 2 天起减半至 q24h！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '1 mg/kg q12h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '第 1 天 1 mg/kg q12h，第 2 天起调整为 1 mg/kg q24h！' }
      ]
    },
    special: {
      adverseEffects: '输液部位静脉炎、轻度恶心呕吐、偶见纤维蛋白原轻度下降（发生率低于替加环素，但重症仍建议监测凝血）。',
      interactions: '⚠️ 联用强效 CYP3A4 诱导剂（利福平、苯妥英等）时，依拉环素需加量至 1.5 mg/kg q12h。'
    },
    references: [
      'NMPA 注射用依拉环素说明书（依嘉）',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  },
  {
    id: 'amikacin',
    name: '阿米卡星',
    englishName: 'Amikacin',
    pinyin: 'amkx amikaxing dakn dingankana dlms dingkameisu',
    brands: ['国产注射用硫酸阿米卡星 / 丁胺卡那霉素注射液'],
    category: 'mdr_gn',
    isDomesticFeatured: false,
    spectrum: ['铜绿假单胞菌', '产ESBL/CRE肠杆菌(部分敏感)', '非结核分枝杆菌', '❌ 厌氧菌无效'],
    pkpd: {
      type: '典型浓度依赖性 (Cmax/MIC ≥8–10)，具显著抗菌后效应 (PAE)',
      elimination: '>95% 经肾小球滤过原形排泄',
      proteinBinding: '极低 (<10%)',
      csfPenetration: '极差（脑室炎需脑室内给药）'
    },
    standardDosing: {
      nmpa: '15 mg/kg/日（分 1–2 次静滴 30–60 min），单日最大一般 1.5 g。',
      guideline: '🔥 ICU 脓毒性休克/耐药 G- 菌经验性联合：首选【每日一次大剂量延伸间隔给药】：首剂 20–30 mg/kg（按调整体重 AdjBW，确保峰浓度 Cmax ≥60–80 mg/L），后续 15–20 mg/kg q24h，并尽早依据 TDM 决定下一次给药时间！',
      note: '切忌在 ICU 脓毒性休克患者中盲目小剂量分次给药（峰浓度不达标且肾毒性更高）。'
    },
    administration: 'NS 或 5% GS 100–200 mL 稀释，静滴 30–60 min；严禁与 β-内酰胺类同管路混合。',
    renal: {
      summary: '🚨 强肾毒性+耳毒性，几乎 100% 经肾排泄！CrCl <60 必须延长给药间隔并依据 TDM 谷浓度 (<2.5–5 mg/L) 决定是否给下一剂。',
      tiers: [
        { key: 'normal', label: 'CrCl > 60 mL/min', level: 'safe', nmpa: '15 mg/kg q24h', guideline: '重症休克首剂 25–30 mg/kg，维持 15–20 mg/kg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–59 mL/min', level: 'caution', nmpa: '15 mg/kg q36h（或按 TDM 调整）', guideline: '重症首剂不减量（20–25 mg/kg），24 h 后查谷浓度，<2.5–5 mg/L 时再给药' },
        { key: 'crcl_10_30', label: 'CrCl 10–29 mL/min', level: 'danger', nmpa: '15 mg/kg q48h 或按 TDM 脉冲给药', guideline: '尽量避免长疗程，非用不可时首剂 15–20 mg/kg，之后严格按 TDM 谷浓度给药' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '尽量避免；若必需，首剂 15 mg/kg 后按 TDM 决定（通常每 48–72 h 以上）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'danger', nmpa: '可被血透清除 50%–70%', guideline: '首剂 15 mg/kg，后续每次血透结束后给 5–7.5 mg/kg（按透析前 TDM 调整）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：负荷 25 mg/kg，随后 15 mg/kg q24–48h，务必在给药后 24 h 查 TDM（谷浓度 <2.5–5 mg/L 再给下一剂）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'danger', nmpa: '7.5 mg/kg q48h 或腹腔给药' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '常规 15 mg/kg q24h', guideline: '重症建议 25–30 mg/kg q24h 并监测峰/谷浓度' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量（但肝硬化患者伴低肌酐/肝肾综合征时肾毒性风险高）。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '无需减量，但肝硬化患者肾毒性风险显著升高，慎用' }
      ]
    },
    special: {
      tdm: '每日一次给药：峰浓度 Cmax（静滴结束后 30 min）60–80 mg/L；谷浓度 Cmin（下次给药前）< 2.5–5 mg/L（越低肾毒性越小）。',
      obesity: '按调整体重 AdjBW = IBW + 0.4 × (实际体重 − IBW) 计算剂量。',
      adverseEffects: '急性肾小管坏死（可逆）、不可逆耳蜗/前庭耳毒性、神经肌肉阻滞（重症肌无力禁用）。',
      interactions: '避免与万古霉素、多黏菌素、两性霉素 B、呋塞米、肌松药联用。'
    },
    references: [
      'NMPA 硫酸阿米卡星注射液说明书',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'fosfomycin-iv',
    name: '磷霉素钠 (静脉)',
    englishName: 'Fosfomycin Sodium (IV)',
    pinyin: 'lmsn linmeisuna',
    brands: ['国产注射用磷霉素钠 (2g / 4g 支)'],
    category: 'mdr_gn',
    isDomesticFeatured: true,
    spectrum: ['CRE/MDR铜绿(必须联合用药!)', 'MRSA(联合协同)', '组织及脑脊液穿透力极佳'],
    pkpd: {
      type: '时间+浓度依赖性（分子量极小 138 Da，穿透力极强）',
      elimination: '>90% 经肾小球滤过原形排泄',
      proteinBinding: '几乎不结合 (~0%)',
      csfPenetration: '极佳（脑膜炎及骨/肺组织穿透优异）'
    },
    standardDosing: {
      nmpa: '常规 4–12 g/日，分 2–3 次静滴；重症感染可达 16 g/日（4 g q6h）。',
      guideline: '🔥 国内及欧洲 ICU 用于 CRE/CRPA/MRSA 联合挽救方案：常用 4 g q6h 或 4–8 g q8h（16–24 g/日）；⚠️ 切忌单药治疗重症感染（极易快速诱导耐药）！',
      note: '🚨 ICU 极大隐患：【高钠负荷】与【低钾血症】！每 4 g 磷霉素钠含钠高达 ~1.32 g (57.6 mmol Na+)，心衰/脑水肿/高钠血症患者务必核算每日入钠量！'
    },
    administration: '每 4 g 需用 ≥100–250 mL 5% GS（推荐 GS 以减少额外入钠！）静滴 1–2 h。',
    renal: {
      summary: '几乎完全经肾排泄，CrCl ≤40 mL/min 需显著减量，同时严密监测血钠与血钾！',
      tiers: [
        { key: 'normal', label: 'CrCl > 40 mL/min', level: 'safe', nmpa: '4 g q6–8h（12–16 g/日）', guideline: '重症联合耐药菌可达 16–24 g/日' },
        { key: 'crcl_30_50', label: 'CrCl 30–40 mL/min', level: 'caution', nmpa: '首剂全量，维持减至常规的 70%（约 4 g q8–12h）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '首剂全量，维持减至常规的 30%–50%（CrCl 20–30：4 g q12h；CrCl 10–20：2–4 g q12–24h）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '维持减至常规的 20%（约 2 g q24h），警惕高钠容量超负荷！' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '极易被血透清除 (>70%)，每次血透结束后给药 2–4 g' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '分子极小、不结合蛋白，CRRT 清除率极高（接近正常肾功）！重症常用 4 g q6–8h（或 8 g q12h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '2 g q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '重症可 4 g q6h 至 8 g q8h' }
      ]
    },
    hepatic: {
      summary: '不经肝脏代谢，肝功能不全无需调整剂量（但肝硬化腹水患者需警惕高钠负荷）。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '无需减量，但注意高钠加重腹水/水肿' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '无需减量，严格评估钠负荷及低钾风险' }
      ]
    },
    special: {
      adverseEffects: '🚨 高钠血症、容量超负荷（心衰/肺水肿加重）、顽固性低钾血症（排钾增加，需常规补钾监测电解质）；胃肠道反应。',
      interactions: '与其他抗菌药（碳青霉烯、多黏菌素、CAZ-AVI、氨基糖苷类）常具协同作用。'
    },
    references: [
      'NMPA 注射用磷霉素钠说明书',
      '欧洲临床微生物与感染病学会 (ESCMID) 静脉磷霉素共识',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)'
    ]
  },
  {
    id: 'minocycline',
    name: '米诺环素',
    englishName: 'Minocycline',
    pinyin: 'mnhs minuohuansu mlm meilimi',
    brands: ['美满 (口服原研)', '国产盐酸米诺环素胶囊 / 注射用盐酸米诺环素 (静脉)'],
    category: 'mdr_gn',
    isDomesticFeatured: false,
    spectrum: ['CRAB (耐碳青霉烯鲍曼，高剂量联合核心药!)', '嗜麦芽窄食单胞菌 (一线替代!)', 'MRSA', '非典型病原体/立克次体', '❌ 铜绿假单胞菌天然耐药'],
    pkpd: {
      type: '浓度+时间依赖性 (fAUC/MIC，高脂溶性，组织与中枢穿透优于多西环素)',
      elimination: '主要经肝脏代谢及胆汁/粪便排泄，仅 ~5%–12% 经肾原形排泄',
      proteinBinding: '~76%',
      csfPenetration: '四环素类中穿透最好，可用于部分耐药菌中枢联合'
    },
    standardDosing: {
      nmpa: '常规感染：首剂 200 mg，随后 100 mg q12h PO 或 IV（静滴 ≥60 min）。',
      guideline: '🔥 2024 IDSA 指南：治疗重症 **CRAB** 或 **嗜麦芽窄食单胞菌** 感染时，推荐【高剂量方案】：**200 mg q12h** IV 或 PO（通常作为联合方案的一部分，例如联用高剂量氨苄西林舒巴坦或头孢地尔）。',
      note: '口服生物利用度高达 95%–100%！ICU 患者若无静脉制剂，经胃管鼻饲 200 mg q12h 同样可达到理想血药浓度（注意与含钙/铁/铝/镁的肠内营养或抑酸剂间隔 ≥2 h）。'
    },
    administration: '静脉制剂用 NS 或 5% GS 100–500 mL 稀释后缓慢静滴 ≥60 min（避免静脉炎）；口服需足量温水送服防食管溃疡，且避开多价金属离子。',
    renal: {
      summary: '🔥 优势：极少经肾排泄，【所有程度肾功能不全、血透及 CRRT 均无需减量】！（老版四环素说明书提示肾损限 ≤200 mg/日防抗合成代谢致尿素氮升高，但现代指南抗 CRAB 仍可用全量并监测 BUN）。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '100 mg q12h', guideline: '重症 CRAB / 嗜麦芽：200 mg q12h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（监测 BUN）', guideline: '重症 CRAB 可继续 200 mg q12h，监测尿素氮变化' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '说明书提示总日剂量一般 ≤200 mg/日防氮质血症加重', guideline: '重症 CRAB 权衡利弊仍可用 100–200 mg q12h，密切监测 BUN/肌酐' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '日剂量建议 ≤200 mg/日，监测氮质血症' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '无需减量（100–200 mg q12h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '经肝脏代谢，轻中度肝损无需调整；重度肝损 (Child-Pugh C) 慎用并监测肝酶。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '一般无需调整，监测肝功能' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '谨慎使用，监测肝酶（可考虑维持 100 mg q12h）' }
      ]
    },
    special: {
      adverseEffects: '前庭神经反应（头晕、眩晕、共济失调，女性较常见，停药可逆）、皮肤/黏膜色素沉着（长疗程）、胃肠道反应、偶见药物性狼疮或自身免疫性肝炎。',
      interactions: '口服时严禁与钙剂、铁剂、镁/铝抗酸药、铋剂同服（螯合导致吸收骤降，需间隔 ≥2 h）；增强华法林抗凝作用。'
    },
    references: [
      'NMPA 盐酸米诺环素胶囊/注射剂说明书',
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'omadacycline',
    name: '奥马环素',
    englishName: 'Omadacycline',
    pinyin: 'amhs aomahuansu nzl niuzaile nuzyra',
    brands: ['纽再乐 / Nuzyra (再鼎医药，中国获批新一代氨甲基环素)'],
    category: 'mdr_gn',
    isDomesticFeatured: true,
    spectrum: ['社区获得性肺炎 (CAP，含耐药肺链/非典型病原体)', 'MRSA 皮肤软组织感染', '脓肿分枝杆菌 (NTM 联合核心新药!)', '❌ 铜绿/变形杆菌/摩根菌天然耐药'],
    pkpd: {
      type: '浓度+时间依赖性 (fAUC/MIC，肺泡上皮衬液及巨噬细胞浓度极高！)',
      elimination: '主要经胆汁/粪便原形排泄 (~81%)，肾排泄仅 ~14%，不经 CYP450 代谢',
      proteinBinding: '极低 (~20%)',
      csfPenetration: '较低'
    },
    standardDosing: {
      nmpa: '【静脉】第 1 天负荷 200 mg IV（静滴 60 min）或 100 mg q12h × 2 剂（静滴 30 min）；第 2 天起维持 **100 mg q24h IV**（静滴 30 min）。【口服序贯】维持 **300 mg q24h PO**（⚠️ 必须严格空腹：服药前禁食 ≥4 h，服药后 2 h 禁食、4 h 内禁乳制品/钙铁剂！）。',
      guideline: '🔥 临床优势：克服外排泵与核糖体保护两种四环素耐药机制，**每日仅需 1 次给药**，且**肝肾功能不全均无需调整剂量**；近年来在非结核分枝杆菌（尤其脓肿分枝杆菌肺病）治疗中地位迅速上升。'
    },
    administration: 'NS 或 5% GS 100 mL 稀释（❌ 不可用含钙溶液如乳酸林格氏液！）；200 mg 静滴 60 min，100 mg 静滴 30 min。',
    renal: {
      summary: '🔥 优势：【任何程度肾功能不全及血透均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '负荷 200 mg，维持 100 mg q24h IV（或 300 mg q24h PO）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '血透清除极少 (<8%)，无需调整，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '非肾途径消除为主，预计无需调整（100 mg q24h IV）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '🔥 优势：说明书明确【Child-Pugh A / B / C 轻、中、重度肝功能不全均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'safe', nmpa: '无需调整（监测转氨酶即可）' }
      ]
    },
    special: {
      adverseEffects: '轻中度恶心呕吐（口服负荷期较明显，静脉耐受性佳）、转氨酶轻度升高、高血压/心率轻度加快（与 M2 受体拮抗有关）；暂未见替加环素样显著低纤维蛋白原血症警示。',
      interactions: '非 CYP450 底物，药物相互作用极少；口服严格避开食物、乳制品及钙/铁/镁/铝制剂；增强华法林抗凝作用。'
    },
    references: [
      'NMPA 注射用甲苯磺酸奥马环素及片剂说明书（纽再乐）',
      'FDA Nuzyra Prescribing Information',
      'Sanford Guide 热病 (第54版)'
    ]
  }
];
