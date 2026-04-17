/* ═══════════════════════════════════════════════════════
   University Database Management System — script.js
   Vanilla JS  •  No frameworks  •  In-memory data store
   ═══════════════════════════════════════════════════════ */

// ── Data Store ──────────────────────────────────────────
const db = {
  university: [],
  college: [],
  major: [],
  course: [],
  studyPlan: [],
  fee: [],
  student: [],
  application: [],
  payment: []
};

// Auto-increment counters
const counters = {
  university: 0,
  college: 0,
  major: 0,
  course: 0,
  studyPlan: 0,
  fee: 0,
  student: 0,
  application: 0,
  payment: 0
};

// ── Seed Sample Data ────────────────────────────────────
function seedData() {
  // Universities
  addToStore('university', { Name: 'Cairo University', Type: 'Public', Location: 'Giza, Egypt', Email: 'info@cu.edu.eg', Phone: '+20-2-35676105', Website: 'https://cu.edu.eg' });
  addToStore('university', { Name: 'American University in Cairo', Type: 'Private', Location: 'New Cairo, Egypt', Email: 'info@aucegypt.edu', Phone: '+20-2-26151000', Website: 'https://aucegypt.edu' });
  addToStore('university', { Name: 'Ain Shams University', Type: 'Public', Location: 'Cairo, Egypt', Email: 'info@asu.edu.eg', Phone: '+20-2-26831231', Website: 'https://asu.edu.eg' });

  // Colleges
  addToStore('college', { Name: 'Faculty of Engineering', Uni_ID: 1, Description: 'Engineering and technology programs' });
  addToStore('college', { Name: 'Faculty of Computer Science', Uni_ID: 1, Description: 'Computer science and information technology programs' });
  addToStore('college', { Name: 'School of Business', Uni_ID: 2, Description: 'Business administration and management studies' });
  addToStore('college', { Name: 'Faculty of Medicine', Uni_ID: 3, Description: 'Medical sciences and healthcare programs' });

  // Majors
  addToStore('major', { Name: 'Computer Science', College_ID: 2, Degree_Type: 'Bachelor', Duration_Years: 4, Description: 'Study of algorithms, data structures, and software development' });
  addToStore('major', { Name: 'Electrical Engineering', College_ID: 1, Degree_Type: 'Bachelor', Duration_Years: 5, Description: 'Study of electrical systems and electronics' });
  addToStore('major', { Name: 'Business Administration', College_ID: 3, Degree_Type: 'Bachelor', Duration_Years: 4, Description: 'Management, marketing, and finance' });
  addToStore('major', { Name: 'Medicine', College_ID: 4, Degree_Type: 'Bachelor', Duration_Years: 6, Description: 'General medicine and surgery' });

  // Courses
  addToStore('course', { Course_Name: 'Data Structures', Major_ID: 1, Credit_Hours: 3, Level: '2', Prerequisite: 'Programming 101' });
  addToStore('course', { Course_Name: 'Database Systems', Major_ID: 1, Credit_Hours: 3, Level: '3', Prerequisite: 'Data Structures' });
  addToStore('course', { Course_Name: 'Operating Systems', Major_ID: 1, Credit_Hours: 3, Level: '3', Prerequisite: 'Data Structures' });
  addToStore('course', { Course_Name: 'Circuit Analysis', Major_ID: 2, Credit_Hours: 4, Level: '2', Prerequisite: 'Physics II' });
  addToStore('course', { Course_Name: 'Marketing Principles', Major_ID: 3, Credit_Hours: 3, Level: '1', Prerequisite: '' });
  addToStore('course', { Course_Name: 'Human Anatomy', Major_ID: 4, Credit_Hours: 5, Level: '1', Prerequisite: '' });

  // Study Plans
  addToStore('studyPlan', { Plan_Name: 'CS Plan 2025', Major_ID: 1, Academic_Year: '2025/2026', Total_Credit_Hours: 136 });
  addToStore('studyPlan', { Plan_Name: 'EE Plan 2025', Major_ID: 2, Academic_Year: '2025/2026', Total_Credit_Hours: 168 });

  // Fees
  addToStore('fee', { Major_ID: 1, Registration_Fee: 500, Tuition_Fee: 8000, Other_Fees: 300, Academic_Year: '2025/2026' });
  addToStore('fee', { Major_ID: 2, Registration_Fee: 500, Tuition_Fee: 9500, Other_Fees: 400, Academic_Year: '2025/2026' });
  addToStore('fee', { Major_ID: 3, Registration_Fee: 2000, Tuition_Fee: 45000, Other_Fees: 1500, Academic_Year: '2025/2026' });

  // Students
  addToStore('student', { First_Name: 'Ahmed', Last_Name: 'Hassan', Gender: 'Male', Email: 'ahmed.hassan@mail.com', Phone: '+201001234567', Address: 'Cairo, Egypt', Password: '••••••••' });
  addToStore('student', { First_Name: 'Sara', Last_Name: 'Mohamed', Gender: 'Female', Email: 'sara.m@mail.com', Phone: '+201109876543', Address: 'Giza, Egypt', Password: '••••••••' });
  addToStore('student', { First_Name: 'Omar', Last_Name: 'Ali', Gender: 'Male', Email: 'omar.ali@mail.com', Phone: '+201223456789', Address: 'Alexandria, Egypt', Password: '••••••••' });
  addToStore('student', { First_Name: 'Nour', Last_Name: 'Ibrahim', Gender: 'Female', Email: 'nour.i@mail.com', Phone: '+201551234567', Address: 'Mansoura, Egypt', Password: '••••••••' });

  // Applications
  addToStore('application', { Student_ID: 1, Major_ID: 1, Application_Date: '2025-08-15', Status: 'Accepted', GPA: 3.85, High_School_Score: 96.5 });
  addToStore('application', { Student_ID: 2, Major_ID: 3, Application_Date: '2025-08-20', Status: 'Pending', GPA: 3.60, High_School_Score: 92.0 });
  addToStore('application', { Student_ID: 3, Major_ID: 2, Application_Date: '2025-09-01', Status: 'Under Review', GPA: 3.45, High_School_Score: 89.5 });
  addToStore('application', { Student_ID: 4, Major_ID: 4, Application_Date: '2025-08-10', Status: 'Accepted', GPA: 3.95, High_School_Score: 98.2 });

  // Payments
  addToStore('payment', { Student_ID: 1, Amount: 8800, Payment_Date: '2025-09-01', Payment_Method: 'Bank Transfer', Payment_Status: 'Completed', Invoice_ID: 'INV-2025-001' });
  addToStore('payment', { Student_ID: 4, Amount: 5000, Payment_Date: '2025-09-05', Payment_Method: 'Credit Card', Payment_Status: 'Completed', Invoice_ID: 'INV-2025-002' });
  addToStore('payment', { Student_ID: 2, Amount: 48500, Payment_Date: '2025-09-10', Payment_Method: 'Online', Payment_Status: 'Pending', Invoice_ID: 'INV-2025-003' });
}

