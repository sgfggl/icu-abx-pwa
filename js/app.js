import {
  ALL_DRUGS,
  CATEGORIES,
  RENAL_OPTIONS,
  HEPATIC_OPTIONS,
  getDrugById,
  crclToRenalKey
} from './data/index.js';
import { PATHOGENS, PATHOGEN_CATEGORIES } from './data/pathogens.js';
import {
  getFavorites,
  toggleFavorite,
  getRecent,
  addRecent,
  getDrugNote,
  saveDrugNote,
  getAllNotes,
  getTheme,
  setTheme,
  getPatientState,
  savePatientState,
  exportUserData,
  importUserData
} from './storage.js';
import {
  calcCockcroftGault,
  calcCkdEpi2021,
  calcChildPugh
} from './calculators.js';

const state = {
  tab: 'drugs', // 'drugs' | 'pathogens' | 'calc' | 'saved'
  selectedDrugId: null,
  searchQuery: '',
  category: 'all',
  pathogenQuery: '',
  pathogenCategory: 'all',
  comboMode: false,
  selectedPathogenIds: [],
  calcTab: 'renal', // 'renal' | 'hepatic'
  calcRenalInput: {
    sex: 'male',
    age: '65',
    weightKg: '65',
    heightCm: '170',
    scr: '132',
    scrUnit: 'umol'
  },
  calcHepaticInput: {
    bilirubin: 1,
    albumin: 2,
    inr: 1,
    ascites: 1,
    encephalopathy: 1
  },
  patient: getPatientState(),
  favorites: getFavorites(),
  recent: getRecent(),
  deferredInstallPrompt: null
};

const els = {
  main: document.getElementById('main-content'),
  btnBack: document.getElementById('btn-back'),
  headerTitle: document.getElementById('header-title'),
  headerSubtitle: document.getElementById('header-subtitle'),
  btnTheme: document.getElementById('btn-theme'),
  btnInstall: document.getElementById('btn-install'),
  patientBanner: document.getElementById('global-patient-banner'),
  patientText: document.getElementById('global-patient-text'),
  btnResetPatient: document.getElementById('btn-reset-patient'),
  navItems: document.querySelectorAll('.nav-item'),
  toast: document.getElementById('toast')
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2200);
}

