export const PATHOGEN_CATEGORIES = [
  { id: 'all', label: '全部病原体' },
  { id: 'polymicrobial', label: '混合/共生感染' },
  { id: 'mdr_gn', label: '耐药G-菌' },
  { id: 'gram_pos', label: 'G+球菌' },
  { id: 'fungal', label: '侵袭性真菌' },
  { id: 'atypical', label: '非典型/厌氧' },
  { id: 'viral', label: '重症病毒' }
];

export const PATHOGENS = [
  {
    id: 'crab',
    name: '耐碳青霉烯鲍曼不动杆菌 (CRAB)',
    englishName: 'Carbapenem-Resistant Acinetobacter baumannii',
    keywords: 'crab ab baoman budongganjun 鲍曼 不动杆菌 耐药鲍曼',
    category: 'mdr_gn',
    urgency: 'danger',
    firstLine: '🔥 2024 IDSA 首选一线：【舒巴坦/度洛巴坦 (鼎优乐)】联合【碳青霉烯类（亚胺培南或美罗培南）】。',
    alternatives: '国内若暂无舒巴坦/度洛巴坦：推荐以【高剂量舒巴坦（如头孢哌酮/舒巴坦或单方舒巴坦，每日舒巴坦 ≥6–9 g）】为基石，联合以下至少一种活性药：硫酸多黏菌素 B（肺炎加雾化）、高剂量替加环素（100 mg q12h）、高剂量米诺环素（200 mg q12h）、依拉环素或头孢地尔。',
    pitfalls: '⚠️ 临床务必先鉴别【定植 vs 真性感染】（气道分泌物检出极易为定植）；避免单药治疗重症 CRAB；替加环素/米诺环素血药及尿浓度低，CRAB 血流感染慎单用。',
    drugIds: ['sulbactam-durlobactam', 'meropenem', 'cefoperazone-sulbactam', 'polymyxin-b', 'tigecycline', 'minocycline', 'eravacycline', 'cefiderocol'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)'
    ]
  },
  {
    id: 'cre-kpc',
    name: '产 KPC / OXA-48 碳青霉烯耐药肠杆菌 (CRE)',
    englishName: 'KPC / OXA-48-Producing CRE (K. pneumoniae, E. coli)',
    keywords: 'cre kpc oxa48 feike 肺克 肺炎克雷伯菌 大肠埃希菌 碳青霉烯耐药',
    category: 'mdr_gn',
    urgency: 'danger',
    firstLine: '🔥 一线首选：【头孢他啶/阿维巴坦 (思福妥)】（对 KPC 及 OXA-48 均强效，通常单药即可；重症脓毒性休克或高 MIC 可考虑联合氨曲南/磷霉素/阿米卡星）。',
    alternatives: '备选/挽救：头孢地尔；若药敏敏感且非血流/尿路感染，可用多黏菌素 B / 多黏菌素 E (CMS) 或高剂量替加环素 / 依拉环素联合碳青霉烯或磷霉素。',
    pitfalls: '🚨 务必先查【碳青霉烯酶型（胶体金/基因检测）】！头孢他啶阿维巴坦对产金属酶 (NDM/VIM/IMP) 完全无效！治疗中若复发需警惕 KPC 突变导致对 CAZ-AVI 耐药。',
    drugIds: ['ceftazidime-avibactam', 'cefiderocol', 'polymyxin-b', 'colistin-cms', 'tigecycline', 'eravacycline', 'fosfomycin-iv'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)'
    ]
  },
  {
    id: 'cre-mbl',
    name: '产金属酶 (NDM / VIM / IMP) CRE',
    englishName: 'Metallo-β-Lactamase (MBL) Producing CRE',
    keywords: 'mbl ndm vim imp cre jinshumei 金属酶 肠杆菌',
    category: 'mdr_gn',
    urgency: 'danger',
    firstLine: '🔥 2024 IDSA 一线首选二选一：①【头孢他啶/阿维巴坦 2.5 g q8h + 氨曲南 2 g q8h（同步静滴 2 h）】或固定复方【氨曲南/阿维巴坦】；②【头孢地尔】（静滴 3 h）。',
    alternatives: '若上述药物不可及：多黏菌素 B（尿路选 CMS）联合高剂量替加环素 / 依拉环素 / 磷霉素钠 / 阿米卡星（依药敏）。',
    pitfalls: '🚨 致命避坑：单用头孢他啶阿维巴坦或碳青霉烯对 NDM 金属酶完全无效！单用氨曲南又会被细菌同时携带的 ESBL/AmpC 水解，因此必须用【阿维巴坦保护氨曲南】！',
    drugIds: ['ceftazidime-avibactam', 'aztreonam', 'aztreonam-avibactam', 'cefiderocol', 'polymyxin-b', 'tigecycline'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)'
    ]
  },
  {
    id: 'dtr-pa',
    name: '难治性耐药铜绿假单胞菌 (DTR-PA / CRPA)',
    englishName: 'Difficult-to-Treat Resistant Pseudomonas aeruginosa',
    keywords: 'pa crpa dtrpa tonglv 铜绿 假单胞菌 耐药铜绿',
    category: 'mdr_gn',
    urgency: 'danger',
    firstLine: '🔥 2024 IDSA 一线首选：【头孢洛扎/他唑巴坦 (卓倍安，肺炎必须 3 g q8h)】或【头孢他啶/阿维巴坦】或【头孢地尔】（若产金属酶则首选头孢地尔）。',
    alternatives: '国内传统/挽救联合：硫酸多黏菌素 B（或 CMS，肺炎联合雾化）+ 磷霉素钠 / 阿米卡星 / 高剂量延长输注美罗培南或头孢他啶（按 MIC 决定）。',
    pitfalls: '🚨 铜绿假单胞菌对【厄他培南、头孢曲松、替加环素、依拉环素、奥马环素、米诺环素、莫西沙星】均天然耐药或无效！切勿误选！',
    drugIds: ['ceftolozane-tazobactam', 'ceftazidime-avibactam', 'cefiderocol', 'polymyxin-b', 'amikacin', 'fosfomycin-iv', 'meropenem'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国铜绿假单胞菌下呼吸道感染诊治专家共识'
    ]
  },
  {
    id: 'stenotrophomonas',
    name: '嗜麦芽窄食单胞菌',
    englishName: 'Stenotrophomonas maltophilia',
    keywords: 'sma smy shimaiya 嗜麦芽 窄食单胞菌',
    category: 'mdr_gn',
    urgency: 'caution',
    firstLine: '🔥 2024 IDSA 推荐【两药联合方案】（从以下药物任选其二）：① 高剂量【复方磺胺甲噁唑 (TMP 15–20 mg/kg/日)】；② 高剂量【米诺环素 (200 mg q12h)】；③【左氧氟沙星 (750 mg q24h)】；④【头孢地尔】；或直接选【头孢他啶/阿维巴坦 + 氨曲南】。',
    alternatives: '无法耐受磺胺/喹诺酮时：米诺环素 + 头孢地尔，或替加环素（高剂量）/ 依拉环素联合。',
    pitfalls: '🚨 对【所有碳青霉烯类（美罗培南、亚胺培南等）】天然耐药！ICU 长期用碳青霉烯后极易筛选出嗜麦芽；同时注意鉴别气道定植与真性感染。',
    drugIds: ['tmp-smx', 'minocycline', 'levofloxacin', 'cefiderocol', 'ceftazidime-avibactam', 'aztreonam'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国嗜麦芽窄食单胞菌感染诊治和防控专家共识'
    ]
  },
  {
    id: 'esbl-e',
    name: '产 ESBL 肠杆菌目 (大肠埃希菌 / 肺炎克雷伯菌)',
    englishName: 'ESBL-Producing Enterobacterales',
    keywords: 'esbl dachang feike 产esbl 大肠埃希菌 肺克',
    category: 'mdr_gn',
    urgency: 'caution',
    firstLine: '🔥 重症/血流感染/休克一线：【碳青霉烯类】（美罗培南 1 g q8h 或 亚胺培南 / 比阿培南）；病情稳定且无铜绿风险可降阶梯用【厄他培南 1 g q24h】。',
    alternatives: '非重症/尿路或已控制感染源的降阶梯：哌拉西林/他唑巴坦（MERINO 研究提示血流感染不如美罗培南）、头孢哌酮/舒巴坦、左氧氟沙星（药敏敏感时）或阿米卡星（单纯尿路）。',
    pitfalls: '⚠️ 即使体外药敏报告头孢曲松/头孢他啶/头孢吡肟敏感，重症产 ESBL 血流感染仍应首选碳青霉烯类，避免接种效应导致临床失败。',
    drugIds: ['meropenem', 'imipenem-cilastatin', 'biapenem', 'ertapenem', 'piperacillin-tazobactam', 'cefoperazone-sulbactam'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      'MERINO 临床试验及国内指南'
    ]
  },
  {
    id: 'ampc-e',
    name: '产诱导型 AmpC 肠杆菌 (阴沟 / 产气 / 柠檬酸杆菌)',
    englishName: 'AmpC β-Lactamase-Producing Enterobacterales',
    keywords: 'ampc yingou chanqi 阴沟肠杆菌 产气克雷伯菌 柠檬酸杆菌',
    category: 'mdr_gn',
    urgency: 'caution',
    firstLine: '🔥 2024 IDSA 一线首选：【头孢吡肟 (2 g q8h)】（对 AmpC 极稳定且不诱导产酶）；若 MIC ≥4 或危重脓毒性休克首选【碳青霉烯类（美罗培南 / 厄他培南）】。',
    alternatives: '非重症/口服降阶梯（依药敏）：复方磺胺甲噁唑 (TMP-SMX) 或 左氧氟沙星。',
    pitfalls: '🚨 经典临床大坑：阴沟肠杆菌/产气克雷伯菌/弗劳地柠檬酸杆菌即使初始药敏提示【头孢曲松、头孢他啶或哌拉西林他唑巴坦敏感】，治疗过程中极易诱导高产 AmpC 导致耐药失败，重症切勿选用三代头孢！',
    drugIds: ['cefepime', 'meropenem', 'ertapenem', 'tmp-smx', 'levofloxacin'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)'
    ]
  },
  {
    id: 'mrsa',
    name: '耐甲氧西林金黄色葡萄球菌 (MRSA)',
    englishName: 'Methicillin-Resistant Staphylococcus aureus',
    keywords: 'mrsa jinpujun 金葡菌 耐甲氧西林 葡萄球菌',
    category: 'gram_pos',
    urgency: 'danger',
    firstLine: '🔥 按感染部位精准选药：①【MRSA 肺炎 (HAP/VAP)】：首选【万古霉素（查 TDM）】或【利奈唑胺（肺穿透极佳）】；②【MRSA 血流感染/心内膜炎】：首选【万古霉素】或【高剂量达托霉素 (8–10 mg/kg q24h)】。',
    alternatives: '肾损高危/老年替代：【替考拉宁（务必高负荷 12 mg/kg q12h × 3–5剂）】；血小板减少/肾损且可口服序贯：【康替唑胺（优喜泰）】；皮肤软组织/CAP 可选奥马环素。',
    pitfalls: '🚨 绝对禁区：【达托霉素严禁用于 MRSA 肺炎】（被肺泡表面活性物质灭活）！同时避免万古霉素联用哌拉西林他唑巴坦（AKI 风险倍增，联用头孢吡肟或美罗培南更安全）。',
    drugIds: ['vancomycin', 'linezolid', 'daptomycin', 'teicoplanin', 'contezolid', 'norvancomycin'],
    references: [
      'IDSA MRSA 感染诊治指南',
      '中国万古霉素治疗药物监测指南 (2020)'
    ]
  },
  {
    id: 'vre',
    name: '耐万古霉素肠球菌 (VRE，主要为屎肠球菌)',
    englishName: 'Vancomycin-Resistant Enterococcus faecium',
    keywords: 'vre changqiujun 肠球菌 屎肠球菌 耐万古霉素',
    category: 'gram_pos',
    urgency: 'danger',
    firstLine: '🔥 一线首选：①【高剂量达托霉素 (8–12 mg/kg q24h)】（VRE 血流感染/心内膜炎，常联用氨苄西林或头孢洛林协同）；②【利奈唑胺 (600 mg q12h)】（肺炎、中枢、腹腔或达托霉素耐药时）。',
    alternatives: '腹腔/皮肤软组织：替加环素或依拉环素；口服序贯/不耐受利奈唑胺骨髓抑制时可评估康替唑胺（依药敏）。',
    pitfalls: '⚠️ 尿液或腹腔引流液检出 VRE 需先区分定植与感染；达托霉素治 VRE 血流感染必须给足 8–12 mg/kg 高剂量（6 mg/kg 易失败且诱发耐药）。',
    drugIds: ['daptomycin', 'linezolid', 'tigecycline', 'eravacycline', 'contezolid'],
    references: [
      'IDSA / Sanford Guide (第54版)'
    ]
  },
  {
    id: 'candida',
    name: '侵袭性念珠菌病 / 念珠菌血症',
    englishName: 'Invasive Candidiasis / Candidemia',
    keywords: 'candida nianzhujun 念珠菌 白色念珠菌 光滑念珠菌 热带念珠菌 克柔念珠菌',
    category: 'fungal',
    urgency: 'danger',
    firstLine: '🔥 ICU 一线绝对首选：【棘白菌素类】（卡泊芬净 70mg 负荷后 50mg q24h，或 米卡芬净 100mg q24h）。',
    alternatives: '① 血流动力学稳定、血培养转阴且药敏证实敏感（如白念/热带）→ 降阶梯为【氟康唑】；②【症状性尿路念珠菌感染】首选【氟康唑】（棘白菌素尿浓度极低无效！）；③【中枢/眼内炎】选【两性霉素 B 脂质体 ± 氟胞嘧啶】或【氟康唑/伏立康唑】。',
    pitfalls: '🚨 必查眼科会诊排眼内炎 + 尽早拔除中心静脉导管！克柔念珠菌对氟康唑天然耐药，光滑念珠菌常对氟康唑剂量依赖/耐药，经验期切忌单用氟康唑！',
    drugIds: ['caspofungin', 'micafungin', 'fluconazole', 'liposomal-amphotericin-b', 'voriconazole'],
    references: [
      'IDSA 念珠菌病临床实践指南',
      '中国成人念珠菌病诊断与治疗专家共识 (2020)'
    ]
  },
  {
    id: 'aspergillus',
    name: '侵袭性曲霉病 (IPA / 肺曲霉病)',
    englishName: 'Invasive Aspergillosis (Aspergillus fumigatus)',
    keywords: 'aspergillus qumei ipa 曲霉 烟曲霉 真菌肺炎',
    category: 'fungal',
    urgency: 'danger',
    firstLine: '🔥 一线首选三选一：【伏立康唑（查 TDM）】、【艾沙康唑（康新博，肾损/QT延长患者优选！）】或【泊沙康唑】。',
    alternatives: '三唑类耐药、严重肝损或不能耐受时：【两性霉素 B 脂质体 (3–5 mg/kg/日)】；重症难治挽救治疗可考虑【伏立康唑/艾沙康唑 + 棘白菌素（卡泊芬净/米卡芬净）】联合。',
    pitfalls: '⚠️ CrCl <50 且无法口服时，伏立康唑/泊沙康唑静脉含环糊精 (SBECD) 易蓄积，此时优先选【艾沙康唑（无环糊精）】或两性霉素 B 脂质体！',
    drugIds: ['voriconazole', 'isavuconazole', 'posaconazole', 'liposomal-amphotericin-b', 'caspofungin'],
    references: [
      'IDSA 曲霉病诊治指南',
      'ECMM/ISHAM 侵袭性曲霉病指南'
    ]
  },
  {
    id: 'mucorales',
    name: '侵袭性毛霉病 (毛霉 / 根霉)',
    englishName: 'Mucormycosis (Mucorales)',
    keywords: 'mucor maomei 毛霉 根霉 接合菌',
    category: 'fungal',
    urgency: 'danger',
    firstLine: '🔥 一线抢救方案：【高剂量两性霉素 B 脂质体 (L-AmB 5–10 mg/kg q24h)】+ 尽早积极外科清创 + 纠正酮症酸中毒/减停免疫抑制剂！',
    alternatives: '肾功能严重受损不能耐受 L-AmB、或诱导稳定后降阶梯/维持首选：【艾沙康唑】或【泊沙康唑（静脉或肠溶片）】。',
    pitfalls: '🚨 致命红线：【伏立康唑、氟康唑、卡泊芬净、米卡芬净对毛霉目均完全无效！】ICU 糖尿病/血液病患者肺部出现“反晕征”或鼻窦黑痂切忌盲用伏立康唑！',
    drugIds: ['liposomal-amphotericin-b', 'isavuconazole', 'posaconazole'],
    references: [
      'ECMM/MSG 毛霉病全球诊治指南 (2019)'
    ]
  },
  {
    id: 'pjp',
    name: '肺孢子菌肺炎 (PJP / 耶氏肺孢子菌)',
    englishName: 'Pneumocystis jirovecii Pneumonia (PJP)',
    keywords: 'pjp pcp feibaozijun 肺孢子菌 卡氏肺孢子菌',
    category: 'fungal',
    urgency: 'danger',
    firstLine: '🔥 绝对一线首选：【高剂量复方磺胺甲噁唑 (TMP-SMX，按 TMP 15–20 mg/kg/日，分 q6–8h × 21 天）】！',
    alternatives: '磺胺严重过敏/无法耐受或治疗失败：伯氨喹 + 克林霉素、或棘白菌素（卡泊芬净，仅作为挽救性联合辅助，不可单独替代 TMP-SMX）。',
    pitfalls: '🔥 中重度低氧血症（室内空气 PaO2 <70 mmHg 或 A-aDO2 ≥35 mmHg）务必在启动抗感染 72 h 内联用【糖皮质激素】（如泼尼松 40 mg bid 逐步减量）显著降低死亡率！同时严防 TMP-SMX 致高钾血症！',
    drugIds: ['tmp-smx', 'caspofungin'],
    references: [
      'ECIL / IDSA 免疫抑制人群 PJP 诊治指南',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'legionella',
    name: '重症军团菌肺炎 (非典型病原体)',
    englishName: 'Legionella pneumophila',
    keywords: 'legionella juntuanjun 军团菌 非典型 支原体 衣原体',
    category: 'atypical',
    urgency: 'caution',
    firstLine: '🔥 ICU 重症军团菌一线首选：【呼吸喹诺酮类】（左氧氟沙星 750 mg q24h IV 或 莫西沙星 400 mg q24h IV，退热快、病死率更低）或【阿奇霉素 IV】。',
    alternatives: '无法耐受喹诺酮/大环内酯时：多西环素、米诺环素或奥马环素。',
    pitfalls: '🚨 所有【β-内酰胺类（头孢、青霉素、碳青霉烯）】对军团菌/支原体/衣原体均完全无效！重症 CAP 合并低钠血症、腹泻、转氨酶/CK 升高时务必覆盖军团菌！',
    drugIds: ['levofloxacin', 'moxifloxacin', 'nemonoxacin', 'omadacycline', 'minocycline'],
    references: [
      'ATS/IDSA 成人社区获得性肺炎指南',
      '中国成人社区获得性肺炎诊断和治疗指南'
    ]
  },
  {
    id: 'nocardia',
    name: '奴卡菌病 (肺部 / 播散 / 脑脓肿)',
    englishName: 'Nocardia spp.',
    keywords: 'nocardia nukajun 奴卡菌 放线菌',
    category: 'atypical',
    urgency: 'danger',
    firstLine: '🔥 重症/播散/中枢感染必须【两至三药联合】：首选【高剂量 TMP-SMX (TMP 15 mg/kg/日)】+【亚胺培南 (500 mg q6h) 或 美罗培南 (2 g q8h)】±【阿米卡星或利奈唑胺】。',
    alternatives: '磺胺过敏或耐药菌株（如鼻疽奴卡菌）：【利奈唑胺 (600 mg q12h)】（几乎对所有奴卡菌种均敏感且入脑极佳！）+ 碳青霉烯/阿米卡星/莫西沙星。',
    pitfalls: '⚠️ 疗程极长（肺部 6 个月，中枢/免疫抑制 12 个月以上）；一旦确诊肺奴卡菌，务必做头颅 MRI 排查无症状脑脓肿！',
    drugIds: ['tmp-smx', 'imipenem-cilastatin', 'meropenem', 'linezolid', 'amikacin'],
    references: [
      'AST 实体器官移植奴卡菌指南',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'cdi',
    name: '暴发性 / 重症艰难梭菌感染 (CDI)',
    englishName: 'Fulminant / Severe Clostridioides difficile Infection',
    keywords: 'cdi jiannansuojun 艰难梭菌 伪膜性肠炎 抗生素相关性腹泻',
    category: 'atypical',
    urgency: 'danger',
    firstLine: '🔥 暴发性 CDI（伴休克、肠梗阻或中毒性巨结肠）：【口服/鼻饲万古霉素 500 mg q6h】+【静脉甲硝唑 500 mg q8h IV】（若有完全性肠梗阻加万古霉素保留灌肠）。',
    alternatives: '非暴发性重症 CDI：口服万古霉素 125 mg q6h × 10 天（或非达霉素）。',
    pitfalls: '🚨 【静脉滴注万古霉素对艰难梭菌完全无效！】必须经口/鼻饲/灌肠在肠腔局部给药！同时尽早停用诱发 CDI 的广谱抗生素。',
    drugIds: ['vancomycin', 'metronidazole'],
    references: [
      'IDSA/SHEA 艰难梭菌感染指南 (2021更新)'
    ]
  },
  {
    id: 'influenza',
    name: '重症甲型 / 乙型流感病毒',
    englishName: 'Severe Influenza A / B Virus',
    keywords: 'influenza liugan jialiu yiliu 流感 甲流 乙流 h1n1',
    category: 'viral',
    urgency: 'caution',
    firstLine: '🔥 ICU 重症流感一线首选：【奥司他韦 (75 mg q12h PO/鼻饲，疗程可延至 7–10 天)】；若存在胃肠麻痹/吸收障碍，直接首选静脉【帕拉米韦 (600 mg q24h IV × 5 天)】。',
    alternatives: '轻中度高危早期或序贯：【玛巴洛沙韦 (40/80 mg 单次顿服)】。',
    pitfalls: '⚠️ 重症流感即使发病超过 48 h 仍应立即启动抗病毒治疗！同时高度警惕流感相关肺曲霉病 (IAPA) 和继发 MRSA/肺链坏死性肺炎！',
    drugIds: ['oseltamivir', 'peramivir', 'baloxavir'],
    references: [
      '国家卫健委流行性感冒诊疗方案 (2025版)',
      'IDSA 季节性流感诊治指南'
    ]
  },
  {
    id: 'cmv',
    name: '巨细胞病毒肺炎 / 病毒血症 (CMV)',
    englishName: 'Cytomegalovirus (CMV)',
    keywords: 'cmv juxibao 巨细胞病毒',
    category: 'viral',
    urgency: 'danger',
    firstLine: '🔥 ICU 重症 CMV 肺炎/脑炎/肠炎一线首选：【静脉更昔洛韦 (诱导 5 mg/kg q12h × 14–21 天，随后维持 5 mg/kg q24h)】。',
    alternatives: '严重骨髓抑制（粒缺/血小板极低）或更昔洛韦 UL97 耐药突变时：换用【膦甲酸钠】（需严密防肾毒性及低钙/低镁抽搐）。',
    pitfalls: '🚨 更昔洛韦在 CrCl <70 时必须严格减量！否则极易发生致命性骨髓抑制；且严禁与亚胺培南西司他丁联用（诱发癫痫）。',
    drugIds: ['ganciclovir'],
    references: [
      '国际移植学会 CMV 管理共识指南',
      'Sanford Guide 热病 (第54版)'
    ]
  },
  {
    id: 'hsv-encephalitis',
    name: '单纯疱疹病毒脑炎 / 重症 VZV',
    englishName: 'HSV Encephalitis / Severe Varicella-Zoster Virus',
    keywords: 'hsv vzv paopao naoyan 单纯疱疹 病毒性脑炎 水痘 带状疱疹',
    category: 'viral',
    urgency: 'danger',
    firstLine: '🔥 绝对一线抢救方案：【静脉阿昔洛韦 10 mg/kg q8h IV】（静滴 ≥1 h，HSV 脑炎疗程 14–21 天）。',
    alternatives: '阿昔洛韦耐药 HSV/VZV（多见于重度免疫抑制）：膦甲酸钠。',
    pitfalls: '🚨 疑似病毒性脑炎切忌等脑脊液 PCR 结果再用药，应立即经验性启动静脉阿昔洛韦！肥胖按理想体重 (IBW) 算剂量，并充分水化防结晶肾病！',
    drugIds: ['acyclovir'],
    references: [
      'IDSA 脑炎诊治指南'
    ]
  },
  {
    id: 'covid-19',
    name: '高危 / 重症新型冠状病毒 (SARS-CoV-2)',
    englishName: 'Severe COVID-19 (SARS-CoV-2)',
    keywords: 'covid sarscov2 xinguan 新冠 冠状病毒',
    category: 'viral',
    urgency: 'caution',
    firstLine: '🔥 发病早期/病毒高载量一线：【奈玛特韦/利托那韦 (Paxlovid)】或国产【先诺特韦/利托那韦 (先诺欣)】（疗程 5 天）；低氧血症患者同时联用地塞米松 6 mg/日。',
    alternatives: '存在严重 CYP3A4 药物相互作用无法停药、或 eGFR <30 mL/min 时：优先换用莫诺拉韦或瑞德西韦（避免含利托那韦制剂）。',
    pitfalls: '🚨 用药前必须核查全部合用药物（胺碘酮、利伐沙班、替格瑞洛、他克莫司、咪达唑仑、他汀等严禁与利托那韦联用）并核查 eGFR！',
    drugIds: ['nirmatrelvir-ritonavir'],
    references: [
      '国家卫健委新型冠状病毒感染诊疗方案 (试行第十版)',
      'NIH / IDSA COVID-19 治疗指南'
    ]
  },
  {
    id: 'poly-mdr-gn',
    name: '多药耐药 G- 菌混合感染 (CRAB + CRE / CRPA)',
    englishName: 'Polymicrobial MDR Gram-Negative Co-infection',
    keywords: 'hunhe gongsheng crab cre crpa duochong 混合 共生 多重耐药 鲍曼 肺克 铜绿',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 精简交叉覆盖原则（切忌 3–4 种高毒药盲目堆砌）：①【CRAB + 产KPC/铜绿】：优选【舒巴坦/度洛巴坦 + 碳青霉烯】或【头孢他啶/阿维巴坦 + 高剂量舒巴坦】；②【含金属酶 NDM + CRAB/CRPA】：优选【头孢地尔】或【多黏菌素 B（肺炎加雾化）+ 替加环素/头孢哌酮舒巴坦/磷霉素】；③【CRAB + 嗜麦芽】：优选【高剂量米诺环素 (200mg q12h)】或【头孢地尔】作为交叉骨架。',
    alternatives: '若仅气道痰培养检出 CRAB/嗜麦芽而血培养或支气管肺泡灌洗液 (BALF) 仅提示 CRE/CRPA：优先针对明确责任菌精准治疗，避免过度覆盖定植菌！',
    pitfalls: '🚨 ICU 核心铁律：① 首先通过 BALF 定量培养、涂片白细胞吞噬现象及临床轨迹【区分定植 vs 真性责任菌】；② 严防多黏菌素 + 氨基糖苷类 + 万古霉素多重肾毒性叠加！',
    drugIds: ['sulbactam-durlobactam', 'ceftazidime-avibactam', 'cefiderocol', 'polymyxin-b', 'tigecycline', 'minocycline', 'cefoperazone-sulbactam', 'meropenem'],
    references: [
      'IDSA 耐药革兰阴性菌感染治疗指南 (2024)',
      '中国碳青霉烯耐药革兰阴性杆菌感染诊治及防控指南 (2023)'
    ]
  },
  {
    id: 'poly-gn-mrsa',
    name: '耐药 G- 菌 (铜绿/肠杆菌) + MRSA 混合感染',
    englishName: 'Resistant Gram-Negative + MRSA Co-infection (HAP / VAP / Sepsis)',
    keywords: 'hunhe gongsheng mrsa tonglv vap 混合 共生 铜绿 金葡菌 重症肺炎',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 ICU 黄金低肾毒组合：①【头孢吡肟 (2g q8h) 或 美罗培南 (1g q8h)】+【万古霉素 (查 TDM)】；② 若为重症 HAP/VAP 或基线肾功差，优选【抗铜绿 β-内酰胺（美罗培南 / 哌拉西林他唑巴坦 / 头孢吡肟）】+【利奈唑胺 (600mg q12h)】（肺泡穿透极佳且无肾毒性叠加！）。',
    alternatives: '老年/肾损高危非肺炎混合感染：美罗培南/头孢吡肟 + 替考拉宁（高负荷）或达托霉素（仅限血流/心内膜炎，肺炎禁用！）。',
    pitfalls: '🚨 ICU 最高频肾毒陷阱：尽量避免【万古霉素 + 哌拉西林/他唑巴坦】联用（AKI 发生率较联用头孢吡肟/美罗培南升高 2–3 倍！）；48–72 h 鼻拭子/下呼吸道 MRSA 阴性应及时停用抗 MRSA 药！',
    drugIds: ['meropenem', 'cefepime', 'vancomycin', 'linezolid', 'teicoplanin', 'daptomycin', 'piperacillin-tazobactam'],
    references: [
      'Surviving Sepsis Campaign 脓毒症指南 (2021)',
      'ATS/IDSA HAP/VAP 临床实践指南'
    ]
  },
  {
    id: 'poly-ia-aspiration',
    name: '腹腔 / 胆道 / 吸入性肺炎 (需氧 G- + 厌氧菌 ± 肠球菌)',
    englishName: 'Polymicrobial Intra-Abdominal / Biliary / Aspiration Infection',
    keywords: 'hunhe gongsheng fuqiang dandao xiruxing yanyangjun 混合 共生 腹腔 胆道 吸入性肺炎 厌氧菌',
    category: 'polymicrobial',
    urgency: 'caution',
    firstLine: '🔥 推荐【单药广谱覆盖（无需再加甲硝唑！）】：美罗培南、亚胺培南、厄他培南、哌拉西林/他唑巴坦、头孢哌酮/舒巴坦或替加环素（复杂腹腔耐药菌）；若选【头孢曲松 / 头孢他啶 / 头孢吡肟 / 左氧氟沙星】，才需联用【甲硝唑 (0.5g q8h)】！',
    alternatives: '合并重症休克、胆道支架/既往肝胆手术或免疫抑制：需覆盖肠球菌（哌拉西林他唑巴坦、亚胺培南或加万古霉素/替考拉宁）；若伴消化道穿孔/重症胰腺炎需评估联用棘白菌素覆盖念珠菌。',
    pitfalls: '🚨 经典重复用药错误：【美罗培南 / 亚胺培南 / 哌拉西林他唑巴坦 / 头孢哌酮舒巴坦 / 莫西沙星 / 替加环素】本身已强效覆盖脆弱拟杆菌等厌氧菌，切勿画蛇添足再联用甲硝唑（除合并暴发性艰难梭菌感染 CDI 外）！',
    drugIds: ['piperacillin-tazobactam', 'meropenem', 'cefoperazone-sulbactam', 'ertapenem', 'ceftriaxone', 'cefepime', 'metronidazole', 'tigecycline'],
    references: [
      'SIS/IDSA 复杂腹腔感染诊治指南',
      '国家抗微生物治疗指南 (第3版)'
    ]
  },
  {
    id: 'poly-viral-aspergillus',
    name: '重症流感 / 新冠合并肺曲霉 (IAPA / CAPA) ± 继发 MRSA',
    englishName: 'Influenza / COVID-19-Associated Pulmonary Aspergillosis + Bacterial Superinfection',
    keywords: 'iapa capa liugan xinguan qumei mrsa 流感 新冠 曲霉 混合 共生 继发感染',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 三线协同：①【抗病毒】：流感用奥司他韦或静脉帕拉米韦；新冠早期高危用 Paxlovid/先诺欣；②【抗曲霉】：伏立康唑（查 TDM）或 艾沙康唑（肾损/QTc延长优选）；③【继发坏死性细菌肺炎】：高度警惕 MRSA/金葡菌/肺链，经验期加利奈唑胺（抑制 PVL 毒素！）或万古霉素 + 抗 G- β-内酰胺。',
    alternatives: '若新冠患者正在服用 Paxlovid / 先诺欣（含利托那韦）且同时确诊曲霉：抗曲霉改用【两性霉素 B 脂质体】避开 CYP3A4 致命相互作用！',
    pitfalls: '🚨 致命相互作用：利托那韦 (Paxlovid/先诺欣) 与伏立康唑严禁联用！另外，重症甲流患者出现咯血、空洞、休克急剧恶化时，务必同时排查 IAPA（查 BALF GM）和产 PVL 毒素 MRSA 坏死性肺炎！',
    drugIds: ['oseltamivir', 'peramivir', 'nirmatrelvir-ritonavir', 'voriconazole', 'isavuconazole', 'liposomal-amphotericin-b', 'linezolid', 'vancomycin'],
    references: [
      'ECMM/ISHAM CAPA 诊断与管理共识',
      '欧洲 IAPA (流感相关肺曲霉病) 专家共识'
    ]
  },
  {
    id: 'poly-aspergillus-mucor',
    name: '侵袭性曲霉 + 毛霉双真菌混合感染',
    englishName: 'Aspergillus + Mucorales Co-infection',
    keywords: 'qumei maomei shuangzhenjun hunhe 曲霉 毛霉 双真菌 混合 共生 血液病',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 一箭双雕覆盖双真菌一线方案：【高剂量两性霉素 B 脂质体 (L-AmB 5–10 mg/kg q24h)】+ 积极外科清创！待病情稳定后序贯【艾沙康唑 (康新博)】或【泊沙康唑（静脉/肠溶片）】。',
    alternatives: '严重肾功能不全无法耐受 L-AmB 时，直接一线启动【艾沙康唑（无环糊精）】或【泊沙康唑肠溶片】；危重挽救可评估 L-AmB + 艾沙康唑/泊沙康唑联合。',
    pitfalls: '🚨 严禁单用伏立康唑或棘白菌素（卡泊芬净/米卡芬净）！伏立康唑虽治曲霉但对毛霉完全无效，且长期伏立康唑暴露本身就是诱发突破性毛霉病的高危因素！',
    drugIds: ['liposomal-amphotericin-b', 'isavuconazole', 'posaconazole'],
    references: [
      'ECMM/MSG 毛霉病全球诊治指南',
      'IDSA 曲霉病诊治指南'
    ]
  },
  {
    id: 'poly-bacteria-candida',
    name: '重症细菌 + 侵袭性念珠菌混合感染 (穿孔/胰腺炎/导管)',
    englishName: 'Bacterial + Invasive Candida Co-infection',
    keywords: 'xijun nianzhujun hunhe gongsheng 细菌 念珠菌 混合 共生 穿孔 胰腺炎 导管',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 广谱抗细菌方案（如美罗培南 / 哌拉西林他唑巴坦 / 头孢哌酮舒巴坦）联合【棘白菌素（卡泊芬净 或 米卡芬净）】，同时务必在 24–48 h 内完成【感染源控制（手术清创/充分引流/拔除中心静脉导管）】！',
    alternatives: '血培养转阴、血流动力学稳定且药敏证实白念/热带念珠菌敏感后，可降阶梯为【氟康唑】；若为尿路细菌+念珠菌共存，抗真菌应选【氟康唑】而非棘白菌素。',
    pitfalls: '⚠️ 棘白菌素几乎无肾毒性且相互作用极少，与万古霉素/多黏菌素等抗耐药菌药联用非常安全；但痰液/气道分泌物培养出念珠菌 99% 为定植，切勿仅凭痰培养念珠菌盲目上抗真菌药！',
    drugIds: ['caspofungin', 'micafungin', 'fluconazole', 'meropenem', 'piperacillin-tazobactam', 'cefoperazone-sulbactam'],
    references: [
      'IDSA 念珠菌病临床实践指南',
      '中国成人念珠菌病诊断与治疗专家共识 (2020)'
    ]
  },
  {
    id: 'poly-pjp-cmv',
    name: '免疫抑制混合肺炎 (PJP + CMV ± 曲霉/细菌 共存)',
    englishName: 'Immunocompromised Polymicrobial Pneumonia (PJP + CMV ± Aspergillus)',
    keywords: 'pjp cmv qumei mianyiyizhi 肺孢子菌 巨细胞病毒 免疫抑制 移植 混合 共生',
    category: 'polymicrobial',
    urgency: 'danger',
    firstLine: '🔥 精准联合：①【PJP】：高剂量复方磺胺甲噁唑 (TMP 15–20 mg/kg/日) + 低氧血症 (PaO2 <70) 联用糖皮质激素；②【CMV 肺炎】：静脉更昔洛韦 (5 mg/kg q12h 诱导)；③ 若合并曲霉再加【艾沙康唑 / 伏立康唑】。',
    alternatives: '若出现严重粒细胞缺乏/血小板骤降：CMV 换用膦甲酸钠，或评估 PJP 减量/替代方案，必要时予 G-CSF 升白支持。',
    pitfalls: '🚨 重大毒性叠加预警：【TMP-SMX + 更昔洛韦】联用导致【重度骨髓抑制（粒缺/血小板减少）】风险极高，必须每 2–3 天复查血常规、血钾与肾功能！同时严防激素治疗 PJP 期间诱发继发曲霉或细菌感染！',
    drugIds: ['tmp-smx', 'ganciclovir', 'isavuconazole', 'voriconazole', 'caspofungin'],
    references: [
      'ECIL 血液病/移植患者混合肺部感染指南',
      'Sanford Guide 热病 (第54版)'
    ]
  }
];
