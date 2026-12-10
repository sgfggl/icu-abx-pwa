export const ANTIFUNGALS = [
  {
    id: 'voriconazole',
    name: '伏立康唑',
    englishName: 'Voriconazole',
    pinyin: 'flkz fulikangzuo wf weifan',
    brands: ['威凡 (原研)', '伏尔康 / 晋城海斯等 (国产)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['侵袭性曲霉病 (一线首选!)', '氟康唑耐药念珠菌', '镰刀菌/赛多孢霉', '❌ 对毛霉目无效!'],
    pkpd: {
      type: '非线性药代动力学！AUC/MIC 依赖性（极度受 CYP2C19 基因多态性影响，亚洲人慢代谢比例高 ~15%–20%）',
      elimination: '主要经肝脏 CYP2C19 (主)、CYP2C9、CYP3A4 代谢，肾原形排泄 <2%',
      proteinBinding: '~58%',
      csfPenetration: '极佳（中枢曲霉病首选）'
    },
    standardDosing: {
      nmpa: '【静脉】第 1 天负荷 6 mg/kg q12h × 2 剂，第 2 天起维持 4 mg/kg q12h IV（静滴 1–2 h，最大滴速 3 mg/kg/h）。【口服 ≥40 kg】第 1 天 400 mg q12h，维持 200 mg q12h PO（餐前 1 h 或餐后 1 h 空腹服）。',
      guideline: '🔥 中国伏立康唑个体化用药指南：强烈建议所有 ICU 患者在用药第 3–5 天查稳态谷浓度 TDM（目标 1.0–5.5 mg/L，亚洲人群推荐 0.5–5.0 mg/L，>5.5 mg/L 神经/肝毒性陡增）！',
      note: '🚨 ICU 两大必背红线：① 静脉剂型含环糊精 (SBECD)，CrCl <50 慎用静脉改口服；② Child-Pugh A/B 肝损维持量必须减半！'
    },
    administration: '静滴 1–2 h（严禁静推）；口服需空腹（高脂餐降低吸收 ~24%）。',
    renal: {
      summary: '🚨 静脉制剂含辅料【磺丁基-β-环糊精 (SBECD)】经肾排泄！CrCl <50 尽量改口服；若 ICU 患者无法口服且收益大于风险，近年研究显示短疗程静脉或 CRRT 下使用多可耐受（CRRT 可清除 SBECD）。',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 50 mL/min', level: 'safe', nmpa: '静脉/口服均按常规负荷与维持剂量' },
        { key: 'crcl_30_50', label: 'CrCl 30–49 mL/min', level: 'caution', nmpa: '说明书：CrCl <50 时静脉辅料 SBECD 蓄积，应尽量改为口服制剂（口服无需调量）！', guideline: '若胃肠功能障碍无法口服、且为危及生命的曲霉感染，经评估获益>风险后可谨慎短期静脉给药（监测肾功），或改用艾沙康唑/两性霉素 B 脂质体' },
        { key: 'crcl_10_30', label: 'CrCl 10–29 mL/min', level: 'danger', nmpa: '避免静脉给药，首选口服制剂（200 mg q12h）或换药' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '避免静脉给药，首选口服制剂（口服无需调量）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '口服无需调整；静脉仅在无口服途径时权衡使用（血透可部分清除 SBECD）' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 中国 CRRT 共识：伏立康唑本身不被 CRRT 清除，但辅料 SBECD 可被 CRRT 有效清除！因此 CRRT 期间静脉按常规剂量（负荷 6 mg/kg q12h 后 4 mg/kg q12h）相对安全，务必监测 TDM' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '首选口服制剂，无需调量' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '非肾脏清除，无需因 ARC 加量（以 TDM 为准）' }
      ]
    },
    hepatic: {
      summary: '🚨 高度依赖肝脏代谢！轻中度肝硬化 (Child-Pugh A / B) 负荷剂量不变，【维持剂量直接减半】！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '负荷 6 mg/kg q12h，维持 4 mg/kg q12h（口服 200 mg q12h）' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'caution', nmpa: '负荷剂量不变（6 mg/kg q12h），维持剂量减半（2 mg/kg q12h IV 或 100 mg q12h PO）！' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '负荷剂量不变（6 mg/kg q12h），维持剂量减半（2 mg/kg q12h IV 或 100 mg q12h PO）！强烈建议 TDM' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'danger', nmpa: '缺乏充分研究，仅在获益明确大于风险时慎用，维持剂量至少减半至 1/3–1/2（如 1–2 mg/kg q12h 或 q24h），必须严密监测肝功及 TDM！' }
      ]
    },
    special: {
      tdm: '🔥 必查项目！稳态谷浓度（第 3–5 天给药前）：目标 1.0–5.0 mg/L（<1.0 疗效差，>5.5 幻觉/脑病/肝损风险陡增）。',
      obesity: '按调整体重 (AdjBW) 计算静脉剂量，防按实际体重过量中毒。',
      adverseEffects: '⚠️ 视觉障碍（畏光、视物模糊、色觉改变，常见且多可逆）、中枢神经毒性（视幻觉、谵妄，ICU 极易误诊为 ICU 谵妄！）、肝毒性、QT 间期延长、光敏皮炎。',
      interactions: '🚨 强效 CYP2C19/2C9/3A4 抑制剂！与他克莫司/环孢素（血药浓度暴增需大幅减量）、华法林、咪达唑仑、胺碘酮、利福平（禁用！）、糖皮质激素、质子泵抑制剂均有重大相互作用，合用前必核查！'
    },
    references: [
      'NMPA 注射用伏立康唑说明书（威凡）',
      '中国药理学会伏立康唑个体化用药指南 (2018/2023更新)',
      'IDSA 曲霉病诊治指南',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)'
    ]
  },
  {
    id: 'caspofungin',
    name: '卡泊芬净',
    englishName: 'Caspofungin',
    pinyin: 'kbfj kabofenjing kss kesaisi',
    brands: ['科赛斯 (原研)', '恒瑞 / 齐鲁 / 正大天晴 (国产)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['念珠菌血症/侵袭性念珠菌病 (ICU一线首选!)', '侵袭性曲霉病 (挽救/联合)', '❌ 隐球菌/毛霉/镰刀菌天然耐药!'],
    pkpd: {
      type: '浓度依赖性 (Cmax/MIC, AUC/MIC)',
      elimination: '主要经肝脏缓慢水解及 N-乙酰化代谢，肾原形排泄极少 (~1.4%)',
      proteinBinding: '极高 (~97%)',
      csfPenetration: '极差（❌ 不用于中枢念珠菌感染、眼内炎或尿路念珠菌感染！）'
    },
    standardDosing: {
      nmpa: '第 1 天负荷 70 mg IV，第 2 天起维持 50 mg q24h IV（静滴 ≥1 h）。',
      guideline: '🔥 体重 >80 kg 或联用强效酶诱导剂（利福平、苯妥英、卡马西平、地塞米松等）：维持剂量应增至 70 mg q24h！ICU 低白蛋白血症患者游离药物清除可能加快，部分专家支持重症维持 70 mg q24h。',
      note: '🔥 肾毒性几乎为零、药物相互作用远少于三唑类，是 ICU 血流动力学不稳定/念珠菌血症的绝对一线主力！'
    },
    administration: '只能用 NS 或乳酸林格氏液稀释（❌ 严禁使用含葡萄糖的稀释液！会沉淀失活！），静滴 1 h。',
    renal: {
      summary: '🔥 优势：【任何程度肾功能不全、血透及 CRRT 均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '负荷 70 mg，维持 50 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '无需调整（负荷 70 mg，维持 50 mg q24h；重症/高体重可 70 mg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '⚠️ 重点考点：Child-Pugh B 级说明书建议维持量减至 35 mg q24h；但 ICU 低白蛋白血症患者过度减量可能导致暴露不足，需结合临床权衡！',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '负荷 70 mg，维持 50 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整（负荷 70 mg，维持 50 mg q24h）' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '说明书：负荷 70 mg 不变，维持剂量减至 35 mg q24h！', guideline: '🔥 ICU 共识提醒：若患者并非真性肝硬化，仅因重症低白蛋白/高胆红素导致 Child-Pugh 评分达 B 级，减至 35 mg 可能导致谷浓度不达标！非肝硬化 ICU 患者可考虑维持 50 mg q24h 并监测肝酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏充分临床经验，维持 35 mg q24h 并严密监测肝功能' }
      ]
    },
    special: {
      adverseEffects: '总体耐受性极佳！偶见肝酶一过性轻度升高、发热、静脉炎、组胺介导皮疹。',
      interactions: '与环孢素合用可轻度升高转氨酶（监测肝功即可，非绝对禁忌）；与他克莫司合用可能使他克莫司谷浓度下降 ~20%（监测浓度）；与利福平/苯妥英/地塞米松合用需加量至 70 mg q24h。'
    },
    references: [
      'NMPA 注射用醋酸卡泊芬净说明书（科赛斯）',
      'IDSA 念珠菌病临床实践指南',
      '中国成人念珠菌病诊断与治疗专家共识 (2020)'
    ]
  },
  {
    id: 'micafungin',
    name: '米卡芬净',
    englishName: 'Micafungin',
    pinyin: 'mkfj mikafenjing mkm mikaimin',
    brands: ['米开民 (原研)', '豪森 / 齐鲁等 (国产)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['侵袭性念珠菌病/念珠菌血症 (一线)', '食管念珠菌病', '侵袭性曲霉病', '❌ 隐球菌/毛霉无效'],
    pkpd: {
      type: '浓度依赖性 (无需负荷剂量！)',
      elimination: '肝脏非 CYP 途径代谢，主要经胆汁/粪便排泄 (~71%)，肾原形排泄 <1%',
      proteinBinding: '>99%',
      csfPenetration: '极差（不用于 CNS 或尿路感染）'
    },
    standardDosing: {
      nmpa: '念珠菌血症/侵袭性念珠菌病：100 mg q24h IV（无需负荷剂量，静滴 1 h）；食管念珠菌病 150 mg q24h；曲霉病/重症难治可达 150–300 mg q24h。',
      guideline: '与卡泊芬净相比：无需首剂负荷、轻中度肝损无需减量、且几乎无环孢素/他克莫司相互作用（仅需监测硝苯地平/西罗莫司）。'
    },
    administration: 'NS 或 5% GS 100 mL 稀释（配制时轻柔旋转勿剧烈振摇防起泡），避光静滴 1 h。',
    renal: {
      summary: '不经肾排泄，【所有程度肾功能不全、血透及 CRRT 均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '100 mg q24h（重症/曲霉 150 mg q24h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '无需调整（100–150 mg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损无需调整；重度肝损 (Child-Pugh C) 慎用并监测肝酶（EMA 曾提示动物肝肿瘤风险，重度肝损权衡使用）。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '100 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整（明显优于卡泊芬净的便利点）' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '重度肝损患者建议严密监测肝功能，权衡利弊使用（一般不需减量）' }
      ]
    },
    special: {
      adverseEffects: '肝酶升高、偶见溶血性贫血/血红蛋白尿（罕见）、皮疹、静脉炎。',
      interactions: '极少；与西罗莫司、硝苯地平、伊曲康唑合用时轻度增加后者暴露量。'
    },
    references: [
      'NMPA 注射用米卡芬净钠说明书（米开民）',
      'IDSA 念珠菌病临床实践指南'
    ]
  },
  {
    id: 'fluconazole',
    name: '氟康唑',
    englishName: 'Fluconazole',
    pinyin: 'fkz fukangzuo dfk dafukang',
    brands: ['大扶康 (原研)', '国产氟康唑氯化钠注射液'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['白念珠菌/热带/近平滑念珠菌', '隐球菌 (巩固/维持或联合)', '尿路念珠菌感染 (尿浓度极高!)', '❌ 克柔念珠菌天然耐药! ❌ 无曲霉活性!'],
    pkpd: {
      type: 'AUC/MIC 依赖性（口服生物利用度 >90%，IV/PO 等效转换）',
      elimination: '约 80% 经肾原形排泄（尿中浓度极高！）',
      proteinBinding: '极低 (~11%)',
      csfPenetration: '极佳 (~60%–80%，隐球菌脑膜炎核心药)'
    },
    standardDosing: {
      nmpa: '侵袭性念珠菌病：首剂负荷 800 mg (12 mg/kg)，随后 400 mg (6 mg/kg) q24h IV/PO。轻中度/尿路念珠菌：200–400 mg q24h。',
      guideline: '🔥 ICU 念珠菌血症降阶梯治疗（药敏证实氟康唑敏感且血培养转阴、血流动力学稳定后）首选；泌尿道症状性念珠菌感染首选（棘白菌素在尿中几乎无活性）。'
    },
    administration: '原液静滴，滴速 ≤200 mg/h（即 400 mg 静滴 ≥2 h）。',
    renal: {
      summary: '高度经肾排泄，CrCl ≤50 mL/min 维持剂量减半！⚠️ 但 CRRT 清除率极高，CRRT 时绝对不能减半，反而需全量或加量！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '负荷 800 mg，维持 400 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl ≤ 50 mL/min', level: 'caution', nmpa: '首剂负荷不变，后续维持剂量减半（50%）：200 mg q24h' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '首剂负荷不变，维持减半：200 mg q24h' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '维持减半：200 mg q24h（或 400 mg q48h）' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '每次血透清除约 50%：每次血透结束后给予 100% 常规单次剂量（400 mg），非透析日可减半或按透析频率给药' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '🔥 ICU 高频避坑点！氟康唑分子小、蛋白结合率极低，CRRT 清除率常【高于正常肾脏】！中国 CRRT 共识推荐：负荷 800 mg，维持 400–800 mg q24h（切勿减半至 200 mg！）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '维持减半：200 mg q24h' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'caution', nmpa: '常规 400 mg q24h', guideline: '重症感染可维持 600–800 mg q24h' }
      ]
    },
    hepatic: {
      summary: '肝功能不全一般无需调整剂量，但具潜在肝毒性需监测转氨酶。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整，监测肝功' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'caution', nmpa: '无需减量，密切监测肝功' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '谨慎使用，警惕药物性肝损伤' }
      ]
    },
    special: {
      adverseEffects: '肝酶升高/药物性肝损伤、QT 间期延长（低钾时风险高）、胃肠道不适。',
      interactions: '⚠️ CYP2C9 / CYP2C19 / CYP3A4 抑制剂：显著升高华法林、他克莫司、环孢素、苯妥英、咪达唑仑及他汀浓度！'
    },
    references: [
      'NMPA 氟康唑氯化钠注射液说明书（大扶康）',
      '中国重症患者 CRRT 抗菌药物剂量调整专家共识 (2023)',
      'IDSA 念珠菌病临床实践指南'
    ]
  },
  {
    id: 'liposomal-amphotericin-b',
    name: '两性霉素B脂质体',
    englishName: 'Liposomal Amphotericin B (L-AmB)',
    pinyin: 'lxmsbzzt liangxingmeisubzhizhiti abs anbisu abcd',
    brands: ['安必素 (原研 L-AmB)', '石药/国产两性霉素B脂质体', '锋克松 (国产 ABCD 胆固醇硫酸酯复合物)'],
    category: 'antifungal',
    isDomesticFeatured: true,
    spectrum: ['最广谱抗真菌药!', '毛霉病 (一线首选!)', '隐球菌脑膜炎 (诱导期一线)', '侵袭性曲霉/念珠菌/组织胞浆菌'],
    pkpd: {
      type: '浓度依赖性 (Cmax/MIC)',
      elimination: '网状内皮系统摄取与缓慢非肾/非肝降解清除',
      proteinBinding: '>90%',
      csfPenetration: '隐球菌脑膜炎时组织穿透有效'
    },
    standardDosing: {
      nmpa: '【原研安必素 / 仿制 L-AmB】经验性治疗 3 mg/kg q24h；侵袭性曲霉/隐球菌 3–5 mg/kg q24h；毛霉病 5–10 mg/kg q24h（静滴 2 h）。',
      guideline: '🔥 国内制剂极易混淆警示！务必核对包装：① 经典两性霉素 B 脱氧胆酸盐 (AmB-D)：仅 0.5–1 mg/kg/日；② 原研/仿制真实 L-AmB（安必素等）：3–5 mg/kg/日；③ 国产两性霉素 B 胆固醇硫酸酯复合物 (ABCD，锋克松)：3–4 mg/kg/日；④ 早期国产“脂质体”(锋克松/立迈青等旧工艺，规格 10mg)：说明书仅 1–3 mg/kg/日。切勿混用剂量！',
      note: '肾毒性远低于普通两性霉素 B 脱氧胆酸盐，但仍需严密补钾补镁及监测肾功能！'
    },
    administration: '只能用 5% GS 稀释（❌ 严禁使用 NS 及电解质溶液，否则沉淀！）；输注前用 5% GS 冲管，静滴 2 h；ABCD 输液反应较明显，常需提前予解热镇痛/抗组胺/小剂量激素预处理。',
    renal: {
      summary: '不依赖肾脏排泄，肾功能不全/血透/CRRT 均【无需减量】；但仍具一定肾毒性，用药期间需水化、监测肌酐及血钾/血镁。',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '3–5 mg/kg q24h（毛霉 5–10 mg/kg q24h）' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'caution', nmpa: '无需减量，密切监测血肌酐、血钾及血镁' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'caution', nmpa: '无需减量（若用药后肌酐进行性升高，权衡减量或换用棘白菌素/三唑类）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'caution', nmpa: '无需减量，监测电解质与肾功能' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整，透析后给药或常规给药均可' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '不被 CRRT 清除，维持原剂量（3–5 mg/kg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '肝功能不全无需调整剂量，但需监测肝酶及胆红素。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '无需减量，密切监测肝功及胆汁淤积指标' }
      ]
    },
    special: {
      adverseEffects: '🚨 顽固性低钾血症与低镁血症（肾小管失钾失镁，ICU 务必每日监测并积极补钾补镁！）、肾功能损害、寒战高热/胸闷输液反应、贫血。',
      interactions: '避免联用其他肾毒性药（氨基糖苷类、环孢素、多黏菌素）；低钾可加重洋地黄中毒及心律失常。'
    },
    references: [
      'NMPA 注射用两性霉素B脂质体（安必素）及 ABCD（锋克松）说明书',
      'ECMM/MSG 毛霉病全球诊治指南',
      '中国隐球菌性脑膜炎诊治专家共识'
    ]
  },
  {
    id: 'posaconazole',
    name: '泊沙康唑',
    englishName: 'Posaconazole',
    pinyin: 'bskz boshakangzuo nkf nuokefei',
    brands: ['诺科飞 (原研)', '正大天晴/奥赛康等 (国产注射液/肠溶片)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['侵袭性曲霉病 (一线替代)', '毛霉病 (降阶梯/挽救一线!)', '耐药念珠菌', '高危血液病预防'],
    pkpd: {
      type: 'AUC/MIC 依赖性',
      elimination: '主要经粪便原形排泄 (~71%) 及 UGT1A4 葡萄糖醛酸化，肾排泄极少 (~13%，几乎无原形)',
      proteinBinding: '>98%',
      csfPenetration: '较低（中枢感染通常不如伏立康唑）'
    },
    standardDosing: {
      nmpa: '【静脉注射液 / 肠溶片】第 1 天负荷 300 mg q12h × 2 剂，第 2 天起维持 300 mg q24h（静脉需经中心静脉静滴 90 min！）。',
      guideline: '⚠️ 区分三种剂型：静脉注射液 (300 mg) 与肠溶片 (300 mg) 剂量一致；老版口服混悬液吸收极不稳定且剂量不同（200 mg tid/qid），切勿混淆！'
    },
    administration: '🚨 静脉制剂必须经【中心静脉导管】缓慢静滴 90 min（外周静脉单次紧急使用需稀释且极易致严重静脉炎！）；可用 NS 或 5% GS 稀释。',
    renal: {
      summary: '🚨 同伏立康唑：静脉注射液含【环糊精 (SBECD)】！CrCl <50 应尽量改用肠溶片口服（口服无需调量）。',
      tiers: [
        { key: 'normal', label: 'CrCl ≥ 50 mL/min', level: 'safe', nmpa: '静脉/肠溶片均 300 mg q12h × 1天，后 300 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–49 mL/min', level: 'caution', nmpa: '说明书：CrCl <50 静脉辅料 SBECD 蓄积，应优先改用口服肠溶片（300 mg q24h）！', guideline: '若不能口服且获益大于风险，可谨慎静脉使用并监测血肌酐' },
        { key: 'crcl_10_30', label: 'CrCl 10–29 mL/min', level: 'danger', nmpa: '避免静脉制剂，改用口服肠溶片（无需调量）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'danger', nmpa: '避免静脉制剂，改用口服肠溶片' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'caution', nmpa: '口服肠溶片无需调量；避免静脉制剂' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'caution', nmpa: '说明书无 CRRT 推荐', guideline: '原药几乎不被 CRRT 清除，SBECD 可被 CRRT 部分清除；CRRT 期间若必须静脉可用 300 mg q24h 并监测肾功及 TDM' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'caution', nmpa: '优先口服肠溶片，无需调量' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻至重度肝功能不全 (Child-Pugh A/B/C) 说明书均无需调整剂量，但需监测肝功能。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '负荷 300 mg q12h，维持 300 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '无需调整，监测肝酶' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '说明书无需减量，但重度肝损暴露可能轻度升高，密切监测肝功及 TDM' }
      ]
    },
    special: {
      tdm: '预防目标谷浓度 >0.7 mg/L；治疗侵袭性真菌病目标谷浓度 >1.0–1.25 mg/L（长期 >3.75 mg/L 警惕假性醛固酮增多症）。',
      adverseEffects: '肝酶升高、QT 间期延长、低钾血症/高血压（泊沙康唑特有的假性醛固酮增多症）、外周静滴致严重静脉炎。',
      interactions: '⚠️ 强效 CYP3A4 抑制剂（但不抑制 CYP2C19/2C9，相互作用略少于伏立康唑）：显著升高他克莫司、环孢素、西罗莫司、咪达唑仑、维奈克拉浓度！'
    },
    references: [
      'NMPA 泊沙康唑注射液及肠溶片说明书（诺科飞）',
      'ECMM/MSG 毛霉病全球诊治指南'
    ]
  },
  {
    id: 'isavuconazole',
    name: '艾沙康唑',
    englishName: 'Isavuconazole (Isavuconazonium Sulfate)',
    pinyin: 'askz aishakangzuo kxb kangxinbo cresemba',
    brands: ['康新博 / Cresemba (辉瑞，中国获批新一代三唑类)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    spectrum: ['侵袭性曲霉病 (一线首选，疗效非劣效于伏立康唑且毒性显著更低!)', '侵袭性毛霉病 (一线/挽救核心药!)', '念珠菌/隐球菌(有活性)'],
    pkpd: {
      type: '线性药代动力学！AUC/MIC 依赖性（血药浓度可预测性极强，常规无需 TDM；口服生物利用度 ~98%）',
      elimination: '前药迅速水解为艾沙康唑，经肝脏 CYP3A4/5 及 UGT 代谢，肾原形排泄 <1%',
      proteinBinding: '>99%',
      csfPenetration: '脑组织渗透良好（可用于中枢曲霉/毛霉感染）'
    },
    standardDosing: {
      nmpa: '【静脉 / 口服等效】负荷剂量：艾沙康唑 **200 mg**（相当于硫酸艾沙康唑铵 372 mg）**q8h × 6 剂（前 48 小时）**；维持剂量：负荷最后一剂 12–24 h 后 **200 mg q24h** IV（静滴 ≥1 h）或 PO（随餐/空腹均可！）。',
      guideline: '🔥 ICU 肾功能不全/老年/肝酶轻度升高曲霉或毛霉患者的极佳选择！三大核心优势：① **静脉制剂不含环糊精 (SBECD)**，CrCl <50 甚至肾衰均可安全静脉用！② **不延长 QTc（反而轻度缩短 QTc）**！③ 肝毒性、视幻觉与药物相互作用均显著少于伏立康唑！'
    },
    administration: 'NS 或 5% GS 250 mL 稀释，必须使用带 **0.2–1.2 μm 终端精密过滤器**的输液管路静滴 ≥1 h（防微粒析出）；口服不受进食和胃酸影响。',
    renal: {
      summary: '🔥 ICU 重大优势：静脉制剂【不含环糊精 (SBECD)】且经肾原形排泄 <1%，【所有程度肾功能不全、血透及 CRRT 均无需调整剂量】！',
      tiers: [
        { key: 'normal', label: 'CrCl > 50 mL/min', level: 'safe', nmpa: '负荷 200 mg q8h × 6 剂，维持 200 mg q24h' },
        { key: 'crcl_30_50', label: 'CrCl 30–50 mL/min', level: 'safe', nmpa: '无需调整（可放心静脉给药，无环糊精蓄积！）' },
        { key: 'crcl_10_30', label: 'CrCl 10–30 mL/min', level: 'safe', nmpa: '无需调整（静脉/口服均安全）' },
        { key: 'crcl_lt_10', label: 'CrCl < 10 mL/min', level: 'safe', nmpa: '无需调整' },
        { key: 'ihd', label: '间歇性血液透析 (IHD)', level: 'safe', nmpa: '不被血透清除，无需调整，无需透析后追加' },
        { key: 'crrt', label: 'CRRT (CVVH / CVVHDF)', level: 'safe', nmpa: '蛋白结合率 >99%，CRRT 清除极少，按常规剂量（负荷后 200 mg q24h）' },
        { key: 'capd', label: '腹膜透析 (CAPD)', level: 'safe', nmpa: '无需调整' },
        { key: 'arc', label: '肾功能亢进 (CrCl > 130)', level: 'safe', nmpa: '无需调整' }
      ]
    },
    hepatic: {
      summary: '轻中度肝损 (Child-Pugh A / B) 无需调整剂量；重度肝损 (Child-Pugh C) 缺乏充分研究，慎用并监测肝功。',
      tiers: [
        { key: 'normal', label: '肝功能正常', level: 'safe', nmpa: '负荷后 200 mg q24h' },
        { key: 'cp_a', label: 'Child-Pugh A 级', level: 'safe', nmpa: '无需调整' },
        { key: 'cp_b', label: 'Child-Pugh B 级', level: 'safe', nmpa: '说明书：轻至中度肝损无需调整（暴露量约增高 2 倍，但临床耐受良好，监测肝酶即可）' },
        { key: 'cp_c', label: 'Child-Pugh C 级', level: 'caution', nmpa: '缺乏充分研究，仅在获益大于风险时使用，密切监测肝功（有条件可查 TDM 评估是否减量）' }
      ]
    },
    special: {
      tdm: '线性药代、个体差异小，常规无需 TDM；重症 ECMO、极度肥胖或 Child-Pugh C 级可查谷浓度（参考目标 2–5 mg/L）。',
      adverseEffects: '总体耐受性显著优于伏立康唑；偶见轻度肝酶升高、恶心腹泻、低钾血症、外周水肿；⚠️ 家族性短 QT 综合征患者禁用（可剂量依赖性缩短 QTc）。',
      interactions: '中效 CYP3A4 抑制剂（弱于伏立康唑/泊沙康唑）：严禁与强效 CYP3A4 抑制剂（酮康唑）或强效诱导剂（利福平、卡马西平、长效巴比妥）合用；与他克莫司/西罗莫司/环孢素合用时仍需监测免疫抑制剂血药浓度。'
    },
    references: [
      'NMPA 注射用硫酸艾沙康唑铵及胶囊说明书（康新博）',
      'ECMM/MSG 毛霉病全球诊治指南',
      'IDSA 曲霉病诊治指南'
    ]
  }
];
