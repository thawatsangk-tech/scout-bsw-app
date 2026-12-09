/**
 * ระบบกิจกรรมลูกเสือ-เนตรนารี โรงเรียนบางสวรรค์วิทยาคม (Public Frontend)
 * Zero secrets / Zero PII — ติดต่อฐานข้อมูลกลางผ่าน Google Apps Script API (/exec)
 */

// ลิงก์ Web App (/exec) ของโปรเจกต์ scout-bsw-gas (รูปแบบมาตรฐานไม่มี /a/macros/... เพื่อรองรับผู้ใช้ทุกคน)
const DEFAULT_GAS_API_URL =
  'https://script.google.com/macros/s/AKfycbxAQw9fWLu2QgpQDnTcu7c62GmQUGlca03RQyGi0c9ZDxbmdDx0ZBOhnvedISBAQYjKaQ/exec';
const API_STORAGE_KEY = 'scout_bsw_gas_api_url';

const SYLLABUS_M1 = [
  {
    week: 1,
    category: 'foundation',
    title: 'ปฐมนิเทศและจัดตั้งหมู่ลูกเสือ',
    activities: [
      'ชี้แจงเป้าหมาย เกณฑ์การประเมิน เครื่องแบบ และระเบียบวินัย',
      'จัดตั้งหมู่ลูกเสือ เลือกนายหมู่/รองนายหมู่ ตั้งชื่อหมู่ และแบ่งหน้าที่ตามระบบหมู่',
    ],
    evaluation: 'การมีส่วนร่วมและการจัดโครงสร้างหมู่',
  },
  {
    week: 2,
    category: 'foundation',
    title: 'ประวัติลูกเสือโลกและลูกเสือไทย',
    activities: [
      'ประวัติ ลอร์ด เบเดน โพเอลล์ (B.P.) และค่ายเกาะบราวน์ซี',
      'รัชกาลที่ 6 กับการกำเนิดกองเสือป่า และการสถาปนาลูกเสือไทย (1 ก.ค. 2454)',
    ],
    evaluation: 'ใบงานที่ 1 ประวัติความเป็นมา',
  },
  {
    week: 3,
    category: 'foundation',
    title: 'คำปฏิญาณและกฎของลูกเสือ',
    activities: [
      'วิเคราะห์ความหมายคำปฏิญาณ 3 ข้อ และกฎ 10 ข้อ',
      'การนำกฎและคำปฏิญาณไปประยุกต์ใช้ในการดำเนินชีวิตจริง',
    ],
    evaluation: 'สอบท่องและอธิบายความหมายคำปฏิญาณ/กฎ',
  },
  {
    week: 4,
    category: 'foundation',
    title: 'คติพจน์ เครื่องหมาย และการทำความเคารพ',
    activities: [
      'คติพจน์ "มองไกล" (Look Wide) และความหมายเครื่องหมายลูกเสือ',
      'รหัสลูกเสือ และการแสดงความเคารพ (วันทยหัตถ์) ทั้งในแถวและนอกแถว',
    ],
    evaluation: 'สังเกตการปฏิบัติท่าเคารพ',
  },
  {
    week: 5,
    category: 'drill',
    title: 'ระเบียบแถวมือเปล่า 1: ท่าบุคคลมือเปล่า',
    activities: [
      'ท่าพื้นฐาน: ท่าตรง, ท่าพัก (พักตามระเบียบ, พักตามสบาย, พักแถว)',
      'ท่าหันอยู่กับที่: ขวาหัน, ซ้ายหัน, กลับหลังหัน และท่าถอด-สวมหมวก',
    ],
    evaluation: 'ประเมินความถูกต้องของท่าบุคคลมือเปล่า',
  },
  {
    week: 6,
    category: 'drill',
    title: 'ระเบียบแถวมือเปล่า 2: สัญญาณมือและรูปแถว',
    activities: [
      'สัญญาณนกหวีด: สัญญาณยาว (หยุด), สัญญาณสั้น (เตรียมตัว), สัญญาณรัว (รวมแถว)',
      'สัญญาณมือจัดรูปแถว: แถวหน้ากระดาน, แถวตอน, แถวครึ่งวงกลม และการจัดระยะเคียง-ระยะต่อ',
    ],
    evaluation: 'ประเมินการเข้าแถวตามสัญญาณมือและนกหวีด',
  },
  {
    week: 7,
    category: 'drill',
    title: 'ระเบียบแถวท่าอาวุธ (ไม้ง่าม)',
    activities: [
      'การถือและควบคุมไม้ง่าม: ท่าเรียบอาวุธ (กิ่งง่ามหันออกด้านหน้า)',
      'การเปลี่ยนท่าและเคลื่อนที่: ท่าแบกอาวุธ และท่าวันทยาวุธ (อยู่กับที่และขณะเคลื่อนที่)',
    ],
    evaluation: 'ประเมินทักษะการปฏิบัติท่าอาวุธไม้ง่าม',
  },
  {
    week: 8,
    category: 'foundation',
    title: 'พิธีการเปิด-ปิดกอง และท่าถวายราชสดุดี',
    activities: [
      'ลำดับพิธีเปิด-ปิดประชุมกอง (ชักธงชาติ สวดมนต์ สงบนิ่ง ตรวจความพร้อม)',
      'การร้องเพลงและฝึกปฏิบัติ "ท่าถวายราชสดุดี" ประกอบไม้ง่าม / มือเปล่า',
    ],
    evaluation: 'ประเมินการปฏิบัติในพิธีเปิด-ปิดกองและท่าถวายราชสดุดี',
  },
  {
    week: 9,
    category: 'foundation',
    title: 'ทบทวน ซักซ้อมพิธีการ และเตรียมตัวเข้าประจำกอง',
    activities: [
      'ทบทวนความรู้พื้นฐาน คำปฏิญาณ กฎ และระเบียบแถวไม้ง่าม',
      'ซักซ้อมขั้นตอน ผังการเดิน การเข้าจุด และบทพูดในพิธีเข้าประจำกอง',
    ],
    evaluation: 'แบบประเมินความพร้อมก่อนเข้าประจำกอง',
  },
  {
    week: 10,
    category: 'eval',
    isExam: true,
    title: 'วัดผลประเมินผลกลางภาคเรียน (Midterm Evaluation)',
    activities: [
      'สอบประเมินภาคทฤษฎี: ประวัติลูกเสือ คำปฏิญาณ กฎ และความหมายเครื่องหมาย',
      'สอบประเมินภาคปฏิบัติ: ท่าบุคคลมือเปล่า ท่าถอด-สวมหมวก ท่าอาวุธไม้ง่าม และการเข้าแถวตามสัญญาณมือ',
    ],
    evaluation: 'แบบทดสอบกลางภาค / แบบประเมินทักษะปฏิบัติ',
  },
  {
    week: 11,
    category: 'foundation',
    title: 'พิธีเข้าประจำกองลูกเสือสามัญรุ่นใหญ่ (Investiture Ceremony)',
    activities: [
      'ประกอบพิธีเข้าประจำกองอย่างเป็นทางการต่อหน้าธงประจำกอง',
      'กล่าวคำปฏิญาณ และรับมอบผ้าผูกคอ / อินทรธนูสีเลือดหมู / แถบสีประจำหมู่',
    ],
    evaluation: 'การผ่านพิธีเข้าประจำกองเป็นลูกเสือตรีเต็มตัว',
  },
  {
    week: 12,
    category: 'drill',
    title: 'การตรวจเครื่องแต่งกาย และระเบียบเข้า-ออกจากฐาน',
    activities: [
      'ตรวจเช็กความถูกต้องของเครื่องแบบ เครื่องหมาย และไม้ง่าม',
      'ลำดับขั้นตอนการรายงานตัวเข้าฐานและออกจากฐานโดยนายหมู่',
    ],
    evaluation: 'ประเมินความถูกต้องของการแต่งกายและระเบียบเข้า-ออกฐาน',
  },
  {
    week: 13,
    category: 'knots',
    title: 'เงื่อนเชือกพื้นฐาน 1',
    activities: [
      'ประโยชน์ การดูแลรักษา และการเก็บขดเชือก',
      'ปฏิบัติ 4 เงื่อน: เงื่อนพิรอด, เงื่อนขัดสมาธิ, เงื่อนผูกร่น, เงื่อนผูกรั้ง',
    ],
    evaluation: 'สอบปฏิบัติการผูกเงื่อนชุดที่ 1',
  },
  {
    week: 14,
    category: 'knots',
    title: 'เงื่อนเชือกพื้นฐาน 2 และการประยุกต์ใช้',
    activities: [
      'ปฏิบัติ 3 เงื่อน: เงื่อนตะกรุดเบ็ด, เงื่อนผูกซุง, เงื่อนบ่วงสายธนู',
      'การนำเงื่อนเชือกไปประยุกต์ใช้งานกู้ภัยและการใช้งานจริง',
    ],
    evaluation: 'สอบปฏิบัติการผูกเงื่อนชุดที่ 2',
  },
  {
    week: 15,
    category: 'knots',
    title: 'ฝึกปฏิบัติการผูกเงื่อนและการจำลองสถานการณ์เชือก',
    activities: [
      'ทบทวนและฝึกความชำนาญเงื่อนทั้ง 7 ชนิดแบบจับเวลาและการแข่งขันทักษะประจำหมู่',
      'การแก้ไขปัญหาเฉพาะหน้าด้วยการต่อเชือกและการผูกยึดตรึง',
    ],
    evaluation: 'แบบบันทึกความแม่นยำและความรวดเร็วประจำหมู่',
  },
  {
    week: 16,
    category: 'firstaid',
    title: 'การปฐมพยาบาล 1: บาดแผลและการเจ็บป่วยฉับพลัน',
    activities: [
      'การล้างและทำแผลสด แผลถลอก แผลไฟไหม้ น้ำร้อนลวก เลือดกำเดาไหล',
      'การดูแลผู้ป่วยเป็นลม หมดสติ และโรคลมแดด (Heatstroke)',
    ],
    evaluation: 'ประเมินทักษะการปฐมพยาบาลบาดแผล',
  },
  {
    week: 17,
    category: 'firstaid',
    title: 'การปฐมพยาบาล 2: การใช้ผ้าสามเหลี่ยม',
    activities: [
      'การพับผ้าสามเหลี่ยมแบบแถบกว้าง แถบแคบ',
      'การใช้ผ้าสามเหลี่ยมทำสลิงคล้องแขน (Arm Sling) และการพันบาดแผลที่ศีรษะ มือ หรือข้อเท้า',
    ],
    evaluation: 'สอบปฏิบัติการพับและผูกผ้าสามเหลี่ยม',
  },
  {
    week: 18,
    category: 'firstaid',
    title: 'การปฐมพยาบาล 3: การเคลื่อนย้ายผู้บาดเจ็บ',
    activities: [
      'หลักการเคลื่อนย้ายผู้บาดเจ็บด้วยมือเปล่าอย่างปลอดภัย (ท่าอุ้มเดี่ยว, ท่าพยุง, ท่าหามคู่ 2–3 คน)',
      'จำลองสถานการณ์ผู้บาดเจ็บเพื่อฝึกการตัดสินใจและเลือกวิธีเคลื่อนย้าย',
    ],
    evaluation: 'ประเมินทักษะการเคลื่อนย้ายผู้บาดเจ็บ',
  },
  {
    week: 19,
    category: 'eval',
    title: 'ทบทวน ซักซ้อมทักษะปฏิบัติ และตรวจสมุดบันทึกกิจกรรม',
    activities: [
      'ทบทวนสรุปองค์ความรู้ภาคปฏิบัติ (เงื่อนเชือก, การปฐมพยาบาล, ระเบียบเข้าฐาน)',
      'ตรวจความสมบูรณ์ของสมุดบันทึกกิจกรรมลูกเสือ/ใบงานตลอดภาคเรียน',
    ],
    evaluation: 'การตรวจสมุดบันทึกกิจกรรม',
  },
  {
    week: 20,
    category: 'eval',
    isExam: true,
    title: 'วัดผลประเมินผลปลายภาคเรียน และพิธีมอบเครื่องหมายลูกเสือตรี',
    activities: [
      'สอบประเมินผลปลายภาคเรียน (Final Evaluation) ภาคทฤษฎีและปฏิบัติทักษะเชือก/ปฐมพยาบาล',
      'สรุปผลการประเมินกิจกรรมพัฒนาผู้เรียน (ผ่าน/ไม่ผ่าน) และพิธีปิดกองมอบเครื่องหมายลูกเสือตรี',
    ],
    evaluation: 'แบบทดสอบปลายภาค / สมุดประเมินผลรวม',
  },
];