// ── Data Store Helpers ──────────────────────────────────
function addToStore(entity, data) {
  counters[entity]++;
  const primaryKey = getPrimaryKeyName(entity);
  data[primaryKey] = counters[entity];
  db[entity].push(data);
  return data;
}

function getPrimaryKeyName(entity) {
  const keys = {
    university: 'University_ID',
    college: 'College_ID',
    major: 'Major_ID',
    course: 'Course_ID',
    studyPlan: 'Plan_ID',
    fee: 'Fee_ID',
    student: 'Student_ID',
    application: 'Application_ID',
    payment: 'Payment_ID'
  };
  return keys[entity];
}

function deleteFromStore(entity, id) {
  const pk = getPrimaryKeyName(entity);
  db[entity] = db[entity].filter(r => r[pk] !== id);
}

function lookupName(entity, id, field) {
  const record = db[entity].find(r => r[getPrimaryKeyName(entity)] === id);
  return record ? record[field] : '—';
}

// ── Navigation ──────────────────────────────────────────
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('page-title');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const sidebarToggle = document.getElementById('sidebar-toggle');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.section;

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    sections.forEach(s => s.classList.remove('active'));
    document.getElementById(target).classList.add('active');

    pageTitle.textContent = link.textContent.trim();

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('open');
    }

    // Re-render that section
    renderAll();
  });
});