function applyTheme() {
  const pref = getTheme();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = pref === 'dark' || (pref === 'auto' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

function updateGlobalPatientBanner() {
  const { renalKey, hepaticKey, crclValue, childScore } = state.patient;
  const isNonNormal = renalKey !== 'normal' || hepaticKey !== 'normal';
  if (!isNonNormal) {
    els.patientBanner.classList.add('hidden');
    return;
  }
  const rObj = RENAL_OPTIONS.find((r) => r.key === renalKey);
  const hObj = HEPATIC_OPTIONS.find((h) => h.key === hepaticKey);
  const parts = [];
  if (renalKey !== 'normal') {
    parts.push(`肾功: ${rObj?.short || renalKey}${crclValue ? ` (CrCl ${crclValue})` : ''}`);
  }
  if (hepaticKey !== 'normal') {
    parts.push(`肝功: ${hObj?.short || hepaticKey}${childScore ? ` (${childScore}分)` : ''}`);
  }
  els.patientText.textContent = `当前患者 · ${parts.join(' | ')}`;
  els.patientBanner.classList.remove('hidden');
}

function levelBadgeText(level) {
  if (level === 'safe') return '🟢 常规/无需减量';
  if (level === 'danger') return '🔴 禁用/高危警示';
  return '🟡 需调整/注意';
}

function getTier(tiers, key) {
  return tiers.find((t) => t.key === key) || tiers[0];
}

function filterDrugs() {
  const q = state.searchQuery.trim().toLowerCase();
  return ALL_DRUGS.filter((drug) => {
    if (state.category === 'domestic') {
      if (!drug.isDomesticFeatured) return false;
    } else if (state.category !== 'all') {
      if (drug.category !== state.category) return false;
    }
    if (!q) return true;
    const haystack = [
      drug.name,
      drug.englishName,
      drug.pinyin,
      ...(drug.brands || []),
      ...(drug.spectrum || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderDrugCard(drug) {
  const activeRenalTier = getTier(drug.renal.tiers, state.patient.renalKey);
  const activeHepaticTier = getTier(drug.hepatic.tiers, state.patient.hepaticKey);
  const showRenalStatus = state.patient.renalKey !== 'normal';
  const showHepaticStatus = state.patient.hepaticKey !== 'normal';

  return `
    <article class="drug-card" data-drug-id="${drug.id}">
      <div class="drug-card-top">
        <div>
          <h3 class="drug-name">${escapeHtml(drug.name)}</h3>
          <div class="drug-en">${escapeHtml(drug.englishName)}</div>
        </div>
        ${state.favorites.includes(drug.id) ? '<span class="badge badge-caution">★ 已收藏</span>' : ''}
      </div>
      <div class="drug-brands">${escapeHtml(drug.brands.join(' · '))}</div>
      <div class="badges-row">
        ${drug.isDomesticFeatured ? '<span class="badge badge-domestic">国产特色/新药</span>' : ''}
        ${drug.category === 'antifungal' ? '<span class="badge badge-antifungal">抗真菌</span>' : ''}
        ${drug.category === 'antiviral' ? '<span class="badge badge-antiviral">抗病毒</span>' : ''}
        ${showRenalStatus ? `<span class="badge badge-${activeRenalTier.level}">肾: ${levelBadgeText(activeRenalTier.level).slice(2)}</span>` : ''}
        ${showHepaticStatus ? `<span class="badge badge-${activeHepaticTier.level}">肝: ${levelBadgeText(activeHepaticTier.level).slice(2)}</span>` : ''}
      </div>
    </article>
  `;
}

function renderDrugsHome() {
  els.btnBack.classList.add('hidden');
  els.headerTitle.textContent = 'ICU 抗感染速查';
  els.headerSubtitle.textContent = `已收录 ${ALL_DRUGS.length} 种核心药 · 抗菌+抗真菌+抗病毒`;

  const filtered = filterDrugs();
  const recentDrugs = state.recent
    .map((id) => getDrugById(id))
    .filter(Boolean)
    .slice(0, 4);

  els.main.innerHTML = `
    <div class="search-box">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="search-input" class="search-input" type="search" placeholder="搜药名/商品名/拼音首字母 (如 mlpn、sps、yxt、flkz)..." value="${escapeHtml(state.searchQuery)}" autocomplete="off" />
      ${state.searchQuery ? '<button id="btn-clear-search" class="search-clear" aria-label="清空">×</button>' : ''}
    </div>

    <div class="pills-row" id="cat-pills">
      ${CATEGORIES.map(
        (c) => `<button class="cat-pill ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`
      ).join('')}
    </div>

    <div class="home-quick-bar">
      <span style="font-weight:700;color:var(--text-subtle);">患者预设</span>
      <div class="quick-select-group">
        <select id="home-renal-select" class="mini-select" aria-label="快捷切换肾功能">
          ${RENAL_OPTIONS.map((r) => `<option value="${r.key}" ${state.patient.renalKey === r.key ? 'selected' : ''}>${r.short}</option>`).join('')}
        </select>
        <select id="home-hepatic-select" class="mini-select" aria-label="快捷切换肝功能">
          ${HEPATIC_OPTIONS.map((h) => `<option value="${h.key}" ${state.patient.hepaticKey === h.key ? 'selected' : ''}>${h.short}</option>`).join('')}
        </select>
      </div>
    </div>

    ${
      !state.searchQuery && state.category === 'all' && recentDrugs.length
        ? `
      <div class="section-label"><span>最近查看</span></div>
      <div class="pills-row" style="margin-bottom:6px;">
        ${recentDrugs
          .map((d) => `<button class="cat-pill" data-open-drug="${d.id}">${escapeHtml(d.name)}</button>`)
          .join('')}
      </div>
    `
        : ''
    }

    <div class="section-label">
      <span>${state.searchQuery ? '搜索结果' : CATEGORIES.find((c) => c.id === state.category)?.label}</span>
      <span>共 ${filtered.length} 种</span>
    </div>

    ${
      filtered.length
        ? `<div class="drug-list">${filtered.map(renderDrugCard).join('')}</div>`
        : `<div class="empty-state">未找到匹配药品，试试输入拼音首字母（如 mlpn、wgx、flkz）或清空筛选。</div>`
    }

    <div class="disclaimer">
      <strong>临床使用提示：</strong>本工具汇总 NMPA 说明书、热病 (Sanford Guide)、IDSA 指南及中国重症/CRRT/多黏菌素等专家共识，仅供执业医师床旁参考。处方前请结合本院制剂规格、药敏结果与患者实际情况核对。
    </div>
  `;

  // Bind search
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderDrugsHome();
    const newInput = document.getElementById('search-input');
    newInput.focus();
    newInput.setSelectionRange(newInput.value.length, newInput.value.length);
  });

  const clearBtn = document.getElementById('btn-clear-search');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      renderDrugsHome();
    });
  }

  // Bind category pills
  document.querySelectorAll('#cat-pills .cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      renderDrugsHome();
    });
  });

  // Bind quick patient selects
  document.getElementById('home-renal-select').addEventListener('change', (e) => {
    state.patient.renalKey = e.target.value;
    state.patient.crclValue = null;
    savePatientState(state.patient);
    updateGlobalPatientBanner();
    renderDrugsHome();
  });

  document.getElementById('home-hepatic-select').addEventListener('change', (e) => {
    state.patient.hepaticKey = e.target.value;
    state.patient.childScore = null;
    savePatientState(state.patient);
    updateGlobalPatientBanner();
    renderDrugsHome();
  });

  // Bind recent pills & drug cards
  document.querySelectorAll('[data-open-drug]').forEach((el) => {
    el.addEventListener('click', () => openDrugDetail(el.dataset.openDrug));
  });
  document.querySelectorAll('.drug-card').forEach((card) => {
    card.addEventListener('click', () => openDrugDetail(card.dataset.drugId));
  });
}

function renderTierItem(tier, isSelected) {
  return `
    <div class="tier-item ${isSelected ? 'is-selected level-' + tier.level : ''}">
      <div class="tier-top">
        <span class="tier-label">${isSelected ? '👉 ' : ''}${escapeHtml(tier.label)}</span>
        <span class="badge badge-${tier.level}">${levelBadgeText(tier.level)}</span>
      </div>
      <div class="dose-block dose-nmpa">
        <span class="dose-tag">NMPA 说明书</span>
        <div>${escapeHtml(tier.nmpa)}</div>
      </div>
      ${
        tier.guideline
          ? `
        <div class="dose-block dose-guide">
          <span class="dose-tag">指南 / 专家共识推荐</span>
          <div>${escapeHtml(tier.guideline)}</div>
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderDrugDetail(drugId) {
  const drug = getDrugById(drugId);
  if (!drug) {
    state.selectedDrugId = null;
    render();
    return;
  }

  els.btnBack.classList.remove('hidden');
  els.headerTitle.textContent = drug.name;
  els.headerSubtitle.textContent = drug.englishName;

  const isFav = state.favorites.includes(drug.id);
  const activeRenal = getTier(drug.renal.tiers, state.patient.renalKey);
  const activeHepatic = getTier(drug.hepatic.tiers, state.patient.hepaticKey);
  const hasDualOrgan = state.patient.renalKey !== 'normal' && state.patient.hepaticKey !== 'normal';

  // Determine overall alert level for the top matched card
  const levels = [activeRenal.level, activeHepatic.level];
  let worstLevel = 'safe';
  if (levels.includes('danger') || (hasDualOrgan && drug.hepatic.dualOrganWarning)) {
    worstLevel = 'danger';
  } else if (levels.includes('caution')) {
    worstLevel = 'caution';
  }

  const savedNote = getDrugNote(drug.id);

  els.main.innerHTML = `
    <section class="detail-hero">
      <div class="detail-hero-top">
        <div>
          <h2 class="detail-title">${escapeHtml(drug.name)}</h2>
          <div class="drug-en">${escapeHtml(drug.englishName)}</div>
          <div class="drug-brands" style="white-space:normal;margin-top:4px;">常见商品名/规格：${escapeHtml(drug.brands.join(' / '))}</div>
        </div>
        <button id="btn-toggle-fav" class="fav-btn ${isFav ? 'active' : ''}">
          ${isFav ? '★ 已收藏' : '☆ 收藏'}
        </button>
      </div>
      <div class="badges-row" style="margin-top:8px;">
        ${drug.isDomesticFeatured ? '<span class="badge badge-domestic">中国国产特色/新药</span>' : ''}
        ${drug.category === 'antifungal' ? '<span class="badge badge-antifungal">抗真菌药</span>' : ''}
        ${drug.category === 'antiviral' ? '<span class="badge badge-antiviral">抗病毒药</span>' : ''}
      </div>
      <div class="spectrum-wrap">
        ${drug.spectrum.map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`).join('')}
      </div>
    </section>

    <!-- Sticky Renal / Hepatic Switcher -->
    <section class="patient-switcher">
      <div class="switcher-grid">
        <div class="switcher-field">
          <label for="detail-renal-select">肾功能 / RRT 状态</label>
          <select id="detail-renal-select">
            ${RENAL_OPTIONS.map((r) => `<option value="${r.key}" ${state.patient.renalKey === r.key ? 'selected' : ''}>${r.label}</option>`).join('')}
          </select>
        </div>
        <div class="switcher-field">
          <label for="detail-hepatic-select">肝功能 (Child-Pugh)</label>
          <select id="detail-hepatic-select">
            ${HEPATIC_OPTIONS.map((h) => `<option value="${h.key}" ${state.patient.hepaticKey === h.key ? 'selected' : ''}>${h.label}</option>`).join('')}
          </select>
        </div>
      </div>
    </section>

    <!-- Highlighted Current Patient Dose Summary -->
    <section class="active-match-card level-${worstLevel}">
      <div class="match-header">
        <span class="match-title">当前匹配方案速览</span>
        <span class="badge badge-${worstLevel}">${levelBadgeText(worstLevel)}</span>
      </div>
      ${
        hasDualOrgan && drug.hepatic.dualOrganWarning
          ? `<div class="dual-warning">${escapeHtml(drug.hepatic.dualOrganWarning)}</div>`
          : ''
      }
      <div style="font-size:13.5px;margin-bottom:6px;">
        <strong>【肾功 · ${escapeHtml(activeRenal.label)}】</strong><br/>
        • 说明书：${escapeHtml(activeRenal.nmpa)}
        ${activeRenal.guideline ? `<br/>• <strong style="color:var(--guide-text);">指南/共识：</strong>${escapeHtml(activeRenal.guideline)}` : ''}
      </div>
      <div style="font-size:13.5px;padding-top:6px;border-top:1px dashed var(--border);">
        <strong>【肝功 · ${escapeHtml(activeHepatic.label)}】</strong><br/>
        • 说明书：${escapeHtml(activeHepatic.nmpa)}
        ${activeHepatic.guideline ? `<br/>• <strong style="color:var(--guide-text);">指南/共识：</strong>${escapeHtml(activeHepatic.guideline)}` : ''}
      </div>
    </section>

    <!-- Standard & ICU Dosing -->
    <section class="card">
      <h3 class="card-title">常规与 ICU 重症用法</h3>
      <div class="dose-block dose-nmpa">
        <span class="dose-tag">NMPA 说明书基准</span>
        <div>${escapeHtml(drug.standardDosing.nmpa)}</div>
      </div>
      ${
        drug.standardDosing.guideline
          ? `
        <div class="dose-block dose-guide">
          <span class="dose-tag">国内外指南 / 专家共识</span>
          <div>${escapeHtml(drug.standardDosing.guideline)}</div>
        </div>
      `
          : ''
      }
      ${
        drug.standardDosing.note
          ? `<div class="summary-callout" style="margin-top:8px;margin-bottom:0;">${escapeHtml(drug.standardDosing.note)}</div>`
          : ''
      }
      <div style="margin-top:9px;font-size:13px;color:var(--text-muted);">
        <strong>配制与输注：</strong>${escapeHtml(drug.administration)}
      </div>
    </section>

    <!-- Renal Full Table -->
    <section class="card">
      <h3 class="card-title">肾功能不全与 RRT 调整全表</h3>
      <div class="summary-callout">${escapeHtml(drug.renal.summary)}</div>
      <div class="tier-list">
        ${drug.renal.tiers.map((t) => renderTierItem(t, t.key === state.patient.renalKey)).join('')}
      </div>
    </section>

    <!-- Hepatic Full Table -->
    <section class="card">
      <h3 class="card-title">肝功能不全调整 (Child-Pugh)</h3>
      <div class="summary-callout">${escapeHtml(drug.hepatic.summary)}</div>
      ${drug.hepatic.dualOrganWarning ? `<div class="dual-warning">${escapeHtml(drug.hepatic.dualOrganWarning)}</div>` : ''}
      <div class="tier-list">
        ${drug.hepatic.tiers.map((t) => renderTierItem(t, t.key === state.patient.hepaticKey)).join('')}
      </div>
    </section>

    <!-- PK/PD & Special Safety -->
    <section class="card">
      <h3 class="card-title">PK/PD、TDM 与临床警示</h3>
      <div class="kv-list">
        <div class="kv-row"><span class="kv-key">PK/PD 特点</span><span>${escapeHtml(drug.pkpd.type)}</span></div>
        <div class="kv-row"><span class="kv-key">主要消除途径</span><span>${escapeHtml(drug.pkpd.elimination)}</span></div>
        <div class="kv-row"><span class="kv-key">蛋白结合率 / 脑脊液穿透</span><span>蛋白结合 ${escapeHtml(drug.pkpd.proteinBinding)}；CSF：${escapeHtml(drug.pkpd.csfPenetration)}</span></div>
        ${drug.special.tdm ? `<div class="kv-row"><span class="kv-key">TDM 血药浓度监测目标</span><span>${escapeHtml(drug.special.tdm)}</span></div>` : ''}
        ${drug.special.obesity ? `<div class="kv-row"><span class="kv-key">肥胖患者体重选择</span><span>${escapeHtml(drug.special.obesity)}</span></div>` : ''}
        <div class="kv-row"><span class="kv-key">关键不良反应</span><span>${escapeHtml(drug.special.adverseEffects)}</span></div>
        <div class="kv-row"><span class="kv-key">重要药物相互作用</span><span>${escapeHtml(drug.special.interactions)}</span></div>
      </div>
    </section>

    <!-- Personal / Hospital Note -->
    <section class="card">
      <h3 class="card-title">个人/院内备注（仅存本机）</h3>
      <textarea id="drug-note-input" class="note-textarea" placeholder="记录本院规格（如 1:1 还是 2:1）、常用配液习惯或个体化经验...">${escapeHtml(savedNote)}</textarea>
      <div class="btn-row">
        <button id="btn-save-note" class="btn-primary">保存备注</button>
      </div>
    </section>

    <!-- References -->
    <section class="card">
      <h3 class="card-title">主要循证依据与参考来源</h3>
      <ul class="ref-list">
        ${drug.references.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
      </ul>
    </section>
  `;

  document.getElementById('btn-toggle-fav').addEventListener('click', () => {
    state.favorites = toggleFavorite(drug.id);
    showToast(state.favorites.includes(drug.id) ? '已加入收藏夹' : '已取消收藏');
    renderDrugDetail(drug.id);
  });

  document.getElementById('detail-renal-select').addEventListener('change', (e) => {
    state.patient.renalKey = e.target.value;
    state.patient.crclValue = null;
    savePatientState(state.patient);
    updateGlobalPatientBanner();
    renderDrugDetail(drug.id);
  });

  document.getElementById('detail-hepatic-select').addEventListener('change', (e) => {
    state.patient.hepaticKey = e.target.value;
    state.patient.childScore = null;
    savePatientState(state.patient);
    updateGlobalPatientBanner();
    renderDrugDetail(drug.id);
  });

  document.getElementById('btn-save-note').addEventListener('click', () => {
    const val = document.getElementById('drug-note-input').value;
    saveDrugNote(drug.id, val);
    showToast('本机备注已保存');
  });
}

function renderCalculators() {
  els.btnBack.classList.add('hidden');
  els.headerTitle.textContent = '床旁肝肾功能计算器';
  els.headerSubtitle.textContent = '计算结果可一键带入药品剂量筛选';

  const rIn = state.calcRenalInput;
  const cg = calcCockcroftGault({
    sex: rIn.sex,
    age: Number(rIn.age),
    weightKg: Number(rIn.weightKg),
    heightCm: rIn.heightCm ? Number(rIn.heightCm) : null,
    scr: Number(rIn.scr),
    scrUnit: rIn.scrUnit
  });
  const egfr = calcCkdEpi2021({
    sex: rIn.sex,
    age: Number(rIn.age),
    scr: Number(rIn.scr),
    scrUnit: rIn.scrUnit
  });

  const cp = calcChildPugh(state.calcHepaticInput);

  els.main.innerHTML = `
    <div class="calc-tabs">
      <button class="calc-tab-btn ${state.calcTab === 'renal' ? 'active' : ''}" data-ctab="renal">肾功能 (CrCl / eGFR)</button>
      <button class="calc-tab-btn ${state.calcTab === 'hepatic' ? 'active' : ''}" data-ctab="hepatic">肝功能 (Child-Pugh)</button>
    </div>

    ${
      state.calcTab === 'renal'
        ? `
      <section class="card">
        <h3 class="card-title">Cockcroft-Gault CrCl & CKD-EPI eGFR</h3>
        <div class="form-grid">
          <div class="form-field full">
            <label>性别</label>
            <div class="seg-control">
              <button class="seg-btn ${rIn.sex === 'male' ? 'active' : ''}" data-sex="male">男</button>
              <button class="seg-btn ${rIn.sex === 'female' ? 'active' : ''}" data-sex="female">女</button>
            </div>
          </div>
          <div class="form-field">
            <label for="calc-age">年龄 (岁)</label>
            <input id="calc-age" type="number" inputmode="numeric" value="${escapeHtml(rIn.age)}" />
          </div>
          <div class="form-field">
            <label for="calc-weight">实际体重 (kg)</label>
            <input id="calc-weight" type="number" inputmode="decimal" value="${escapeHtml(rIn.weightKg)}" />
          </div>
          <div class="form-field">
            <label for="calc-height">身高 (cm，选填算理想体重)</label>
            <input id="calc-height" type="number" inputmode="numeric" value="${escapeHtml(rIn.heightCm)}" />
          </div>
          <div class="form-field">
            <label for="calc-scr-unit">血肌酐单位</label>
            <select id="calc-scr-unit">
              <option value="umol" ${rIn.scrUnit === 'umol' ? 'selected' : ''}>μmol/L (国内常用)</option>
              <option value="mgdl" ${rIn.scrUnit === 'mgdl' ? 'selected' : ''}>mg/dL</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="calc-scr">血肌酐值 (SCr)</label>
            <input id="calc-scr" type="number" step="any" inputmode="decimal" value="${escapeHtml(rIn.scr)}" />
          </div>
        </div>

        ${
          cg
            ? `
          <div class="calc-result-box">
            <div class="result-metrics">
              <div class="metric-item">
                <div class="metric-val">${cg.crcl}</div>
                <div class="metric-lbl">CG CrCl (mL/min)<br/>说明书调量基准</div>
              </div>
              <div class="metric-item">
                <div class="metric-val">${egfr ?? '--'}</div>
                <div class="metric-lbl">CKD-EPI 2021 eGFR<br/>(mL/min/1.73m²)</div>
              </div>
            </div>
            <div style="font-size:12.5px;color:var(--text);margin-bottom:10px;">
              • 计算所用体重：<strong>${cg.dosingWeight} kg</strong>（${cg.weightBasis}）<br/>
              ${cg.ibw ? `• 理想体重 IBW：${cg.ibw} kg ｜ 调整体重 AdjBW：${cg.adjBw} kg<br/>` : ''}
              • 按实际体重估算 CrCl：${cg.crclActual} mL/min
              ${cg.crcl > 130 ? '<br/>• <strong>⚠️ 提示肾功能亢进 (ARC)</strong>，β-内酰胺/万古霉素易欠剂量！' : ''}
            </div>
            <button id="btn-apply-renal" class="btn-primary" style="width:100%;">
              一键应用到药品查询 (${RENAL_OPTIONS.find((r) => r.key === crclToRenalKey(cg.crcl))?.short})
            </button>
          </div>
        `
            : ''
        }
      </section>
    `
        : `
      <section class="card">
        <h3 class="card-title">Child-Pugh 肝功能分级评分</h3>
        <div class="form-grid">
          <div class="form-field full">
            <label for="cp-bili">总胆红素 (μmol/L)</label>
            <select id="cp-bili">
              <option value="1" ${state.calcHepaticInput.bilirubin == 1 ? 'selected' : ''}>1分：&lt; 34 μmol/L (&lt;2 mg/dL)</option>
              <option value="2" ${state.calcHepaticInput.bilirubin == 2 ? 'selected' : ''}>2分：34–51 μmol/L (2–3 mg/dL)</option>
              <option value="3" ${state.calcHepaticInput.bilirubin == 3 ? 'selected' : ''}>3分：&gt; 51 μmol/L (&gt;3 mg/dL)</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="cp-alb">白蛋白 (g/L)</label>
            <select id="cp-alb">
              <option value="1" ${state.calcHepaticInput.albumin == 1 ? 'selected' : ''}>1分：&gt; 35 g/L</option>
              <option value="2" ${state.calcHepaticInput.albumin == 2 ? 'selected' : ''}>2分：28–35 g/L</option>
              <option value="3" ${state.calcHepaticInput.albumin == 3 ? 'selected' : ''}>3分：&lt; 28 g/L</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="cp-inr">凝血酶原时间 INR</label>
            <select id="cp-inr">
              <option value="1" ${state.calcHepaticInput.inr == 1 ? 'selected' : ''}>1分：&lt; 1.7</option>
              <option value="2" ${state.calcHepaticInput.inr == 2 ? 'selected' : ''}>2分：1.7–2.2</option>
              <option value="3" ${state.calcHepaticInput.inr == 3 ? 'selected' : ''}>3分：&gt; 2.2</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="cp-asc">腹水</label>
            <select id="cp-asc">
              <option value="1" ${state.calcHepaticInput.ascites == 1 ? 'selected' : ''}>1分：无腹水</option>
              <option value="2" ${state.calcHepaticInput.ascites == 2 ? 'selected' : ''}>2分：轻度/利尿剂可控制</option>
              <option value="3" ${state.calcHepaticInput.ascites == 3 ? 'selected' : ''}>3分：中重度/难治性腹水</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="cp-enc">肝性脑病</label>
            <select id="cp-enc">
              <option value="1" ${state.calcHepaticInput.encephalopathy == 1 ? 'selected' : ''}>1分：无</option>
              <option value="2" ${state.calcHepaticInput.encephalopathy == 2 ? 'selected' : ''}>2分：1–2 级</option>
              <option value="3" ${state.calcHepaticInput.encephalopathy == 3 ? 'selected' : ''}>3分：3–4 级</option>
            </select>
          </div>
        </div>

        <div class="calc-result-box">
          <div class="result-metrics">
            <div class="metric-item">
              <div class="metric-val">${cp.score} 分</div>
              <div class="metric-lbl">总评分</div>
            </div>
            <div class="metric-item">
              <div class="metric-val">Child ${cp.grade}</div>
              <div class="metric-lbl">${cp.desc}</div>
            </div>
          </div>
          <button id="btn-apply-hepatic" class="btn-primary" style="width:100%;">
            一键应用到药品查询 (Child-Pugh ${cp.grade} 级)
          </button>
        </div>
      </section>
    `
    }
  `;

  document.querySelectorAll('.calc-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.calcTab = btn.dataset.ctab;
      renderCalculators();
    });
  });

  if (state.calcTab === 'renal') {
    document.querySelectorAll('[data-sex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.calcRenalInput.sex = btn.dataset.sex;
        renderCalculators();
      });
    });
    const bindField = (id, key) => {
      document.getElementById(id).addEventListener('change', (e) => {
        state.calcRenalInput[key] = e.target.value;
        renderCalculators();
      });
    };
    bindField('calc-age', 'age');
    bindField('calc-weight', 'weightKg');
    bindField('calc-height', 'heightCm');
    bindField('calc-scr', 'scr');
    bindField('calc-scr-unit', 'scrUnit');

    const applyBtn = document.getElementById('btn-apply-renal');
    if (applyBtn && cg) {
      applyBtn.addEventListener('click', () => {
        state.patient.renalKey = crclToRenalKey(cg.crcl);
        state.patient.crclValue = cg.crcl;
        savePatientState(state.patient);
        updateGlobalPatientBanner();
        showToast(`已应用 CrCl ${cg.crcl} mL/min 到药品查询`);
        switchTab('drugs');
      });
    }
  } else {
    const bindCp = (id, key) => {
      document.getElementById(id).addEventListener('change', (e) => {
        state.calcHepaticInput[key] = Number(e.target.value);
        renderCalculators();
      });
    };
    bindCp('cp-bili', 'bilirubin');
    bindCp('cp-alb', 'albumin');
    bindCp('cp-inr', 'inr');
    bindCp('cp-asc', 'ascites');
    bindCp('cp-enc', 'encephalopathy');

    document.getElementById('btn-apply-hepatic').addEventListener('click', () => {
      state.patient.hepaticKey = cp.hepaticKey;
      state.patient.childScore = cp.score;
      savePatientState(state.patient);
      updateGlobalPatientBanner();
      showToast(`已应用 Child-Pugh ${cp.grade} 级到药品查询`);
      switchTab('drugs');
    });
  }
}

function renderSaved() {
  els.btnBack.classList.add('hidden');
  els.headerTitle.textContent = '收藏与本机笔记';
  els.headerSubtitle.textContent = '数据保存在本机浏览器，支持离线使用与备份';

  const favDrugs = state.favorites.map((id) => getDrugById(id)).filter(Boolean);
  const allNotes = getAllNotes();
  const noteEntries = Object.entries(allNotes)
    .map(([id, text]) => ({ drug: getDrugById(id), text }))
    .filter((item) => item.drug);

  els.main.innerHTML = `
    <div class="section-label"><span>常用收藏 (${favDrugs.length})</span></div>
    ${
      favDrugs.length
        ? `<div class="drug-list" style="margin-bottom:16px;">${favDrugs.map(renderDrugCard).join('')}</div>`
        : `<div class="card empty-state" style="padding:20px;">暂无收藏药品，点击药品详情右上角“☆ 收藏”即可置顶常用药。</div>`
    }

    <div class="section-label"><span>我的院内/个人备注 (${noteEntries.length})</span></div>
    ${
      noteEntries.length
        ? noteEntries
            .map(
              (n) => `
          <div class="card" data-open-drug="${n.drug.id}" style="cursor:pointer;">
            <div style="font-weight:700;margin-bottom:4px;">${escapeHtml(n.drug.name)} <span style="font-size:12px;color:var(--text-subtle);font-weight:400;">(${escapeHtml(n.drug.englishName)})</span></div>
            <div style="font-size:13.5px;color:var(--text-muted);white-space:pre-wrap;">${escapeHtml(n.text)}</div>
          </div>
        `
            )
            .join('')
        : `<div class="card empty-state" style="padding:20px;">尚未添加个人备注。</div>`
    }

    <section class="card">
      <h3 class="card-title">数据备份与恢复</h3>
      <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">
        换手机或清理浏览器缓存前，可将你的收藏和院内笔记导出为 JSON 文件保存。
      </div>
      <div class="btn-row">
        <button id="btn-export" class="btn-primary">导出 JSON 备份</button>
        <label class="btn-secondary" style="display:inline-flex;align-items:center;cursor:pointer;">
          导入备份
          <input id="input-import" type="file" accept="application/json" class="hidden" />
        </label>
      </div>
    </section>
  `;

  document.querySelectorAll('.drug-card').forEach((card) => {
    card.addEventListener('click', () => openDrugDetail(card.dataset.drugId));
  });
  document.querySelectorAll('[data-open-drug]').forEach((el) => {
    el.addEventListener('click', () => openDrugDetail(el.dataset.openDrug));
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([exportUserData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `icu-abx-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出备份文件');
  });

  document.getElementById('input-import').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importUserData(reader.result);
        state.favorites = getFavorites();
        showToast('备份已成功恢复');
        renderSaved();
      } catch {
        showToast('导入失败：文件格式无效');
      }
    };
    reader.readAsText(file);
  });
}

function openDrugDetail(drugId) {
  state.selectedDrugId = drugId;
  state.recent = addRecent(drugId);
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function switchTab(tab) {
  state.tab = tab;
  state.selectedDrugId = null;
  els.navItems.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function buildComboAlerts(selectedIds) {
  const has = (id) => selectedIds.includes(id);
  const hasAny = (ids) => ids.some((id) => selectedIds.includes(id));
  const alerts = [];

  const gnIds = ['crab', 'cre-kpc', 'cre-mbl', 'dtr-pa', 'stenotrophomonas', 'esbl-e', 'ampc-e'];
  if (has('mrsa') && hasAny(gnIds)) {
    alerts.push('🚨 避开【万古霉素 + 哌拉西林/他唑巴坦】（AKI 风险倍增 2–3 倍）！抗 G- 优选头孢吡肟或美罗培南，或肺炎直接选利奈唑胺。');
  }
  if (has('aspergillus') && has('mucorales')) {
    alerts.push('🚨 曲霉 + 毛霉共存：【伏立康唑与棘白菌素对毛霉无效！】首选高剂量两性霉素 B 脂质体 (5–10 mg/kg) 或艾沙康唑 / 泊沙康唑一箭双雕覆盖。');
  }
  if (has('covid-19') && hasAny(['aspergillus', 'mucorales', 'candida'])) {
    alerts.push('🚨 严重相互作用：Paxlovid / 先诺欣（含利托那韦）严禁与伏立康唑联用！合并曲霉时抗真菌优先换用两性霉素 B 脂质体。');
  }
  if (has('pjp') && has('cmv')) {
    alerts.push('🚨 重度骨髓抑制叠加：【TMP-SMX + 更昔洛韦】联用极易诱发粒缺与血小板骤降，务必每 2–3 天复查血常规与血钾！');
  }
  if (has('cmv') && hasAny(['crab', 'cre-kpc', 'esbl-e', 'nocardia'])) {
    alerts.push('⚠️ 更昔洛韦严禁与【亚胺培南西司他丁】联用（显著增加癫痫发作风险），需用碳青霉烯时优选美罗培南！');
  }
  const gnCount = gnIds.filter((id) => has(id)).length;
  if (gnCount >= 2) {
    alerts.push('⚠️ 多重耐药 G- 菌共存：先结合定量培养/涂片吞噬鉴别【定植 vs 真性责任菌】，优先选择交叉覆盖药，避免多黏菌素 + 氨基糖苷 + 万古霉素三重肾毒性叠加。');
  }
  if (has('influenza') && has('aspergillus')) {
    alerts.push('🔥 重症流感合并肺曲霉 (IAPA)：立即同步启动抗病毒（奥司他韦/帕拉米韦）+ 抗曲霉（伏立康唑/艾沙康唑），并警惕继发 MRSA 坏死性肺炎！');
  }
  alerts.push('💡 ICU 共生感染原则：加强感染源控制（引流/清创/拔管），并在 48–72 h 依据药敏与临床轨迹及时降阶梯去重。');
  return alerts;
}

function renderPathogens() {
  els.btnBack.classList.add('hidden');
  els.headerTitle.textContent = '病原体治疗推荐';
  els.headerSubtitle.textContent = '单病原体 + ICU 混合共生推荐 · 点击药名直达调量';

  const q = state.pathogenQuery.trim().toLowerCase();
  const filtered = PATHOGENS.filter((p) => {
    if (state.comboMode && p.category === 'polymicrobial') {
      return false;
    }
    if (state.pathogenCategory !== 'all' && p.category !== state.pathogenCategory) {
      return false;
    }
    if (!q) return true;
    const hay = [p.name, p.englishName, p.keywords, p.firstLine, p.alternatives].join(' ').toLowerCase();
    return hay.includes(q);
  });

  const pickedPathogens = state.selectedPathogenIds
    .map((id) => PATHOGENS.find((p) => p.id === id))
    .filter(Boolean);

  // Compute overlapping drugs that cover ALL picked pathogens
  let sharedDrugs = [];
  if (pickedPathogens.length >= 2) {
    const firstSet = new Set(pickedPathogens[0].drugIds || []);
    const intersectIds = [...firstSet].filter((did) =>
      pickedPathogens.slice(1).every((p) => (p.drugIds || []).includes(did))
    );
    sharedDrugs = intersectIds.map((id) => getDrugById(id)).filter(Boolean);
  }
  const comboAlerts = pickedPathogens.length >= 2 ? buildComboAlerts(state.selectedPathogenIds) : [];

  els.main.innerHTML = `
    <div class="search-box">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="pathogen-search-input" class="search-input" type="search" placeholder="搜病原体/共生组合 (如 CRAB、混合、MRSA、曲霉、PJP)..." value="${escapeHtml(state.pathogenQuery)}" autocomplete="off" />
      ${state.pathogenQuery ? '<button id="btn-clear-pathogen" class="search-clear" aria-label="清空">×</button>' : ''}
    </div>

    <div class="pills-row" id="pathogen-cat-pills">
      ${PATHOGEN_CATEGORIES.filter((c) => !state.comboMode || c.id !== 'polymicrobial')
        .map(
          (c) => `<button class="cat-pill ${state.pathogenCategory === c.id ? 'active' : ''}" data-pcat="${c.id}">${c.label}</button>`
        )
        .join('')}
    </div>

    <div class="combo-bar">
      <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">
        ${state.comboMode ? `多选共生分析：已选 ${pickedPathogens.length} 种（建议 2–3 种）` : '遇到多种病原体共存？'}
      </span>
      <div style="display:flex;gap:6px;align-items:center;">
        ${state.comboMode && pickedPathogens.length ? '<button id="btn-combo-clear" class="link-btn" style="color:var(--text-subtle);">清空</button>' : ''}
        <button id="btn-combo-toggle" class="combo-toggle-btn ${state.comboMode ? 'active' : ''}">
          ${state.comboMode ? '退出叠加' : '多选叠加分析'}
        </button>
      </div>
    </div>

    ${
      state.comboMode && pickedPathogens.length >= 2
        ? `
      <section class="combo-summary-card">
        <div class="match-header" style="margin-bottom:4px;">
          <span class="match-title">🧬 多病原体共生联合分析</span>
          <span class="badge badge-primary">${pickedPathogens.length} 种共存</span>
        </div>
        <div class="combo-chips">
          ${pickedPathogens
            .map((p) => `<button class="combo-chip" data-toggle-pick="${p.id}">${escapeHtml(p.name.split(' ')[0])} ×</button>`)
            .join('')}
        </div>

        <div class="dose-block dose-guide">
          <span class="dose-tag">✨ 可同时覆盖所选病原体的交叉药物</span>
          ${
            sharedDrugs.length
              ? `
            <div style="font-size:12.5px;margin-bottom:6px;">以下药物在所选病原体的指南方案中均有重叠，可作为精简联合的交叉骨架（点击直接查肝肾调量）：</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${sharedDrugs.map((d) => `<button class="drug-link-chip" data-open-drug="${d.id}">${escapeHtml(d.name)}</button>`).join('')}
            </div>
          `
              : `<div style="font-size:13px;">所选病原体跨属/跨界（如细菌+真菌/病毒），<strong>无单药可全覆盖</strong>，需针对各责任病原体精准联用：</div>`
          }
        </div>

        <div class="dose-block dose-nmpa" style="margin-top:7px;">
          <span class="dose-tag">各病原体一线核心药速览</span>
          ${pickedPathogens
            .map(
              (p) =>
                `<div style="margin-bottom:5px;"><strong>• ${escapeHtml(p.name)}：</strong>${escapeHtml(p.firstLine)}</div>`
            )
            .join('')}
        </div>

        <div class="pathogen-pitfall">
          <strong>联合用药避坑与去重预警：</strong>
          ${comboAlerts.map((a) => `<div style="margin-top:4px;">${escapeHtml(a)}</div>`).join('')}
        </div>
      </section>
    `
        : ''
    }

    <div class="section-label">
      <span>${state.pathogenQuery ? '匹配病原体' : PATHOGEN_CATEGORIES.find((c) => c.id === state.pathogenCategory)?.label}</span>
      <span>共 ${filtered.length} 类</span>
    </div>

    ${
      filtered.length
        ? filtered
            .map((p) => {
              const linkedDrugs = (p.drugIds || []).map((id) => getDrugById(id)).filter(Boolean);
              const isPicked = state.selectedPathogenIds.includes(p.id);
              return `
          <article class="pathogen-card ${isPicked ? 'is-picked' : ''}">
            <div class="pathogen-header">
              <div>
                <h3 class="pathogen-name">${escapeHtml(p.name)}</h3>
                <div class="drug-en">${escapeHtml(p.englishName)}</div>
              </div>
              ${
                state.comboMode
                  ? `<button class="pathogen-select-btn ${isPicked ? 'selected' : ''}" data-toggle-pick="${p.id}">${isPicked ? '✓ 已加入' : '+ 叠加'}</button>`
                  : `<span class="badge badge-${p.category === 'polymicrobial' ? 'primary' : p.urgency === 'danger' ? 'danger' : 'caution'}">${p.category === 'polymicrobial' ? '共生/混合' : p.urgency === 'danger' ? '高危/MDRO' : '重点病原体'}</span>`
              }
            </div>

            <div class="dose-block dose-guide">
              <span class="dose-tag">一线首选方案</span>
              <div>${escapeHtml(p.firstLine)}</div>
            </div>

            <div class="dose-block dose-nmpa">
              <span class="dose-tag">备选 / 联合 / 降阶梯</span>
              <div>${escapeHtml(p.alternatives)}</div>
            </div>

            <div class="pathogen-pitfall">${escapeHtml(p.pitfalls)}</div>

            ${
              linkedDrugs.length
                ? `
              <div class="drug-link-row">
                <span style="font-size:11.5px;color:var(--text-subtle);align-self:center;margin-right:2px;">查肝肾剂量 →</span>
                ${linkedDrugs
                  .map((d) => `<button class="drug-link-chip" data-open-drug="${d.id}">${escapeHtml(d.name)}</button>`)
                  .join('')}
              </div>
            `
                : ''
            }

            <div class="pathogen-refs">依据：${escapeHtml(p.references.join(' · '))}</div>
          </article>
        `;
            })
            .join('')
        : `<div class="empty-state">未找到匹配病原体，试试输入 CRAB、混合、MRSA、曲霉、毛霉、PJP、流感等。</div>`
    }

    <div class="disclaimer">
      <strong>临床提示：</strong>病原体及混合共生方案汇总 IDSA 2024 AMR 指南、SSC 及中国权威专家共识，点击任意药名可直接进入该药详情并自动套用你当前设定的患者肝肾功能状态。最终方案请结合定量培养、药敏与感染部位调整。
    </div>
  `;

  const input = document.getElementById('pathogen-search-input');
  input.addEventListener('input', (e) => {
    state.pathogenQuery = e.target.value;
    renderPathogens();
    const newInput = document.getElementById('pathogen-search-input');
    newInput.focus();
    newInput.setSelectionRange(newInput.value.length, newInput.value.length);
  });

  const clearBtn = document.getElementById('btn-clear-pathogen');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.pathogenQuery = '';
      renderPathogens();
    });
  }

  document.querySelectorAll('#pathogen-cat-pills .cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pathogenCategory = btn.dataset.pcat;
      renderPathogens();
    });
  });

  document.getElementById('btn-combo-toggle').addEventListener('click', () => {
    state.comboMode = !state.comboMode;
    if (state.comboMode && state.pathogenCategory === 'polymicrobial') {
      state.pathogenCategory = 'all';
    }
    if (!state.comboMode) {
      state.selectedPathogenIds = [];
    }
    renderPathogens();
  });

  const clearComboBtn = document.getElementById('btn-combo-clear');
  if (clearComboBtn) {
    clearComboBtn.addEventListener('click', () => {
      state.selectedPathogenIds = [];
      renderPathogens();
    });
  }

  document.querySelectorAll('[data-toggle-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.togglePick;
      const idx = state.selectedPathogenIds.indexOf(id);
      if (idx >= 0) {
        state.selectedPathogenIds.splice(idx, 1);
      } else {
        if (state.selectedPathogenIds.length >= 4) {
          showToast('最多同时叠加 4 种病原体');
          return;
        }
        state.selectedPathogenIds.push(id);
      }
      renderPathogens();
    });
  });

  document.querySelectorAll('[data-open-drug]').forEach((btn) => {
    btn.addEventListener('click', () => openDrugDetail(btn.dataset.openDrug));
  });
}

function render() {
  updateGlobalPatientBanner();
  if (state.selectedDrugId) {
    renderDrugDetail(state.selectedDrugId);
    return;
  }
  if (state.tab === 'drugs') {
    renderDrugsHome();
  } else if (state.tab === 'pathogens') {
    renderPathogens();
  } else if (state.tab === 'calc') {
    renderCalculators();
  } else {
    renderSaved();
  }
}

// Global Event Listeners
els.btnBack.addEventListener('click', () => {
  state.selectedDrugId = null;
  render();
});

els.navItems.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

els.btnTheme.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  setTheme(next);
  applyTheme();
  showToast(next === 'dark' ? '已切换深色护眼模式' : '已切换浅色模式');
});

els.btnResetPatient.addEventListener('click', () => {
  state.patient = {
    renalKey: 'normal',
    hepaticKey: 'normal',
    crclValue: null,
    childScore: null
  };
  savePatientState(state.patient);
  updateGlobalPatientBanner();
  showToast('已重置为肝肾功能正常');
  render();
});

// PWA Install Prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  els.btnInstall.classList.remove('hidden');
});

els.btnInstall.addEventListener('click', async () => {
  if (!state.deferredInstallPrompt) return;
  state.deferredInstallPrompt.prompt();
  await state.deferredInstallPrompt.userChoice;
  state.deferredInstallPrompt = null;
  els.btnInstall.classList.add('hidden');
});

// Register Service Worker for Offline PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

applyTheme();
render();