const state = {
  activeView: 'overview',
  syllabusFilter: 'all',
  syllabusQuery: '',
  apiUrl: '',
  lastStatus: null,
};

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeGasExecUrl(url) {
  const cleaned = String(url || '').trim().split('?')[0].split('#')[0];
  const m = cleaned.match(
    /^https:\/\/script\.google\.com\/(?:a\/macros\/[^/]+\/|macros\/)s\/([A-Za-z0-9_-]+)\/exec$/i
  );
  if (!m) return '';
  return 'https://script.google.com/macros/s/' + m[1] + '/exec';
}

function isValidGasExecUrl(url) {
  return Boolean(normalizeGasExecUrl(url));
}

function resolveInitialApiUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeGasExecUrl(params.get('api') || '');
    if (fromQuery) {
      localStorage.setItem(API_STORAGE_KEY, fromQuery);
      return fromQuery;
    }
  } catch (e) {
    // ignore URLSearchParams errors
  }

  const defUrl = normalizeGasExecUrl(DEFAULT_GAS_API_URL);
  if (defUrl) {
    return defUrl;
  }

  try {
    const saved = normalizeGasExecUrl(localStorage.getItem(API_STORAGE_KEY) || '');
    if (saved) return saved;
  } catch (e) {
    // ignore storage errors
  }
  return '';
}