sidebarToggle.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle('open');
  } else {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
  }
});

// ── Form Toggle ─────────────────────────────────────────
function toggleForm(formId) {
  const form = document.getElementById(formId);
  form.classList.toggle('hidden');
  if (!form.classList.contains('hidden')) {
    populateDropdowns();
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ── Populate Foreign Key Dropdowns ──────────────────────
function populateDropdowns() {
  // College → University
  fillSelect('col-uni', db.university, 'University_ID', 'Name');
  // Major → College
  fillSelect('maj-college', db.college, 'College_ID', 'Name');
  // Course → Major
  fillSelect('crs-major', db.major, 'Major_ID', 'Name');
  // StudyPlan → Major
  fillSelect('sp-major', db.major, 'Major_ID', 'Name');
  // Fee → Major
  fillSelect('fee-major', db.major, 'Major_ID', 'Name');
  // Application → Student
  fillSelect('app-student', db.student, 'Student_ID', r => `${r.First_Name} ${r.Last_Name}`);
  // Application → Major
  fillSelect('app-major', db.major, 'Major_ID', 'Name');
  // Payment → Student
  fillSelect('pay-student', db.student, 'Student_ID', r => `${r.First_Name} ${r.Last_Name}`);
}

function fillSelect(selectId, items, valueProp, labelProp) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const currentVal = sel.value;
  sel.innerHTML = '<option value="">— Select —</option>';
  items.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item[valueProp];
    opt.textContent = typeof labelProp === 'function' ? labelProp(item) : item[labelProp];
    sel.appendChild(opt);
  });
  if (currentVal) sel.value = currentVal;
}

// ── Add Record Handler ──────────────────────────────────
function addRecord(event, entity) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const data = {};

  for (const [key, value] of formData.entries()) {
    // Convert numeric fields
    if (['Duration_Years', 'Credit_Hours', 'Total_Credit_Hours', 'Level',
         'Registration_Fee', 'Tuition_Fee', 'Other_Fees', 'Amount',
         'GPA', 'High_School_Score', 'Uni_ID', 'College_ID', 'Major_ID',
         'Student_ID'].includes(key)) {
      data[key] = value ? Number(value) : null;
    } else {
      data[key] = value;
    }
  }

  addToStore(entity, data);
  form.reset();
  form.closest('.form-card').classList.add('hidden');
  renderAll();
  showToast(`✓ New ${entity} record added successfully`, 'success');
}

// ── Delete Record Handler ───────────────────────────────
function deleteRecord(entity, id) {
  deleteFromStore(entity, id);
  renderAll();
  showToast(`Record deleted`, 'success');
}

// ── Rendering ───────────────────────────────────────────
function renderAll() {
  renderTable('university');
  renderTable('college');
  renderTable('major');
  renderTable('course');
  renderStudyPlanTable();
  renderTable('fee');
  renderTable('student');
  renderTable('application');
  renderTable('payment');
  renderDashboard();
  renderERDVisual();
  renderRelationships();
}

function renderTable(entity) {
  const tableId = entity === 'studyPlan' ? 'studyplan-table' : `${entity}-table`;
  const tbody = document.querySelector(`#${tableId} tbody`);
  if (!tbody) return;

  const records = db[entity];
  if (records.length === 0) {
    const cols = document.querySelectorAll(`#${tableId} th`).length;
    tbody.innerHTML = `<tr class="empty-row"><td colspan="${cols}">No records yet. Click "+ Add" to create one.</td></tr>`;
    return;
  }

  tbody.innerHTML = '';
  records.forEach(record => {
    const row = document.createElement('tr');
    row.innerHTML = getRowHTML(entity, record);
    tbody.appendChild(row);
  });
}

