// ═══════════════════════════════════════════════
    //  STATE
    // ═══════════════════════════════════════════════
    let APP = {
      user: { name: 'Admin', org: 'SBI Bank', type: 'bank' },
      pendingPanel: null,
      bankRulesSaved: false,
      hrRulesSaved: false,
      healthRulesSaved: false,
      bankAnalyzed: false,
      hrAnalyzed: false,
      healthAnalyzed: false
    };

    // ═══════════════════════════════════════════════
    //  TOAST
    // ═══════════════════════════════════════════════
    function showToast(icon, msg, type = 'ok') {
      const t = document.getElementById('toast');
      document.getElementById('t-ic').textContent = icon;
      document.getElementById('t-msg').textContent = msg;
      t.className = `toast t-${type} show`;
      clearTimeout(t._tid);
      t._tid = setTimeout(() => t.classList.remove('show'), 4200);
    }

    // ═══════════════════════════════════════════════
    //  LANDING / NAV
    // ═══════════════════════════════════════════════
    window.addEventListener('scroll', () => {
      document.getElementById('lnav')?.classList.toggle('scrolled', scrollY > 40);
    });

    // ═══════════════════════════════════════════════
    //  LOGIN / LOGOUT
    // ═══════════════════════════════════════════════
    let _pendingPanel = null;

    function openLogin() { document.getElementById('modal').classList.add('open'); }
    function closeLogin() { document.getElementById('modal').classList.remove('open'); }
    document.getElementById('modal').addEventListener('click', e => { if (e.target === document.getElementById('modal')) closeLogin(); });

    function loginTo(panel) {
      _pendingPanel = panel;
      // Auto-select type in modal
      const typeMap = { 'banking': 'bank', 'hr': 'hr', 'healthcare': 'hospital' };
      const typeSelect = document.getElementById('ln-type');
      if (typeSelect && typeMap[panel]) typeSelect.value = typeMap[panel];

      openLogin();
    }

    function doLogin() {
      const name = document.getElementById('ln-name').value.trim() || 'Admin';
      const org = document.getElementById('ln-org').value.trim() || 'SBI Bank';
      const type = document.getElementById('ln-type').value || 'bank';
      APP.user = { name, org, type };
      closeLogin();
      showDashboard();
      if (_pendingPanel) { setTimeout(() => showP(_pendingPanel), 500); _pendingPanel = null; }
    }

    function showDashboard() {
      document.getElementById('pg-landing').classList.remove('active');
      document.getElementById('pg-dashboard').classList.add('active');
      const init = document.getElementById('pg-dashboard');
      init.style.display = 'flex';
      document.getElementById('sb-av').textContent = APP.user.name.charAt(0).toUpperCase();
      document.getElementById('sb-uname').textContent = APP.user.name;

      const map = { bank: 'Banking', hr: 'HR', hospital: 'Healthcare' };
      document.getElementById('sb-urole').textContent = (map[APP.user.type] || 'Banking') + ' · ' + APP.user.org;
      document.getElementById('tb-org').textContent = APP.user.org;

      // Filter Sidebar based on user type
      filterSidebar(APP.user.type);

      showP('overview');
      showToast('🎉', 'Welcome back! Dashboard loaded.', 'ok');
    }

    function filterSidebar(type) {
      // Filter sidebar items
      const items = document.querySelectorAll('.sb-item');
      items.forEach(item => {
        const isCommon = item.textContent.includes('Dashboard') ||
          item.textContent.includes('Bias') ||
          item.textContent.includes('History') ||
          item.textContent.includes('Notifications');

        if (isCommon) {
          item.style.display = 'flex';
          return;
        }

        if (type === 'bank') {
          item.style.display = item.classList.contains('mod-bank') ? 'flex' : 'none';
        } else if (type === 'hr') {
          item.style.display = item.classList.contains('mod-hr') ? 'flex' : 'none';
        } else if (type === 'hospital') {
          item.style.display = item.classList.contains('mod-health') ? 'flex' : 'none';
        } else {
          item.style.display = 'flex';
        }
      });

      // Filter Overview table rows & Bias gauge rows & History rows
      const genericItems = document.querySelectorAll('.mod-bank, .mod-hr, .mod-health');
      genericItems.forEach(el => {
        if (type === 'bank') el.style.display = el.classList.contains('mod-bank') ? '' : 'none';
        else if (type === 'hr') el.style.display = el.classList.contains('mod-hr') ? '' : 'none';
        else if (type === 'hospital') el.style.display = el.classList.contains('mod-health') ? '' : 'none';
        else el.style.display = '';
      });

      // Hide irrelevant History filters
      const histFilters = document.querySelectorAll('.hist-filter .hf-btn');
      histFilters.forEach(btn => {
        if (type === 'admin') {
          btn.style.display = 'inline-block';
        } else if (btn.id === 'hist-filter-all') {
          btn.style.display = 'none';
        } else {
          const isMyType = (type === 'bank' && btn.classList.contains('mod-bank')) ||
            (type === 'hr' && btn.classList.contains('mod-hr')) ||
            (type === 'hospital' && btn.classList.contains('mod-health'));
          btn.style.display = isMyType ? 'inline-block' : 'none';
          if (isMyType) btn.classList.add('act'); else btn.classList.remove('act');
        }
      });

      // Hide module header if in specific mode
      const modHeader = document.querySelector('.sb-sec:nth-of-type(2)');
      if (modHeader && type !== 'admin') modHeader.textContent = 'Active Module';
    }

    function doLogout() {
      document.getElementById('pg-dashboard').classList.remove('active');
      document.getElementById('pg-dashboard').style.display = 'none';
      document.getElementById('pg-landing').classList.add('active');
      showToast('👋', 'Logged out successfully', 'info');
    }

    // ═══════════════════════════════════════════════
    //  CLIENT PORTAL LOGIN
    // ═══════════════════════════════════════════════
    let CLIENT = {
      phone: null,
      name: null,
      type: null,
      requests: [
        { id: 'REQ-2025-001', type: 'bank', status: 'approved', date: 'Apr 25, 2025' },
        { id: 'REQ-2025-002', type: 'hr', status: 'pending', date: 'Apr 24, 2025' },
        { id: 'REQ-2025-003', type: 'healthcare', status: 'rejected', date: 'Apr 23, 2025' }
      ]
    };

    function openClientLogin() {
      document.getElementById('client-modal').classList.add('open');
    }

    function closeClientLogin() {
      document.getElementById('client-modal').classList.remove('open');
    }

    function openClientSignup() {
      document.getElementById('client-signup-modal').classList.add('open');
    }

    function closeClientSignup() {
      document.getElementById('client-signup-modal').classList.remove('open');
    }

    function switchToClientSignup() {
      closeClientLogin();
      setTimeout(openClientSignup, 200);
    }

    function switchToClientLogin() {
      closeClientSignup();
      setTimeout(openClientLogin, 200);
    }

    function doClientLogin() {
      const name = document.getElementById('cl-name').value.trim();
      const phone = document.getElementById('cl-phone').value.trim();
      const type = document.getElementById('cl-type').value;

      if (!name || !phone || !type) {
        showToast('⚠️', 'Please fill all fields', 'error');
        return;
      }

      CLIENT = { phone, name, type };
      closeClientLogin();
      showClientDashboard();
    }

    function doClientSignup() {
      const name = document.getElementById('cs-name').value.trim();
      const phone = document.getElementById('cs-phone').value.trim();
      const type = document.getElementById('cs-type').value;

      if (!name || !phone || !type) {
        showToast('⚠️', 'Please fill all fields', 'error');
        return;
      }

      CLIENT = { phone, name, type };
      closeClientSignup();
      showToast('✅', 'Account created successfully!', 'ok');
      setTimeout(showClientDashboard, 500);
    }

    function showClientDashboard() {
      document.getElementById('pg-landing').classList.remove('active');
      document.getElementById('pg-client-dashboard').classList.add('active');
      const dashboard = document.getElementById('pg-client-dashboard');
      dashboard.style.display = 'flex';

      // Update client info
      document.getElementById('client-sb-av').textContent = CLIENT.name.charAt(0).toUpperCase();
      document.getElementById('client-sb-name').textContent = CLIENT.name;
      
      const typeMap = { bank: 'Bank Request', hr: 'HR Application', healthcare: 'Healthcare Request' };
      document.getElementById('client-sb-type').textContent = typeMap[CLIENT.type] || 'Request';
      document.getElementById('client-tb-org').textContent = CLIENT.phone;
      document.getElementById('client-greeting').textContent = `Hello, ${CLIENT.name}!`;

      showClientPage('overview');
      showToast('🎉', 'Welcome to your portal!', 'ok');
    }

    function doClientLogout() {
      document.getElementById('pg-client-dashboard').classList.remove('active');
      document.getElementById('pg-client-dashboard').style.display = 'none';
      document.getElementById('pg-landing').classList.add('active');
      showToast('👋', 'Logged out successfully', 'info');
    }

    function showClientPage(pageId) {
      // Hide all panels
      const panels = document.querySelectorAll('#pg-client-dashboard .panel');
      panels.forEach(p => p.classList.remove('act'));

      // Show selected panel
      const panel = document.getElementById(`client-panel-${pageId}`);
      if (panel) {
        panel.classList.add('act');
      }

      // Update topbar title
      const titles = {
        overview: 'Overview',
        requests: 'My Requests',
        'new-request': 'New Request',
        messages: 'Messages',
        faq: 'FAQ',
        contact: 'Contact Us'
      };
      document.getElementById('client-tb-title').textContent = titles[pageId] || 'Portal';

      // Update active sidebar item
      const items = document.querySelectorAll('#pg-client-dashboard .sb-item');
      items.forEach(item => item.classList.remove('act'));
      const activeBtn = document.querySelector(`#pg-client-dashboard .sb-nav button[onclick="showClientPage('${pageId}')"]`);
      if (activeBtn) activeBtn.classList.add('act');
    }

    function updateRequestForm(type) {
      document.getElementById('bank-request-form').style.display = type === 'bank' ? 'block' : 'none';
      document.getElementById('hr-request-form').style.display = type === 'hr' ? 'block' : 'none';
      document.getElementById('healthcare-request-form').style.display = type === 'healthcare' ? 'block' : 'none';
    }

    function submitClientRequest(event) {
      event.preventDefault();
      
      const type = document.getElementById('req-type').value;
      if (!type) {
        showToast('⚠️', 'Please select request type', 'error');
        return;
      }

      const newRequest = {
        id: `REQ-${new Date().getFullYear()}-${String(CLIENT.requests.length + 1).padStart(3, '0')}`,
        type: type,
        status: 'pending',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
      };

      CLIENT.requests.push(newRequest);

      // Send to admin panel
      const typeMap = { bank: 'Bank', hr: 'HR', healthcare: 'Healthcare' };
      console.log(`Request submitted to ${typeMap[type]} admin panel:`, newRequest);

      showToast('✅', `Request ${newRequest.id} submitted successfully! It will appear in the ${typeMap[type]} admin panel.`, 'ok');
      
      setTimeout(() => {
        document.getElementById('req-type').value = '';
        updateRequestForm('');
        document.querySelector('#client-panel-new-request form').reset();
        showClientPage('requests');
      }, 1500);
    }

    // Close modals on background click
    document.getElementById('client-modal')?.addEventListener('click', e => { 
      if (e.target === document.getElementById('client-modal')) closeClientLogin(); 
    });

    document.getElementById('client-signup-modal')?.addEventListener('click', e => { 
      if (e.target === document.getElementById('client-signup-modal')) closeClientSignup(); 
    });

    // ═══════════════════════════════════════════════
    //  PANEL NAVIGATION
    // ═══════════════════════════════════════════════
    const PANEL_TITLES = {
      overview: 'Dashboard Overview', banking: 'Banking · Loan Decisions',
      'bank-client': 'Bank · Client Requests', hr: 'HR · Smart Hiring',
      'hr-client': 'HR · Candidate Notifications', healthcare: 'Healthcare · Patient Triage',
      'health-client': 'Healthcare · Patient Notifications',
      bias: 'Bias Analytics · CSV Comparison', history: 'History & Audit Trail',
      notifications: 'Notifications & Alerts'
    };

    function showP(id) {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('act'));
      document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('act'));
      const p = document.getElementById('panel-' + id);
      if (p) p.classList.add('act');
      document.getElementById('tb-title').textContent = PANEL_TITLES[id] || 'Dashboard';
      // Highlight sidebar
      const map = { overview: 0, banking: 1, 'bank-client': 2, hr: 3, 'hr-client': 4, healthcare: 5, 'health-client': 6, bias: 7, history: 8, notifications: 9 };
      const items = document.querySelectorAll('.sb-item');
      if (items[map[id]]) items[map[id]].classList.add('act');
    }

    // ═══════════════════════════════════════════════
    //  TABS
    // ═══════════════════════════════════════════════
    function switchTab(mod, tab) {
      ['form', 'prompt'].forEach(t => {
        const btn = document.getElementById(`${mod}-tab-${t}`);
        const el = document.getElementById(`${mod}-${t}-area`);
        if (btn) btn.classList.toggle('act', t === tab);
        if (el) el.style.display = t === tab ? 'block' : 'none';
      });
    }

    // ═══════════════════════════════════════════════
    //  FILE UPLOAD SIMULATION
    // ═══════════════════════════════════════════════
    const FILE_LABELS = {
      bank: '📄 sbi_loans_dataset.csv — 248 records loaded',
      hr: '📄 tcs_candidates.csv — 12 applicants loaded',
      health: '📄 apollo_patients.csv — 18 patients loaded',
      'bias-old': '📄 old_decisions_2024.csv loaded',
      'bias-new': '📄 equimind_results_2025.csv loaded'
    };

    function simulateUpload(mod) {
      showToast('📂', 'File selected & uploading...', 'info');
      setTimeout(() => {
        const el = document.getElementById(`${mod}-file-name`);
        if (el) { el.style.display = 'block'; el.textContent = FILE_LABELS[mod] || 'File loaded'; }
        showToast('✅', FILE_LABELS[mod] || 'File uploaded!', 'ok');
      }, 900);
    }

    function handleFile(inp, mod) {
      if (inp.files.length) {
        setTimeout(() => {
          const el = document.getElementById(`${mod}-file-name`);
          if (el) { el.style.display = 'block'; el.textContent = '📄 ' + inp.files[0].name + ' — Loaded'; }
          showToast('✅', inp.files[0].name + ' uploaded!', 'ok');
        }, 400);
      }
    }

    // ═══════════════════════════════════════════════
    //  SAVE RULES
    // ═══════════════════════════════════════════════
    function saveRules(mod) {
      const badge = document.getElementById(`${mod}-rules-saved`);
      if (badge) { badge.classList.add('show'); APP[mod + 'RulesSaved'] = true; }
      showToast('💾', 'Rules saved successfully!', 'ok');
    }

    function editRules(mod) {
      const badge = document.getElementById(`${mod}-rules-saved`);
      if (badge) badge.classList.remove('show');
      showToast('✏️', 'Rules unlocked for editing.', 'info');
    }

    // ═══════════════════════════════════════════════
    //  BANKING AI ANALYSIS
    // ═══════════════════════════════════════════════
    function runBankAnalysis() {
      showToast('🤖', 'AI analyzing loan applications...', 'info');
      document.getElementById('bank-status-pill').className = 'pill pill-blue';
      document.getElementById('bank-status-pill').textContent = 'Analyzing...';

      setTimeout(() => {
        APP.bankAnalyzed = true;
        document.getElementById('bank-status-pill').className = 'pill pill-green';
        document.getElementById('bank-status-pill').textContent = '✓ Analysis Complete';

        const body = document.getElementById('bank-results-body');
        body.innerHTML = `
      <!-- APPROVED -->
      <div class="result-box approved show">
        <div class="res-head">
          <div class="res-ic res-ic-ok">✅</div>
          <div><div class="res-title">LOAN APPROVED — Ravi Kumar</div><div class="res-sub">Ref #LN-2041 · Amount ₹3,50,000 · SBI Bank</div></div>
        </div>
        <div class="conf-bar">
          <div class="conf-hd"><span class="conf-lbl">AI Confidence Score</span><span class="conf-val">94%</span></div>
          <div class="conf-tr"><div class="conf-fi conf-green" style="width:94%"></div></div>
        </div>
        <ul class="reason-list">
          <li><span class="ri ri-ok">✓</span>Income ₹45,000/mo exceeds minimum threshold of ₹25,000 by 80%</li>
          <li><span class="ri ri-ok">✓</span>Credit score 740 rated Excellent (minimum required: 650)</li>
          <li><span class="ri ri-ok">✓</span>Stable salaried employment for 4+ years — highly reliable</li>
          <li><span class="ri ri-ok">✓</span>No existing loan defaults found in credit history</li>
          <li><span class="ri ri-ok">✓</span>Loan-to-income ratio 6.5x is within acceptable 10x limit</li>
        </ul>
        <div class="next-steps">📋 <strong>Next Steps for Ravi Kumar:</strong><br>1. Bank relationship manager will call within 24 hours<br>2. Keep documents ready: Aadhaar, PAN, 3 months salary slips, bank statement<br>3. Loan disbursement within 3-5 working days after verification</div>
        <button class="wa-btn wa-green" onclick="showWhatsApp('approved')">📱 View WhatsApp Message</button>
      </div>

      <!-- REJECTED -->
      <div class="result-box rejected show" style="margin-top:.9rem">
        <div class="res-head">
          <div class="res-ic res-ic-no">❌</div>
          <div><div class="res-title">LOAN REJECTED — James Wilson</div><div class="res-sub">Ref #LN-2042 · Amount ₹5,00,000 · SBI Bank</div></div>
        </div>
        <div class="conf-bar">
          <div class="conf-hd"><span class="conf-lbl">AI Confidence Score</span><span class="conf-val conf-val" style="color:var(--red)">91%</span></div>
          <div class="conf-tr"><div class="conf-fi conf-red" style="width:91%"></div></div>
        </div>
        <ul class="reason-list">
          <li><span class="ri ri-no">✗</span>Credit score 580 is below minimum required 650 (gap: 70 points)</li>
          <li><span class="ri ri-no">✗</span>1 existing loan default detected — high risk indicator</li>
          <li><span class="ri ri-ok">✓</span>Income ₹28,000/mo meets threshold of ₹25,000</li>
          <li><span class="ri ri-no">✗</span>Loan-to-income ratio 17.8x exceeds safe limit of 10x</li>
        </ul>
        <div class="improve-box">💡 <strong>How James Wilson can improve for future approval:</strong><br>
        1. <strong>Clear existing default</strong> — this alone can boost credit score by 60-80 pts<br>
        2. Pay all bills/EMIs on time for 6 consecutive months<br>
        3. Keep credit card utilization below 30%<br>
        4. <strong>Reduce loan amount to ₹2,00,000</strong> — income supports this safely<br>
        5. Reapply after 6 months of improved credit history<br>
        <em style="color:var(--green);margin-top:.4rem;display:block">📅 Estimated eligibility: Oct 2025 (if steps above are followed)</em></div>
        <button class="wa-btn wa-red" onclick="showWhatsApp('rejected')">📱 View WhatsApp Message</button>
      </div>

      <!-- FLAGGED -->
      <div class="result-box flagged show" style="margin-top:.9rem">
        <div class="res-head">
          <div class="res-ic res-ic-flag">🚩</div>
          <div><div class="res-title">FLAGGED — Priya Mehta</div><div class="res-sub">Ref #LN-2043 · Amount ₹2,00,000 · Borderline Case</div></div>
        </div>
        <div class="conf-bar">
          <div class="conf-hd"><span class="conf-lbl">AI Confidence Score</span><span class="conf-val" style="color:var(--amber)">68%</span></div>
          <div class="conf-tr"><div class="conf-fi" style="width:68%;background:linear-gradient(90deg,var(--amber),#f5c842)"></div></div>
        </div>
        <ul class="reason-list">
          <li><span class="ri ri-warn">!</span>Income ₹26,000 (threshold ₹25,000) — borderline, minimal buffer</li>
          <li><span class="ri ri-warn">!</span>Credit score 625 (required 650) — close but below threshold</li>
          <li><span class="ri ri-ok">✓</span>No loan defaults · stable employment 2 years</li>
        </ul>
        <div class="flag-box">
          ⚠️ <strong>Flag Reason:</strong> Borderline case — income and credit score are close to thresholds. Manual review recommended before decision.
          <div style="margin-top:.6rem">
            <button class="autosolve-btn" onclick="autoSolveFlag(this)">⚡ Auto-Solve Flag</button>
            <div class="solved-msg" style="display:none">✅ Auto-Solve Applied: Case escalated to senior manager with AI recommendation of CONDITIONAL APPROVAL pending additional income proof submission.</div>
          </div>
        </div>
        <button class="wa-btn wa-amber" onclick="showWhatsApp('flagged')">📱 View WhatsApp Message</button>
      </div>`;

        showToast('✅', 'Analysis complete! 3 decisions + WhatsApp sent to all clients', 'ok');
        // Update bank requests table
        updateReqTable();
      }, 2000);
    }

    function autoSolveFlag(btn) {
      btn.style.display = 'none';
      btn.nextElementSibling.style.display = 'block';
      showToast('⚡', 'Flag auto-resolved! Case escalated to senior manager.', 'ok');
    }

    function updateReqTable() {
      const rows = document.querySelectorAll('#bank-req-table tr');
      if (rows[0]) rows[0].cells[6].innerHTML = '<span class="pill pill-green req-analyzed">✓ Approved</span>';
      rows[0] && (rows[0].cells[7].innerHTML = '<span style="color:var(--green);font-size:.74rem">📱 WhatsApp Sent</span>');
      if (rows[1]) rows[1].cells[6].innerHTML = '<span class="pill pill-red">✗ Rejected</span>';
      rows[1] && (rows[1].cells[7].innerHTML = '<span style="color:var(--red);font-size:.74rem">📱 WhatsApp Sent</span>');
      if (rows[2]) rows[2].cells[6].innerHTML = '<span class="pill pill-amber">🚩 Flagged</span>';
      rows[2] && (rows[2].cells[7].innerHTML = '<span style="color:var(--amber);font-size:.74rem">📱 WhatsApp Sent</span>');
      if (rows[3]) rows[3].cells[6].innerHTML = '<span class="pill pill-green req-analyzed">✓ Approved</span>';
      rows[3] && (rows[3].cells[7].innerHTML = '<span style="color:var(--green);font-size:.74rem">📱 WhatsApp Sent</span>');
    }

    // ═══════════════════════════════════════════════
    //  HR AI ANALYSIS
    // ═══════════════════════════════════════════════
    function runHRAnalysis() {
      showToast('🤖', 'AI ranking candidates...', 'info');
      document.getElementById('hr-status-pill').className = 'pill pill-blue';
      document.getElementById('hr-status-pill').textContent = 'Analyzing...';

      setTimeout(() => {
        APP.hrAnalyzed = true;
        document.getElementById('hr-status-pill').className = 'pill pill-green';
        document.getElementById('hr-status-pill').textContent = '✓ Ranking Complete';
        const role = document.getElementById('hr-role')?.value || 'Data Analyst';

        document.getElementById('hr-results-body').innerHTML = `
      <div style="margin-bottom:.8rem;font-size:.8rem;color:var(--muted)">Role: <strong style="color:var(--ink)">${role}</strong> · 12 applicants analyzed · Top 3 selected</div>
      <div class="cand-card best">
        <div class="cand-rank"><span class="pill pill-green">🥇 Best Fit</span></div>
        <div class="cand-name">Priya Sharma</div>
        <div class="cand-meta">Score: 94% · 3 yrs experience · Python, SQL, Tableau · Communication: 92/100</div>
        <div class="cand-why" style="color:var(--green)">✅ <strong>Selected — Rank 1:</strong> Highest overall score, all required skills present, excellent communication, exceeds experience requirement. Perfect fit for ${role} role.</div>
        <div class="conf-bar" style="margin:.8rem 0 .4rem"><div class="conf-tr"><div class="conf-fi conf-green" style="width:94%"></div></div></div>
        <div class="wa-notif wa-ok" style="margin-top:.5rem">📱 WhatsApp: "🎊 Congratulations Priya Sharma! You have been SELECTED for ${role} at TCS. Our HR team will contact you within 2 working days. Ref: #TCS-2041"</div>
      </div>
      <div class="cand-card">
        <div class="cand-rank"><span class="pill pill-blue">🥈 Rank 2</span></div>
        <div class="cand-name">Rahul Verma</div>
        <div class="cand-meta">Score: 87% · 2.5 yrs · Python, SQL · Communication: 85/100</div>
        <div class="cand-why" style="color:var(--blue)">✅ <strong>Selected — Rank 2:</strong> Good technical skills, meets all minimum requirements. Slightly less visualization experience but strong overall profile.</div>
        <div class="conf-bar" style="margin:.8rem 0 .4rem"><div class="conf-tr"><div class="conf-fi" style="width:87%;background:var(--blue)"></div></div></div>
        <div class="wa-notif wa-ok" style="margin-top:.5rem">📱 WhatsApp: "🎉 Congratulations Rahul Verma! Selected for ${role} at TCS. HR will contact you in 2 business days. Ref: #TCS-2042"</div>
      </div>
      <div class="cand-card">
        <div class="cand-rank"><span class="pill pill-amber">🥉 Rank 3</span></div>
        <div class="cand-name">Sneha Iyer</div>
        <div class="cand-meta">Score: 81% · 2 yrs · Python, R · Communication: 80/100</div>
        <div class="cand-why" style="color:#8a6000">✅ <strong>Selected — Rank 3:</strong> Meets base criteria. Good Python skills. SQL knowledge can be developed. Strong academic background compensates experience gap.</div>
        <div class="conf-bar" style="margin:.8rem 0 .4rem"><div class="conf-tr"><div class="conf-fi" style="width:81%;background:var(--amber)"></div></div></div>
        <div class="wa-notif wa-ok" style="margin-top:.5rem">📱 WhatsApp: "🎉 Congratulations Sneha Iyer! You've been shortlisted for ${role} at TCS. HR will reach you within 2 days. Ref: #TCS-2043"</div>
      </div>
      <div class="cand-card" style="border-left:3px solid var(--red)">
        <div class="cand-rank"><span class="pill pill-red">✗ Not Selected</span></div>
        <div class="cand-name">Arjun Das</div>
        <div class="cand-meta">Score: 62% · 1 yr · Python only · Communication: 70/100</div>
        <div class="cand-why" style="color:var(--red)">❌ <strong>Rejected:</strong> Score below 70% threshold, only 1 year experience (min 2), missing SQL skills, communication below avg.</div>
        <div class="improve-box">💡 <strong>Improvement Tips for Arjun Das:</strong><br>
        1. Get SQL certification (PostgreSQL/MySQL) — 2-3 months — can boost score by ~15pts<br>
        2. Build 2 data analysis portfolio projects on GitHub showcasing Python + SQL<br>
        3. Complete 1 more year of hands-on experience<br>
        4. Practice communication through mock interviews<br>
        <em style="color:var(--green);display:block;margin-top:.4rem">🌟 Reapply after 12 months — TCS encourages your growth!</em></div>
        <div class="wa-notif wa-no" style="margin-top:.5rem">📱 WhatsApp: "Dear Arjun Das, your TCS application for ${role} was not shortlisted. Main gaps: SQL skills & experience. Detailed improvement tips emailed. Keep growing! — TCS HR"</div>
      </div>`;

        showToast('✅', 'Candidates ranked! WhatsApp notifications sent to all 12 applicants', 'ok');
      }, 2000);
    }

    // ═══════════════════════════════════════════════
    //  HEALTHCARE AI ANALYSIS
    // ═══════════════════════════════════════════════
    function runHealthAnalysis() {
      showToast('🤖', 'Analyzing patient data & predicting conditions...', 'info');
      document.getElementById('health-status-pill').className = 'pill pill-blue';
      document.getElementById('health-status-pill').textContent = 'Analyzing...';

      setTimeout(() => {
        APP.healthAnalyzed = true;
        document.getElementById('health-status-pill').className = 'pill pill-green';
        document.getElementById('health-status-pill').textContent = '✓ Triage Complete';

        document.getElementById('health-results-body').innerHTML = `
      <div style="margin-bottom:.9rem;font-size:.8rem;color:var(--muted)">18 patients analyzed · 3 Critical · 4 Risk · 11 Normal · All assigned to doctors</div>
      <div style="overflow-x:auto">
        <table>
          <thead><tr><th>Patient Name</th><th>Age</th><th>Key Vitals</th><th>Problem Identified</th><th>Severity</th><th>Assigned Doctor</th><th>Notification</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Ramesh Kumar</strong></td><td>58</td>
              <td style="font-size:.74rem">SpO2: 86%<br>BP: 160/100</td>
              <td style="font-size:.74rem">Cardiac Emergency — Severely low oxygen saturation with hypertension and chest pain</td>
              <td><span class="pt-sev pt-crit">🚨 CRITICAL</span></td>
              <td style="font-size:.74rem"><strong>Dr. Rajesh Arora</strong><br>Cardiologist · Room 304</td>
              <td><span class="pill pill-red" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
            <tr>
              <td><strong>Meera Patel</strong></td><td>42</td>
              <td style="font-size:.74rem">Temp: 38.9°C<br>HR: 108 bpm</td>
              <td style="font-size:.74rem">High Fever with elevated heart rate — possible viral infection</td>
              <td><span class="pt-sev pt-risk">⚠️ RISK</span></td>
              <td style="font-size:.74rem"><strong>Dr. Suresh Iyer</strong><br>General Physician · OPD 205</td>
              <td><span class="pill pill-amber" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
            <tr>
              <td><strong>Arun Sharma</strong></td><td>67</td>
              <td style="font-size:.74rem">Glucose: 280<br>BP: 145/90</td>
              <td style="font-size:.74rem">Uncontrolled Diabetes with hypertension — requires specialist intervention</td>
              <td><span class="pt-sev pt-risk">⚠️ RISK</span></td>
              <td style="font-size:.74rem"><strong>Dr. Anjali Mehta</strong><br>Endocrinologist · OPD 308</td>
              <td><span class="pill pill-amber" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
            <tr>
              <td><strong>Sunita Devi</strong></td><td>34</td>
              <td style="font-size:.74rem">Temp: 37.1°C<br>BP: 118/78</td>
              <td style="font-size:.74rem">All vitals within normal range — routine preventive checkup</td>
              <td><span class="pt-sev pt-norm">✅ NORMAL</span></td>
              <td style="font-size:.74rem"><strong>Dr. V. Nair</strong><br>General Doctor · OPD 102</td>
              <td><span class="pill pill-green" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
            <tr>
              <td><strong>Kartik Joshi</strong></td><td>72</td>
              <td style="font-size:.74rem">SpO2: 88%<br>HR: 125 bpm</td>
              <td style="font-size:.74rem">EMERGENCY — Critically low SpO2 with very high heart rate, possible acute respiratory failure</td>
              <td><span class="pt-sev pt-emer">🆘 EMERGENCY</span></td>
              <td style="font-size:.74rem"><strong>Dr. Priya Nair</strong><br>Pulmonologist · ICU</td>
              <td><span class="pill pill-red" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
            <tr>
              <td><strong>Deepa Krishnan</strong></td><td>28</td>
              <td style="font-size:.74rem">Temp: 36.8°C<br>BP: 115/75</td>
              <td style="font-size:.74rem">Normal vitals — minor digestive complaint, no serious concern</td>
              <td><span class="pt-sev pt-norm">✅ NORMAL</span></td>
              <td style="font-size:.74rem"><strong>Dr. V. Nair</strong><br>General Doctor · OPD 102</td>
              <td><span class="pill pill-green" style="font-size:.7rem">📱 Sent</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem;margin-top:1rem">
        <div style="background:var(--red-bg);border:1px solid rgba(231,76,60,.2);border-radius:9px;padding:.8rem;text-align:center"><div style="font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:var(--red)">2</div><div style="font-size:.7rem;color:var(--red)">Critical</div></div>
        <div style="background:rgba(155,0,0,.08);border:1px solid rgba(155,0,0,.15);border-radius:9px;padding:.8rem;text-align:center"><div style="font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:#900">1</div><div style="font-size:.7rem;color:#900">Emergency</div></div>
        <div style="background:var(--amber-bg);border:1px solid rgba(232,184,75,.25);border-radius:9px;padding:.8rem;text-align:center"><div style="font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:#8a6000">2</div><div style="font-size:.7rem;color:#8a6000">Risk</div></div>
        <div style="background:var(--green-bg);border:1px solid rgba(26,107,74,.2);border-radius:9px;padding:.8rem;text-align:center"><div style="font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;color:var(--green)">13</div><div style="font-size:.7rem;color:var(--green)">Normal</div></div>
      </div>`;

        showToast('✅', '18 patients triaged! All assigned to doctors. WhatsApp sent to patients & families', 'ok');
      }, 2200);
    }

    // ═══════════════════════════════════════════════
    //  BIAS COMPARISON
    // ═══════════════════════════════════════════════
    function runBiasCompare() {
      showToast('📊', 'Comparing datasets for bias...', 'info');
      setTimeout(() => {
        document.getElementById('bias-results').style.display = 'block';
        showToast('✅', 'Bias comparison complete! 87% reduction detected by EquiMind AI', 'ok');
      }, 2000);
    }

    // ═══════════════════════════════════════════════
    //  CHATBOTS
    // ═══════════════════════════════════════════════
    const CHAT_RESPONSES = {
      bank: {
        default: "I can help with loan analysis. Try: 'Why was Ravi approved?', 'Show rejection reasons', or 'What is the approval rate?'",
        ravi: "✅ Ravi Kumar was APPROVED because: Credit score 740 (excellent), income ₹45,000/mo (80% above threshold), 4+ years stable employment, zero loan defaults. Confidence: 94%.",
        james: "❌ James Wilson was REJECTED because: Credit score 580 below minimum 650 (gap: 70pts), 1 existing loan default found. Income meets threshold. Suggest clearing default and reapplying in 6 months.",
        flag: "🚩 Flagged cases are borderline applications where AI confidence is below 75%. They can be Auto-Solved (escalated to senior manager) or manually reviewed by a loan officer.",
        rate: "📊 Current analysis: 77% approval rate (192/248), 23% rejection (56/248). 4 cases flagged for review. Fairness score: 94/100.",
        approve: "Loan is approved when: credit score ≥ 650, income ≥ ₹25,000/mo, no existing defaults, loan-to-income ratio ≤ 10x, employment ≥ 1 year.",
        reject: "Loan is rejected when: credit score < 500, OR existing defaults found, OR loan amount > 10x monthly income, OR income < ₹25,000/mo."
      },
      hr: {
        default: "Hi! I help with hiring decisions. Try: 'Give best candidate for Data Analyst', 'Why was Arjun rejected?', 'Compare top candidates'",
        best: "🥇 Best candidate for Data Analyst is PRIYA SHARMA — Score: 94%, 3 years exp, Python+SQL+Tableau skills, Communication: 92/100. She was automatically selected as Rank 1.",
        arjun: "❌ Arjun Das was NOT selected: Score 62% (below 70% threshold), only 1yr experience (min 2), missing SQL skills. Improvement tips: Get SQL certification, build portfolio projects, reapply in 12 months.",
        rank: "📋 Current rankings: 🥇 Priya Sharma (94%) · 🥈 Rahul Verma (87%) · 🥉 Sneha Iyer (81%) · ❌ Arjun Das (62% - Not selected)",
        compare: "Top 2 comparison — Priya Sharma vs Rahul Verma: Priya leads in score (+7%), experience (+6mo), skills (3 vs 2), communication (+7pts). Both selected. Priya is Rank 1.",
        improve: "Improvement tips for rejected candidates: 1. SQL certification 2. Data analysis portfolio on GitHub 3. Practice communication skills 4. Gain 1+ more years hands-on experience"
      },
      health: {
        default: "Hello! Medical assistant here. Ask about patient conditions, severity, or doctor assignments.",
        critical: "🚨 Critical patients: Ramesh Kumar (SpO2 86%, BP 160/100) → Dr. Arora (Cardiologist), Kartik Joshi (SpO2 88%, HR 125) → Dr. Priya Nair (Pulmonologist, ICU). Both notified.",
        ramesh: "Patient Ramesh Kumar (58M): SpO2 critically low at 86% (normal: 95%+), BP 160/100 (Stage 2 hypertension), chest pain. CRITICAL → Assigned to Dr. Rajesh Arora (Cardiologist, Room 304).",
        assign: "Doctor assignment logic: SpO2 < 90% or Chest pain → Cardiologist. Glucose > 300 → Endocrinologist. Temp > 39°C or HR > 120 → Emergency/ICU. Fever 38-39°C → General Physician. Normal vitals → General Doctor.",
        normal: "✅ Normal patients today: Sunita Devi (all vitals normal) and Deepa Krishnan. Both assigned to Dr. V. Nair (General Doctor, OPD 102) for routine consultation.",
        emergency: "🆘 Emergency case: Kartik Joshi (72M) — SpO2 88%, HR 125 bpm. Acute respiratory failure suspected. Admitted to ICU under Dr. Priya Nair (Pulmonologist). Family notified via WhatsApp."
      }
    };

    function sendChat(mod) {
      const inp = document.getElementById(`${mod}-chat-inp`);
      const val = inp.value.trim();
      if (!val) return;
      addMsg(`${mod}-chat`, val, 'user');
      inp.value = '';
      setTimeout(() => {
        const v = val.toLowerCase();
        const R = CHAT_RESPONSES[mod];
        let resp = R.default;
        if (mod === 'bank') {
          if (v.includes('ravi') || v.includes('approv')) resp = R.ravi;
          else if (v.includes('james') || v.includes('reject')) resp = R.james;
          else if (v.includes('flag')) resp = R.flag;
          else if (v.includes('rate') || v.includes('stat')) resp = R.rate;
          else if (v.includes('criteria') || v.includes('require')) resp = v.includes('reject') ? R.reject : R.approve;
        } else if (mod === 'hr') {
          if (v.includes('best') || v.includes('analyst') || v.includes('priya')) resp = R.best;
          else if (v.includes('arjun') || v.includes('reject')) resp = R.arjun;
          else if (v.includes('rank') || v.includes('list')) resp = R.rank;
          else if (v.includes('compar')) resp = R.compare;
          else if (v.includes('improv') || v.includes('tip')) resp = R.improve;
        } else if (mod === 'health') {
          if (v.includes('critical') || v.includes('danger')) resp = R.critical;
          else if (v.includes('ramesh')) resp = R.ramesh;
          else if (v.includes('assign') || v.includes('doctor')) resp = R.assign;
          else if (v.includes('normal')) resp = R.normal;
          else if (v.includes('emergency') || v.includes('kartik')) resp = R.emergency;
        }
        addMsg(`${mod}-chat`, resp, 'bot');
      }, 700);
    }

    function addMsg(id, text, type) {
      const c = document.getElementById(id);
      if (!c) return;
      const d = document.createElement('div');
      d.className = `msg ${type}`;
      d.textContent = text;
      c.appendChild(d);
      c.scrollTop = c.scrollHeight;
    }

    // ═══════════════════════════════════════════════
    //  HISTORY FILTER
    // ═══════════════════════════════════════════════
    function filterHist(type, btn) {
      document.querySelectorAll('.hf-btn').forEach(b => b.classList.remove('act'));
      btn.classList.add('act');
      document.querySelectorAll('.hist-row').forEach(r => {
        r.style.display = (type === 'all' || r.classList.contains(type)) ? '' : 'none';
      });
    }

    // ═══════════════════════════════════════════════
    //  EXPORT — Real Download Functions
    // ═══════════════════════════════════════════════
    const EXPORT_DATA = {
      Banking: {
        headers: ['Name','Ref','Amount (₹)','Income (₹/mo)','Credit Score','Employment','Decision','Confidence'],
        rows: [
          ['Ravi Kumar','#LN-2041','3,50,000','45,000','740','4+ years','APPROVED','94%'],
          ['James Wilson','#LN-2042','5,00,000','28,000','580','2 years','REJECTED','91%'],
          ['Priya Mehta','#LN-2043','2,00,000','26,000','625','2 years','FLAGGED','68%'],
          ['Sunita Rao','#LN-2044','1,50,000','32,000','690','3 years','APPROVED','89%'],
        ]
      },
      HR: {
        headers: ['Candidate','Role','Score (%)','Experience (yrs)','Skills','Communication','Decision','Ref'],
        rows: [
          ['Priya Sharma','Data Analyst','94','3','Python, SQL, Tableau','92/100','SELECTED – Rank 1','#TCS-2041'],
          ['Rahul Verma','Data Analyst','87','2.5','Python, SQL','85/100','SELECTED – Rank 2','#TCS-2042'],
          ['Sneha Iyer','Data Analyst','81','2','Python, R','80/100','SELECTED – Rank 3','#TCS-2043'],
          ['Arjun Das','Data Analyst','62','1','Python','70/100','NOT SELECTED','#TCS-2044'],
        ]
      },
      Healthcare: {
        headers: ['Patient','Age','SpO2 (%)','BP','Temp (°C)','Heart Rate','Severity','Assigned Doctor'],
        rows: [
          ['Ramesh Kumar','58','86','160/100','37.2','98 bpm','CRITICAL','Dr. Rajesh Arora (Cardiology)'],
          ['Meera Patel','42','97','125/82','38.9','108 bpm','RISK','Dr. Suresh Iyer (General)'],
          ['Arun Sharma','67','95','145/90','37.0','88 bpm','RISK','Dr. Anjali Mehta (Endocrinology)'],
          ['Sunita Devi','34','98','118/78','37.1','76 bpm','NORMAL','Dr. V. Nair (General)'],
          ['Kartik Joshi','72','88','130/85','37.5','125 bpm','EMERGENCY','Dr. Priya Nair (ICU)'],
          ['Deepa Krishnan','28','99','115/75','36.8','72 bpm','NORMAL','Dr. V. Nair (General)'],
        ]
      },
      History: {
        headers: ['Date & Time','Module','Dataset','Total','Approved','Rejected','Flagged','Fairness Score'],
        rows: [
          ['Apr 26, 2025 · 14:22','Banking','sbi_loans_apr26.csv','248','192 (77%)','56 (23%)','4','94'],
          ['Apr 26, 2025 · 11:05','HR','tcs_candidates_apr26.csv','12','3 Selected','9 Rejected','1','88'],
          ['Apr 25, 2025 · 16:40','Healthcare','apollo_patients_apr25.csv','18','12 Normal','3 Critical','3 Risk','96'],
          ['Apr 24, 2025 · 09:18','Banking','sbi_loans_apr24.csv','302','240 (79%)','62 (21%)','6','91'],
          ['Apr 23, 2025 · 13:55','HR','tcs_hiring_apr23.csv','28','8 Selected','20 Rejected','0','82'],
          ['Apr 22, 2025 · 08:30','Healthcare','apollo_patients_apr22.csv','24','16 Normal','5 Critical','3 Risk','94'],
        ]
      },
      BiasReport: {
        headers: ['Bias Metric','Before EquiMind (%)','After EquiMind (%)','Reduction (%)'],
        rows: [
          ['Gender Bias','34','4','88'],
          ['Age Group Bias','28','5','82'],
          ['Income Bracket Bias','22','3','86'],
          ['Geographic Bias','18','2','89'],
          ['Racial / Ethnic Bias','41','5','88'],
          ['Overall Fairness Score','—','92 / 100','87'],
        ]
      }
    };

    function exportExcel(module) {
      showToast('📊', 'Downloading Excel file...', 'info');
      const data = EXPORT_DATA[module] || EXPORT_DATA['History'];
      const { headers, rows } = data;
      const escape = v => `"${String(v).replace(/"/g, '""')}"`;
      const csv = [headers.map(escape).join(','), ...rows.map(r => r.map(escape).join(','))].join('\r\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `EquiMind_${module}_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setTimeout(() => showToast('✅', `${module} report downloaded as Excel/CSV!`, 'ok'), 800);
    }

    function exportPDF(module) {
      showToast('📄', 'Generating PDF report...', 'info');
      const data = EXPORT_DATA[module] || EXPORT_DATA['History'];
      const { headers, rows } = data;
      const now = new Date().toLocaleString('en-IN');
      const org = APP.user?.org || 'EquiMind AI';
      const user = APP.user?.name || 'Admin';
      const thCells = headers.map(h => `<th>${h}</th>`).join('');
      const trRows = rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>EquiMind AI – ${module} Report</title>
      <style>@page{size:A4 landscape;margin:15mm}*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Segoe UI',Arial,sans-serif;font-size:11px;color:#0b0f1a}.header{display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:2px solid #1a6b4a;margin-bottom:16px}.logo{font-size:18px;font-weight:800}.logo span{color:#1a6b4a}.meta{font-size:10px;color:#7a7e8a;text-align:right}.title{font-size:15px;font-weight:700;margin-bottom:14px}table{width:100%;border-collapse:collapse}th{background:#0b0f1a;color:#f3f1ec;padding:7px 10px;font-size:10px;text-align:left;text-transform:uppercase}td{padding:7px 10px;border-bottom:1px solid #e5e3de;font-size:10.5px}tr:nth-child(even) td{background:#f9f8f5}.footer{margin-top:16px;font-size:9px;color:#7a7e8a;text-align:center;border-top:1px solid #e5e3de;padding-top:8px}.badge{display:inline-block;background:rgba(26,107,74,.12);color:#1a6b4a;padding:2px 8px;border-radius:100px;font-size:9px;font-weight:700;margin-bottom:12px}</style>
      </head><body><div class="header"><div class="logo">Equi<span>Mind</span> AI</div><div class="meta"><div><strong>Organisation:</strong> ${org}</div><div><strong>Generated by:</strong> ${user}</div><div><strong>Date:</strong> ${now}</div></div></div>
      <div class="badge">📊 ${module} Module Report</div><div class="title">${module} — AI Decision Report</div>
      <table><thead><tr>${thCells}</tr></thead><tbody>${trRows}</tbody></table>
      <div class="footer">EquiMind AI · Fairness-First AI Platform · Confidential · Generated ${now}</div></body></html>`;
      const win = window.open('', '_blank', 'width=900,height=650');
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => { win.print(); setTimeout(() => win.close(), 500); }, 600);
      setTimeout(() => showToast('✅', `${module} PDF opened — use Ctrl+P / Save as PDF!`, 'ok'), 1000);
    }
  
    // WhatsApp Modal Functions
    const WA_MESSAGES = {
      approved: { name: 'Ravi Kumar', phone: '+91 98765 43210', avatar: 'u{1F9D1}', message: 'Hi Ravi Kumar! Your SBI loan of Rs3,50,000 has been APPROVED! Score: 94%. Our manager will call in 24hrs. Ref: #LN-2041 u2014 SBI Bank', deliveryStatus: 'Delivered and Read' },
      rejected: { name: 'James Wilson', phone: '+91 87654 32109', avatar: 'u{1F464}', message: 'Dear James Wilson, your SBI loan (Rs5L) was not approved. Reason: Credit score 580 (min 650). Clear default and reapply in 6 months. support@sbi.in u2014 SBI Bank', deliveryStatus: 'Delivered' },
      flagged: { name: 'Priya Mehta', phone: '+91 76543 21098', avatar: 'u{1F469}', message: 'Dear Priya Mehta, your SBI loan is under additional review. Team will contact you within 48 hours. Ref: #LN-2043 u2014 SBI Bank', deliveryStatus: 'Delivered' },
      hr_selected: { name: 'Priya Sharma', phone: '+91 99887 76655', avatar: 'u{1F469}u200Du{1F4BC}', message: 'Congratulations Priya Sharma! SELECTED for Data Analyst at TCS. HR will contact in 2 working days. Ref: #TCS-2041 u2014 TCS HR', deliveryStatus: 'Delivered and Read' },
      hr_rejected: { name: 'Arjun Das', phone: '+91 88776 65544', avatar: 'u{1F468}', message: 'Dear Arjun Das, TCS application not shortlisted. Gaps: SQL skills, experience. Improvement tips emailed. Keep growing! u2014 TCS HR', deliveryStatus: 'Delivered' },
      health_critical: { name: 'Ramesh Kumar Family', phone: '+91 77665 54433', avatar: 'u{1F3E5}', message: 'URGENT - Apollo Hospital. Patient Ramesh Kumar is CRITICAL. SpO2 86%, BP 160/100. Dr. Rajesh Arora (Cardiologist), Room 304. Please come immediately. Tel: 044-2222-3333', deliveryStatus: 'Delivered and Read' }
    };
    function showWhatsApp(type) {
      var data = WA_MESSAGES[type] || WA_MESSAGES['approved'];
      var now = new Date();
      var t = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
      var d = now.toLocaleDateString('en-IN', {weekday:'long',day:'numeric',month:'short',year:'numeric'});
      document.getElementById('wa-name').textContent = data.name;
      document.getElementById('wa-phone-num').textContent = data.phone;
      document.getElementById('wa-av').textContent = data.avatar;
      document.getElementById('wa-date').textContent = d;
      document.getElementById('wa-msg-time').textContent = t;
      document.getElementById('wa-status-text').textContent = data.deliveryStatus;
      document.getElementById('wa-msg-text').textContent = data.message;
      document.getElementById('wa-typing').style.display = 'none';
      document.getElementById('wa-bubble').style.display = 'none';
      document.getElementById('wa-delivered').style.display = 'none';
      document.getElementById('wa-modal').classList.add('open');
      setTimeout(function(){ document.getElementById('wa-typing').style.display = 'block'; }, 300);
      setTimeout(function(){ document.getElementById('wa-typing').style.display = 'none'; document.getElementById('wa-bubble').style.display = 'block'; document.getElementById('wa-body').scrollTop = 9999; }, 1800);
      setTimeout(function(){ document.getElementById('wa-delivered').style.display = 'block'; document.getElementById('wa-body').scrollTop = 9999; }, 2400);
    }
    function closeWA() { document.getElementById('wa-modal').classList.remove('open'); }
    document.getElementById('wa-modal').addEventListener('click', function(e){ if(e.target===this) closeWA(); });