/**
 * Universal Transport:
 * - บน GitHub Pages / ทุกเบราว์เซอร์ (Safari, Chrome หลายบัญชี, LINE, มือถือ) -> fetch + credentials:'omit' + text/plain
 * - บน Google Apps Script (/exec) โดยตรง -> google.script.run.handleWebAction
 */
function callServer(action, payload) {
  return new Promise(function (resolve, reject) {
    const hasGas =
      typeof google !== 'undefined' &&
      google &&
      google.script &&
      google.script.run;

    if (hasGas) {
      google.script.run
        .withSuccessHandler(resolve)
        .withFailureHandler(function (err) {
          reject(new Error((err && err.message) || String(err)));
        })
        .handleWebAction(action, payload || {});
      return;
    }

    if (!isValidGasExecUrl(state.apiUrl)) {
      reject(new Error('ยังไม่ได้ตั้งค่าลิงก์ Web App (/exec) ของระบบคลาวด์'));
      return;
    }

    fetch(state.apiUrl, {
      method: 'POST',
      credentials: 'omit',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: action, payload: payload || {} }),
    })
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error(
            'เซิร์ฟเวอร์ตอบกลับ HTTP ' +
              resp.status +
              ' (กรุณาตั้งค่า Who has access ใน Apps Script เป็น ทุกคน / Anyone)'
          );
        }
        return resp.text();
      })
      .then(function (txt) {
        try {
          resolve(JSON.parse(txt));
        } catch (err) {
          throw new Error(
            'Apps Script ขอให้ล็อกอิน — กรุณาตั้งค่า Who has access เป็น ทุกคน (Anyone) ด้วยบัญชี @gmail.com'
          );
        }
      })
      .catch(function (err) {
        reject(new Error((err && err.message) || 'ไม่สามารถเชื่อมต่อเครือข่ายได้'));
      });
  });
}