function getRowHTML(entity, r) {
  switch (entity) {
    case 'university':
      return `
        <td>${r.University_ID}</td>
        <td><strong>${r.Name}</strong></td>
        <td>${r.Type || '—'}</td>
        <td>${r.Location || '—'}</td>
        <td>${r.Email || '—'}</td>
        <td>${r.Phone || '—'}</td>
        <td>${r.Website ? `<a href="${r.Website}" target="_blank" style="color:var(--text-accent)">${r.Website}</a>` : '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('university',${r.University_ID})">Delete</button></td>`;

    case 'college':
      return `
        <td>${r.College_ID}</td>
        <td><strong>${r.Name}</strong></td>
        <td>${r.Uni_ID}</td>
        <td>${lookupName('university', r.Uni_ID, 'Name')}</td>
        <td>${r.Description || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('college',${r.College_ID})">Delete</button></td>`;

    case 'major':
      return `
        <td>${r.Major_ID}</td>
        <td><strong>${r.Name}</strong></td>
        <td>${r.College_ID}</td>
        <td>${lookupName('college', r.College_ID, 'Name')}</td>
        <td>${r.Degree_Type || '—'}</td>
        <td>${r.Duration_Years || '—'}</td>
        <td>${r.Description || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('major',${r.Major_ID})">Delete</button></td>`;

    case 'course':
      return `
        <td>${r.Course_ID}</td>
        <td><strong>${r.Course_Name}</strong></td>
        <td>${r.Major_ID}</td>
        <td>${lookupName('major', r.Major_ID, 'Name')}</td>
        <td>${r.Credit_Hours || '—'}</td>
        <td>Level ${r.Level || '—'}</td>
        <td>${r.Prerequisite || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('course',${r.Course_ID})">Delete</button></td>`;

    case 'fee':
      return `
        <td>${r.Fee_ID}</td>
        <td>${r.Major_ID}</td>
        <td>${lookupName('major', r.Major_ID, 'Name')}</td>
        <td>${formatCurrency(r.Registration_Fee)}</td>
        <td>${formatCurrency(r.Tuition_Fee)}</td>
        <td>${formatCurrency(r.Other_Fees)}</td>
        <td>${r.Academic_Year || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('fee',${r.Fee_ID})">Delete</button></td>`;

    case 'student':
      return `
        <td>${r.Student_ID}</td>
        <td><strong>${r.First_Name}</strong></td>
        <td><strong>${r.Last_Name}</strong></td>
        <td>${r.Gender || '—'}</td>
        <td>${r.Email || '—'}</td>
        <td>${r.Phone || '—'}</td>
        <td>${r.Address || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('student',${r.Student_ID})">Delete</button></td>`;

    case 'application':
      return `
        <td>${r.Application_ID}</td>
        <td>${r.Student_ID}</td>
        <td>${lookupName('student', r.Student_ID, 'First_Name')} ${lookupName('student', r.Student_ID, 'Last_Name')}</td>
        <td>${r.Major_ID}</td>
        <td>${lookupName('major', r.Major_ID, 'Name')}</td>
        <td>${r.Application_Date || '—'}</td>
        <td>${statusBadge(r.Status)}</td>
        <td>${r.GPA || '—'}</td>
        <td>${r.High_School_Score || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('application',${r.Application_ID})">Delete</button></td>`;

    case 'payment':
      return `
        <td>${r.Payment_ID}</td>
        <td>${r.Student_ID}</td>
        <td>${lookupName('student', r.Student_ID, 'First_Name')} ${lookupName('student', r.Student_ID, 'Last_Name')}</td>
        <td>${formatCurrency(r.Amount)}</td>
        <td>${r.Payment_Date || '—'}</td>
        <td>${r.Payment_Method || '—'}</td>
        <td>${statusBadge(r.Payment_Status)}</td>
        <td>${r.Invoice_ID || '—'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('payment',${r.Payment_ID})">Delete</button></td>`;

    default:
      return '';
  }
}

function renderStudyPlanTable() {
  const tbody = document.querySelector('#studyplan-table tbody');
  if (!tbody) return;
  const records = db.studyPlan;

  if (records.length === 0) {
    const cols = document.querySelectorAll('#studyplan-table th').length;
    tbody.innerHTML = `<tr class="empty-row"><td colspan="${cols}">No records yet. Click "+ Add" to create one.</td></tr>`;
    return;
  }

  tbody.innerHTML = '';
  records.forEach(r => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${r.Plan_ID}</td>
      <td><strong>${r.Plan_Name}</strong></td>
      <td>${r.Major_ID}</td>
      <td>${lookupName('major', r.Major_ID, 'Name')}</td>
      <td>${r.Academic_Year || '—'}</td>
      <td>${r.Total_Credit_Hours || '—'}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteRecord('studyPlan',${r.Plan_ID})">Delete</button></td>`;
    tbody.appendChild(row);
  });
}

// ── Dashboard ───────────────────────────────────────────
function renderDashboard() {
  document.getElementById('stat-universities').textContent = db.university.length;
  document.getElementById('stat-colleges').textContent = db.college.length;
  document.getElementById('stat-majors').textContent = db.major.length;
  document.getElementById('stat-courses').textContent = db.course.length;
  document.getElementById('stat-students').textContent = db.student.length;
  document.getElementById('stat-applications').textContent = db.application.length;
  document.getElementById('stat-payments').textContent = db.payment.length;
  document.getElementById('stat-fees').textContent = db.fee.length;

  // Total record count
  const total = Object.values(db).reduce((sum, arr) => sum + arr.length, 0);
  document.getElementById('record-count').textContent = `${total} Records`;

  // Animate numbers
  document.querySelectorAll('.stat-number').forEach(el => {
    el.style.animation = 'none';
    el.offsetHeight; // trigger reflow
    el.style.animation = 'fadeSlideIn 0.4s ease';
  });
}

// ── ERD Visual ──────────────────────────────────────────
function renderERDVisual() {
  const container = document.getElementById('erd-visual');
  if (!container) return;

  const entities = [
    {
      name: 'University', icon: '🏛️',
      attrs: [
        { name: 'University_ID', pk: true },
        { name: 'Name' }, { name: 'Type' }, { name: 'Location' },
        { name: 'Email' }, { name: 'Phone' }, { name: 'Website' }
      ]
    },
    {
      name: 'College', icon: '🏫',
      attrs: [
        { name: 'College_ID', pk: true },
        { name: 'Name' }, { name: 'Uni_ID', fk: true }, { name: 'Description' }
      ]
    },
    {
      name: 'Major', icon: '📚',
      attrs: [
        { name: 'Major_ID', pk: true },
        { name: 'Name' }, { name: 'College_ID', fk: true },
        { name: 'Degree_Type' }, { name: 'Duration_Years' }, { name: 'Description' }
      ]
    },
    {
      name: 'Course', icon: '📖',
      attrs: [
        { name: 'Course_ID', pk: true },
        { name: 'Course_Name' }, { name: 'Major_ID', fk: true },
        { name: 'Credit_Hours' }, { name: 'Level' }, { name: 'Prerequisite' }
      ]
    },
    {
      name: 'Study Plan', icon: '📋',
      attrs: [
        { name: 'Plan_ID', pk: true },
        { name: 'Plan_Name' }, { name: 'Major_ID', fk: true },
        { name: 'Academic_Year' }, { name: 'Total_Credit_Hours' }
      ]
    },
    {
      name: 'Fee', icon: '💰',
      attrs: [
        { name: 'Fee_ID', pk: true },
        { name: 'Major_ID', fk: true }, { name: 'Registration_Fee' },
        { name: 'Tuition_Fee' }, { name: 'Other_Fees' }, { name: 'Academic_Year' }
      ]
    },
    {
      name: 'Student', icon: '🧑‍🎓',
      attrs: [
        { name: 'Student_ID', pk: true },
        { name: 'First_Name' }, { name: 'Last_Name' }, { name: 'Gender' },
        { name: 'Email' }, { name: 'Phone' }, { name: 'Address' }, { name: 'Password' }
      ]
    },
    {
      name: 'Application', icon: '📝',
      attrs: [
        { name: 'Application_ID', pk: true },
        { name: 'Student_ID', fk: true }, { name: 'Major_ID', fk: true },
        { name: 'Application_Date' }, { name: 'Status' },
        { name: 'GPA' }, { name: 'High_School_Score' }
      ]
    },
    {
      name: 'Payment', icon: '💳',
      attrs: [
        { name: 'Payment_ID', pk: true },
        { name: 'Student_ID', fk: true }, { name: 'Amount' },
        { name: 'Payment_Date' }, { name: 'Payment_Method' },
        { name: 'Payment_Status' }, { name: 'Invoice_ID' }
      ]
    }
  ];

  container.innerHTML = entities.map(e => `
    <div class="erd-entity" onclick="navigateTo('${e.name.toLowerCase().replace(' ','-')}')">
      <h4>${e.icon} ${e.name}</h4>
      <ul>
        ${e.attrs.map(a => `
          <li>
            ${a.pk ? '<span class="pk">PK</span> ' : ''}${a.fk ? '<span class="fk">FK</span> ' : ''}${a.name}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

function navigateTo(sectionId) {
  const link = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
  if (link) link.click();
}

// ── Relationships Visual ────────────────────────────────
function renderRelationships() {
  const container = document.getElementById('relationships-grid');
  if (!container) return;

  const rels = [
    {
      title: 'University → College',
      type: 'One-to-Many (1:M)',
      desc: 'A university has many colleges. Each college belongs to exactly one university via Uni_ID foreign key.',
      from: 'University',
      to: 'College',
      fk: 'Uni_ID'
    },
    {
      title: 'College → Major',
      type: 'One-to-Many (1:M)',
      desc: 'A college offers multiple majors. Each major belongs to one college via College_ID foreign key.',
      from: 'College',
      to: 'Major',
      fk: 'College_ID'
    },
    {
      title: 'Major → Course',
      type: 'One-to-Many (1:M)',
      desc: 'A major has many associated courses. Each course is linked to a major via Major_ID foreign key.',
      from: 'Major',
      to: 'Course',
      fk: 'Major_ID'
    },
    {
      title: 'Major → Study Plan',
      type: 'One-to-Many (1:M)',
      desc: 'Each major may have multiple study plans for different academic years. Linked via Major_ID.',
      from: 'Major',
      to: 'Study Plan',
      fk: 'Major_ID'
    },
    {
      title: 'Major → Fee',
      type: 'One-to-Many (1:M)',
      desc: 'Fee structures are defined per major per academic year. Linked via Major_ID foreign key.',
      from: 'Major',
      to: 'Fee',
      fk: 'Major_ID'
    },
    {
      title: 'Student → Application',
      type: 'One-to-Many (1:M)',
      desc: 'A student can submit multiple applications to different majors. Linked via Student_ID foreign key.',
      from: 'Student',
      to: 'Application',
      fk: 'Student_ID'
    },
    {
      title: 'Major → Application',
      type: 'One-to-Many (1:M)',
      desc: 'A major can receive many applications from students. Each application references a Major_ID.',
      from: 'Major',
      to: 'Application',
      fk: 'Major_ID'
    },
    {
      title: 'Student → Payment',
      type: 'One-to-Many (1:M)',
      desc: 'A student can make multiple payments. Each payment is linked to a student via Student_ID.',
      from: 'Student',
      to: 'Payment',
      fk: 'Student_ID'
    },
    {
      title: 'Application → Payment',
      type: 'Logical Relationship',
      desc: 'Payments are logically required for accepted applications. The student link connects them indirectly.',
      from: 'Application',
      to: 'Payment',
      fk: 'Student_ID (indirect)'
    }
  ];

  container.innerHTML = rels.map(r => `
    <div class="rel-card">
      <span class="rel-type">${r.type}</span>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      <div class="rel-entities">
        <span class="rel-entity-badge">${r.from}</span>
        <span class="rel-arrow">→</span>
        <span class="rel-entity-badge">${r.to}</span>
        <span style="margin-left:auto;font-size:0.68rem;color:var(--text-muted)">FK: ${r.fk}</span>
      </div>
    </div>
  `).join('');
}

// ── Helpers ─────────────────────────────────────────────
function formatCurrency(val) {
  if (val == null || val === '') return '—';
  return new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP' }).format(val);
}

function statusBadge(status) {
  if (!status) return '—';
  const cls = status.toLowerCase().replace(/\s+/g, '-');
  return `<span class="status-badge ${cls}">${status}</span>`;
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  // Force reflow
  toast.offsetHeight;
  toast.classList.add('visible');
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 2500);
}

// ── Initialize ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  seedData();
  renderAll();
});