function setHeaderBadge(mode, text) {
  const el = document.getElementById('headerStatusBadge');
  const txt = document.getElementById('headerStatusText');
  if (!el || !txt) return;
  el.classList.remove('is-online', 'is-offline', 'is-error');
  if (mode) el.classList.add(mode);
  txt.textContent = text;
}

function renderCloudStatus(res, errorMsg) {
  const container = document.getElementById('cloudStatusList');
  if (!container) return;

  if (errorMsg) {
    setHeaderBadge(
      state.apiUrl ? 'is-error' : 'is-offline',
      state.apiUrl ? 'รอเปิดสิทธิ์ Anyone' : 'รอตั้งค่าลิงก์ /exec'
    );
    container.innerHTML =
      '<div class="info-row"><span class="info-key">สถานะคลาวด์</span><span class="info-val ' +
      (state.apiUrl ? 'danger' : 'warn') +
      '">' +
      escapeHtml(errorMsg) +
      '</span></div>' +
      '<div class="info-row"><span class="info-key">โหมดหน้าเว็บ</span><span class="info-val">GitHub Pages สาธารณะ (Zero Secrets)</span></div>' +
      '<div class="info-row"><span class="info-key">การคุ้มครองข้อมูล</span><span class="info-val ok">PDPA 100% — ไม่มีข้อมูลส่วนบุคคลในหน้าสาธารณะ</span></div>';
    return;
  }

  setHeaderBadge('is-online', 'คลาวด์ออนไลน์');
  const db = res.database || {};
  const ps = res.programSummary || {};
  const tabs = Array.isArray(db.tabs) ? db.tabs.join(', ') : '-';
  const countLine = ps.m1Students
    ? ps.m1Students + ' คน (ลูกเสือ ' + ps.m1Scouts + ' / เนตรนารี ' + ps.m1Guides + ')'
    : '-';
  container.innerHTML =
    '<div class="info-row"><span class="info-key">สถานะคลาวด์</span><span class="info-val ok">เชื่อมต่อ Apps Script สำเร็จ ✓</span></div>' +
    '<div class="info-row"><span class="info-key">เวอร์ชัน Backend</span><span class="info-val">' +
    escapeHtml(res.version || '-') +
    '</span></div>' +
    '<div class="info-row"><span class="info-key">ฐานข้อมูลกลาง</span><span class="info-val">' +
    escapeHtml(db.name || res.spreadsheetName || 'ข้อมูลลูกเสือ') +
    ' (' +
    escapeHtml(String(db.sheetCount || res.sheetCount || 0)) +
    ' แท็บ)</span></div>' +
    '<div class="info-row"><span class="info-key">ยอดนักเรียน ม.1 (สด)</span><span class="info-val ok">' +
    escapeHtml(countLine) +
    '</span></div>' +
    '<div class="info-row"><span class="info-key">รายชื่อแท็บ</span><span class="info-val">' +
    escapeHtml(tabs) +
    '</span></div>' +
    '<div class="info-row"><span class="info-key">เวลาเซิร์ฟเวอร์ (ICT)</span><span class="info-val">' +
    escapeHtml(res.serverTime || '-') +
    '</span></div>';
}

function checkCloudConnection() {
  if (!state.apiUrl && !(typeof google !== 'undefined' && google && google.script && google.script.run)) {
    renderCloudStatus(null, 'ยังไม่ได้ผูกลิงก์ /exec (ใส่ลิงก์ด้านล่างเพื่อทดสอบทันที)');
    return;
  }

  setHeaderBadge('', 'กำลังตรวจสอบ...');
  callServer('publicOverview', {})
    .then(function (res) {
      if (res && res.ok) {
        state.lastStatus = res;
        renderCloudStatus(res, null);
      } else {
        renderCloudStatus(null, (res && res.error) || 'เซิร์ฟเวอร์ตอบกลับไม่สมบูรณ์');
      }
    })
    .catch(function (err) {
      renderCloudStatus(null, err.message);
    });
}

function switchView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll('.nav-tab').forEach(function (btn) {
    const active = btn.getAttribute('data-view') === viewName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.view-panel').forEach(function (panel) {
    panel.classList.toggle('active', panel.id === 'view-' + viewName);
  });
}

function renderSyllabus() {
  const listEl = document.getElementById('syllabusList');
  const countEl = document.getElementById('syllabusCount');
  if (!listEl) return;

  const q = state.syllabusQuery.trim().toLowerCase();
  const filtered = SYLLABUS_M1.filter(function (item) {
    if (state.syllabusFilter !== 'all' && item.category !== state.syllabusFilter) {
      return false;
    }
    if (!q) return true;
    const hay = (
      'สัปดาห์ ' +
      item.week +
      ' ' +
      item.title +
      ' ' +
      item.activities.join(' ') +
      ' ' +
      item.evaluation
    ).toLowerCase();
    return hay.indexOf(q) !== -1;
  });

  if (countEl) {
    countEl.textContent = 'แสดง ' + filtered.length + ' จาก 20 สัปดาห์';
  }

  if (!filtered.length) {
    listEl.innerHTML =
      '<div class="card"><p style="color:var(--ink-muted)">ไม่พบหัวข้อที่ตรงกับคำค้นหา กรุณาลองคำอื่น</p></div>';
    return;
  }

  listEl.innerHTML = filtered
    .map(function (item) {
      const acts = item.activities
        .map(function (a) {
          return '<li>' + escapeHtml(a) + '</li>';
        })
        .join('');
      return (
        '<article class="week-item' +
        (item.isExam ? ' is-exam' : '') +
        '">' +
        '<div class="week-num"><small>สัปดาห์</small><strong>' +
        item.week +
        '</strong></div>' +
        '<div>' +
        '<h3 class="week-title">' +
        escapeHtml(item.title) +
        '</h3>' +
        '<ul class="week-activities">' +
        acts +
        '</ul>' +
        '</div>' +
        '<div class="week-eval"><strong>การวัดและประเมินผล</strong>' +
        escapeHtml(item.evaluation) +
        '</div>' +
        '</article>'
      );
    })
    .join('');
}

function updateAttendanceCalculator() {
  const slider = document.getElementById('absentRange');
  const absentVal = document.getElementById('absentCountVal');
  const presentVal = document.getElementById('presentCountVal');
  const box = document.getElementById('calcResultBox');
  if (!slider || !box) return;

  const absent = Number(slider.value || 0);
  const total = 20;
  const present = total - absent;
  const pct = Math.round((present / total) * 100);
  const remainingQuota = Math.max(0, 4 - absent);

  if (absentVal) absentVal.textContent = absent + ' ครั้ง';
  if (presentVal) presentVal.textContent = present + ' / 20 ครั้ง';

  box.classList.remove('is-warn', 'is-fail');
  let label = '';
  let detail = '';

  if (pct >= 80 && remainingQuota > 0) {
    label = 'ผ่านเกณฑ์เวลาเรียน (ผ)';
    detail = 'เข้าเรียน ' + present + ' ครั้ง — ขาดได้อีกไม่เกิน ' + remainingQuota + ' ครั้ง';
  } else if (pct === 80) {
    box.classList.add('is-warn');
    label = 'ผ่านเกณฑ์ขั้นต่ำพอดี (80%)';
    detail = 'ครบโควตาขาดเรียนสูงสุด 4 ครั้งแล้ว หากขาดเพิ่มอีก 1 ครั้งจะไม่ผ่านเกณฑ์ (มผ.)';
  } else {
    box.classList.add('is-fail');
    label = 'ไม่ผ่านเกณฑ์เวลาเรียน (มผ.)';
    detail = 'เวลาเรียนต่ำกว่า 80% (ต้องเข้าเรียนอย่างน้อย 16 ครั้ง) กรุณาติดต่อผู้กำกับกองเพื่อซ่อมเสริม';
  }

  box.innerHTML =
    '<div class="calc-big">' +
    pct +
    '%</div><div style="font-weight:700;margin-top:4px;">' +
    label +
    '</div><div style="font-size:0.9rem;margin-top:4px;">' +
    detail +
    '</div>';
}

function initApp() {
  state.apiUrl = resolveInitialApiUrl();
  const apiInput = document.getElementById('gasApiUrlInput');
  if (apiInput && state.apiUrl) {
    apiInput.value = state.apiUrl;
  }

  // Primary navigation tabs
  document.querySelectorAll('.nav-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchView(btn.getAttribute('data-view'));
    });
  });

  // Hero jump buttons
  document.querySelectorAll('[data-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchView(btn.getAttribute('data-jump'));
    });
  });

  // Syllabus filters & search
  document.querySelectorAll('[data-cat]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.syllabusFilter = chip.getAttribute('data-cat');
      document.querySelectorAll('[data-cat]').forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
      renderSyllabus();
    });
  });

  const searchInput = document.getElementById('syllabusSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.syllabusQuery = searchInput.value;
      renderSyllabus();
    });
  }

  // Attendance calculator
  const absentRange = document.getElementById('absentRange');
  if (absentRange) {
    absentRange.addEventListener('input', updateAttendanceCalculator);
  }

  // API connection form
  const apiForm = document.getElementById('apiConnectForm');
  if (apiForm) {
    apiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = normalizeGasExecUrl(apiInput ? apiInput.value : '');
      if (!val) {
        renderCloudStatus(
          null,
          'รูปแบบ URL ไม่ถูกต้อง ต้องเป็นลิงก์ Apps Script ที่ลงท้ายด้วย /exec'
        );
        return;
      }
      state.apiUrl = val;
      if (apiInput) apiInput.value = val;
      try {
        localStorage.setItem(API_STORAGE_KEY, val);
      } catch (err) {
        // ignore storage errors
      }
      checkCloudConnection();
    });
  }

  const refreshBtn = document.getElementById('refreshCloudBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', checkCloudConnection);
  }

  renderSyllabus();
  updateAttendanceCalculator();
  checkCloudConnection();
}

document.addEventListener('DOMContentLoaded', initApp);
