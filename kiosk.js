(function () {
    'use strict';

    const STORE = 'ctsmc-kiosk-data-v1';
    const defaultData = {
        hospital: {
            name: 'Christ the Saviour Medical Center, Inc.',
            description: 'Christ the Saviour Medical Center, Inc. brings together outpatient, diagnostic, surgical, and hospital services to support patients and families.',
            about: 'Our team provides a range of medical, diagnostic, and inpatient services for the community. Please contact the appropriate department for service details and appointments.',
            address: 'Address information has not been provided.',
            generalContact: 'General contact information has not been provided.'
        },
        queue: { serving: 'A-017', averageMinutes: 5, lastUpdated: null },
        contacts: {
            '2D Echo Appointments': '0951-490-1225',
            'Ultrasound Appointments': '0994-408-1690',
            'Laboratory Appointments': '0993-542-5203 / 0926-707-5161',
            'Endoscopic Surgeries': '0993-667-5932',
            'Laparoscopic Surgeries': '0993-667-5932',
            'CT-Scan Appointments': '0994-408-1690'
        },
        hours: { '2D Echo': 'Monday to Friday, 8:00 AM–5:00 PM (Walk-in and Appointment)' },
        hr: { phone: 'Not provided', email: 'Not provided', location: 'Not provided', submission: 'Contact or visit the HR Department for application submission instructions.', followUp: 'Contact or visit the HR Department to follow up on your application.' },
        services: [
            { title: 'OPD Services', items: ['Internal Medicine','Cardiology','Neurology','Nephrology','Endocrinology','Gastroenterology','Diabetology','Pulmonology','Surgery','Neurosurgery','Cosmetic and Reconstructive Surgery','Orthopedics','Kidney Transplant / Vascular Surgery','ENT-HNS','Pediatrics','Ophthalmology','Urology','OB-Gynecology'] },
            { title: 'Ultrasound Services', items: ['Whole Abdomen','Upper Abdomen','Lower Abdomen','KUB / KUB Prostate','Breast','Chest','Chest Guided','Thyroid','Neck','Transvaginal','Transrectal','Inguinal / Scrotal','Prostate','HBT','Tissue / Mass','Pelvic','BPS'] },
            { title: 'Laboratory Services', items: ['Hematology','Clinical Microscopy','Clinical Chemistry','Blood Station Services','Immunology and Serology'] },
            { title: 'CT-Scan Services', items: ['Cranial Plain','Cranial with Bone Window','Chest Plain','Upper Abdomen Plain','Lower Abdomen Plain','Whole Abdomen Plain','Paranasal Plain','Facial Plain','Orbit Plain','Neck Plain','Cervical Plain','Thoracic Plain','Lumbar Spine Plain','Thoracolumbar Spine Plain','Extremities Plain','Stonogram','Paranasal with Contrast','Facial with Contrast','Orbit with Contrast','Neck with Contrast','Cervical with Contrast','Thoracic Spine with Contrast','Lumbar Spine with Contrast','Thoracolumbar with Contrast','Extremities with Contrast','Urogram','Lower Abdomen with Contrast','Whole Abdomen with Contrast','Cranial with Contrast','Chest with Contrast','Upper Abdomen with Contrast'] },
            { title: 'Radiology Services', items: ['CT-Scan / CT Angiogram','Digital Radiology','Ultrasound'] },
            { title: 'Pulmonary Services', items: ['Diagnostic: Arterial Blood Gas Analysis','Therapeutic: Aerosol and Chest Physiotherapy','Critical: Mechanical Ventilation','Critical: Weaning','Critical: CPR Participation','Critical: Bronchial Lavage / Suctioning'] },
            { title: 'Endoscopic Surgeries', items: ['Upper GI Endoscopy (Gastroscopy)','Flexible Sigmoidoscopy','Colonoscopy','PEG Insertion','Biopsy / Polypectomy'] },
            { title: 'Laparoscopic Surgeries', items: ['Laparoscopic Cholecystectomy','Laparoscopic Appendectomy','Laparoscopic Hernia Repair'] },
            { title: 'Other Hospital Services & Facilities', items: ['Emergency Room','Eye Clinic','Heart Station: ECG','Heart Station: 2D Echo','Heart Station: 24-Hour Ambulatory BP Monitoring','Heart Station: Treadmill Stress Test','Heart Station: Hearing Test','Hemodialysis Services','ICU Services','Operating Room: Endoscopy','Operating Room: Laparoscopy','Operating Room: General Surgery','Operating Room: Delivery Room','Dietary Services: Nutrition Consultation','Dietary Services: Diet Consultation'] }
        ],
        locations: [],
        faqs: [
            { question: 'What services does the hospital offer?', answer: 'The hospital offers OPD clinics, ultrasound, laboratory, CT-scan, radiology, pulmonary, endoscopic and laparoscopic surgery, emergency, eye clinic, heart station, hemodialysis, ICU, operating room, and dietary services. Browse About Our Hospital for the complete list.' },
            { question: 'Where can I find the OPD department?', answer: 'The OPD location was not included in the supplied information. Please ask the information desk or a hospital staff member for directions.' },
            { question: 'Where can I find the Emergency Room?', answer: 'The Emergency Room location was not included in the supplied information. Please ask hospital staff for directions.' },
            { question: 'How can I schedule an appointment?', answer: 'Call the relevant department using the appointment numbers listed on the Hospital Information page. Ask the department about availability and any preparation instructions.' },
            { question: 'What is the contact number for ultrasound appointments?', answer: 'Call 0994-408-1690 for ultrasound appointments.' },
            { question: 'How can I schedule a laboratory appointment?', answer: 'Call 0993-542-5203 or 0926-707-5161 for laboratory appointment inquiries.' },
            { question: 'What are the operating hours of the 2D Echo service?', answer: '2D Echo is available Monday to Friday, 8:00 AM–5:00 PM. Walk-ins and appointments are accepted. Call 0951-490-1225 for appointments.' },
            { question: 'Where can I inquire about CT-Scan services?', answer: 'Call 0994-408-1690 for CT-Scan appointment inquiries.' },
            { question: 'Where can I find the Heart Station?', answer: 'The Heart Station location was not included in the supplied information. Please ask hospital staff for directions. Heart Station services include ECG, 2D Echo, 24-Hour Ambulatory BP Monitoring, Treadmill Stress Test, and Hearing Test.' },
            { question: 'How can I locate the different hospital departments?', answer: 'Open Find Your Way to route around Building 2, from the ground floor to Floors 2–5. For other buildings or locations not shown, please ask a hospital staff member.' },
            { question: 'How can I check the OPD queue?', answer: 'Open Patient Queue from the kiosk, then enter the queue number given to you by OPD staff to check its status and estimated wait.' },
            { question: 'Where can I get a queue number?', answer: 'OPD staff provide queue numbers. Please visit the Outpatient Department to receive one.' },
            { question: 'How can I apply for a job at the hospital?', answer: 'Review the listed positions and qualifications, prepare your documents, then contact or visit the HR Department for submission instructions. HR contact details were not provided.' },
            { question: 'What job positions are currently available?', answer: 'The positions listed are Dialysis Technician, Pharmacist, and Radiologic Technologist. Please contact HR to confirm current vacancy status and deadlines.' },
            { question: 'How can I follow up on my application?', answer: 'Contact or visit the HR Department to follow up. The HR phone number, email, and office location were not provided in the supplied details.' }
        ],
        jobs: [
            { position: 'Dialysis Technician', requirements: ['Prior equipment maintenance experience preferred.','Hemodialysis Technician certification from an accredited school or agency.','Minimum of one year of direct patient care experience required.','Ability to work independently and with a multidisciplinary team.','Ability to handle multiple responsibilities in a fast-paced environment.'] },
            { position: 'Pharmacist', requirements: ["Bachelor's degree in Pharmacy or Pharmacology.",'Proven experience as a pharmacist.','Valid license to practice as a pharmacist.'] },
            { position: 'Radiologic Technologist', requirements: ["Associate's degree or certificate in Radiologic Technology from an accredited program.",'Valid license, if applicable.','Strong technical skills with imaging equipment and digital systems.','Excellent attention to detail.','Ability to follow precise instructions.','Good interpersonal and communication skills.','Physical ability to assist and move patients as needed.'] }
        ],
        applicationInstructions: ['Browse available job positions.','Select your preferred position and review its qualifications.','Prepare the required documents.','Contact or visit the HR Department for application submission instructions.',"Submit your application following HR's instructions.",'Wait for further communication. Contact HR for application follow-up instructions.'],
        announcements: []
    };

    function clone(value) { return JSON.parse(JSON.stringify(value)); }
    function getData() {
        try {
            const saved = localStorage.getItem(STORE);
            if (!saved) return clone(defaultData);
            const parsed = JSON.parse(saved);
            return Object.assign(clone(defaultData), parsed, {
                hospital: Object.assign({}, defaultData.hospital, parsed.hospital || {}),
                queue: Object.assign({}, defaultData.queue, parsed.queue || {}),
                contacts: Object.assign({}, defaultData.contacts, parsed.contacts || {}),
                hours: Object.assign({}, defaultData.hours, parsed.hours || {}),
                hr: Object.assign({}, defaultData.hr, parsed.hr || {})
            });
        } catch (error) { return clone(defaultData); }
    }
    function saveData(data) {
        localStorage.setItem(STORE, JSON.stringify(data));
        window.dispatchEvent(new CustomEvent('kiosk-data-updated'));
    }
    function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char];
        });
    }
    function displayTime(iso) {
        if (!iso) return 'Not available';
        const date = new Date(iso);
        return Number.isNaN(date.getTime()) ? 'Not available' : date.toLocaleString([], { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' });
    }
    function contactCards(target, entries) {
        if (!target) return;
        target.innerHTML = Object.entries(entries).map(([label, value]) => '<div class="contact-item"><strong>' + escapeHtml(label) + '</strong><span>' + escapeHtml(value || 'Not provided') + '</span></div>').join('');
    }

    function renderHospital() {
        const data = getData();
        const put = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        put('hospital-name-display', data.hospital.name);
        put('hospital-description', data.hospital.description);
        put('hospital-about', data.hospital.about);
        put('hospital-address', data.hospital.address);
        put('hospital-contact', data.hospital.generalContact);
        const groups = document.getElementById('service-groups');
        if (groups) groups.innerHTML = (data.services || []).map((group) => {
            const items = Array.isArray(group.items) ? group.items : [];
            const wide = items.length > 18 ? ' wide' : '';
            return '<article class="service-card' + wide + '"><h3>' + escapeHtml(group.title) + '</h3><ul class="bullet-list">' + items.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul></article>';
        }).join('');
        contactCards(document.getElementById('hospital-contacts'), data.contacts);
        contactCards(document.getElementById('hospital-hours'), data.hours);
    }

    function renderFaqs() {
        const target = document.getElementById('faq-list');
        if (!target) return;
        const query = (document.getElementById('faq-search-input')?.value || '').trim().toLowerCase();
        const filtered = getData().faqs.filter(item => (item.question + ' ' + item.answer).toLowerCase().includes(query));
        target.innerHTML = filtered.length ? filtered.map((item, index) => '<details class="faq-item"' + (index === 0 && query ? ' open' : '') + '><summary>' + escapeHtml(item.question) + '</summary><div class="faq-answer">' + escapeHtml(item.answer) + '</div></details>').join('') : '<div class="card card-pad"><p>No matching questions. Try a different search or ask hospital staff.</p></div>';
    }

    function renderInquiry() {
        const data = getData();
        const jobs = document.getElementById('job-opportunities');
        if (jobs) jobs.innerHTML = data.jobs.map(job => '<article class="job-card"><h3>' + escapeHtml(job.position) + '</h3><span class="job-status">Confirm current status with HR</span><strong style="display:block;color:var(--green);font-size:11px">Qualifications</strong><ul>' + job.requirements.map(req => '<li>' + escapeHtml(req) + '</li>').join('') + '</ul></article>').join('');
        const announcements = document.getElementById('hiring-announcements');
        if (announcements) announcements.innerHTML = data.announcements.length ? data.announcements.map(item => '<div class="job-card" style="margin-top:12px"><h3>' + escapeHtml(item.title || item.position) + '</h3><span class="job-status">' + escapeHtml(item.status || 'Status not provided') + '</span><p>' + escapeHtml(item.description || 'Job description not provided.') + '</p><div class="job-meta"><span><strong>Position</strong>' + escapeHtml(item.position) + '</span><span><strong>Department</strong>' + escapeHtml(item.department || 'Not provided') + '</span><span><strong>Announced</strong>' + escapeHtml(item.announcementDate || 'Not provided') + '</span><span><strong>Deadline</strong>' + escapeHtml(item.deadline || 'Not provided') + '</span></div>' + (item.qualifications ? '<p style="margin-top:10px"><strong>Qualifications:</strong> ' + escapeHtml(item.qualifications) + '</p>' : '') + '</div>').join('') : '<p style="margin-top:12px">No detailed hiring announcement has been posted yet.</p>';
        contactCards(document.getElementById('inquiry-contacts'), data.contacts);
        const instructions = document.getElementById('application-instructions');
        if (instructions) instructions.innerHTML = (data.applicationInstructions || []).map(text => '<li>' + escapeHtml(text) + '</li>').join('');
        contactCards(document.getElementById('hr-contact-details'), {
            'HR Department Phone': data.hr.phone,
            'HR Department Email': data.hr.email,
            'HR Office Location': data.hr.location,
            'Application submission': data.hr.submission,
            'Application follow-up': data.hr.followUp
        });
    }

    function parseQueueNumber(value) {
        const match = String(value || '').trim().toUpperCase().match(/^([A-Z]+)?\s*-?\s*(\d+)$/);
        return match ? { prefix: match[1] || '', number: Number(match[2]) } : null;
    }
    function formatQueueNumber(value) {
        const parsed = parseQueueNumber(value);
        return parsed ? (parsed.prefix ? parsed.prefix + '-' : '') + String(parsed.number).padStart(3, '0') : String(value || '').trim().toUpperCase();
    }
    function renderQueue() {
        const data = getData();
        const serving = document.getElementById('queue-serving');
        const updated = document.getElementById('queue-updated');
        if (serving) serving.textContent = data.queue.serving;
        if (updated) updated.textContent = displayTime(data.queue.lastUpdated);
        const monitor = document.getElementById('monitor-serving');
        const monitorUpdated = document.getElementById('monitor-updated');
        if (monitor) monitor.textContent = data.queue.serving;
        if (monitorUpdated) monitorUpdated.textContent = displayTime(data.queue.lastUpdated);
    }
    function checkPatientQueue(event) {
        event.preventDefault();
        const input = document.getElementById('queue-number-input');
        const result = document.getElementById('queue-result');
        const data = getData();
        const patient = parseQueueNumber(input?.value);
        const current = parseQueueNumber(data.queue.serving);
        result.classList.add('show');
        if (!patient || !current) {
            result.innerHTML = '<strong>Check the queue number</strong><p>Enter the number as shown on your ticket, such as A-024.</p>';
            return;
        }
        if (patient.prefix && current.prefix && patient.prefix !== current.prefix) {
            result.innerHTML = '<strong>Queue series does not match</strong><p>Your number (' + escapeHtml(formatQueueNumber(input.value)) + ') is not in the current OPD series (' + escapeHtml(data.queue.serving) + '). Please check with OPD staff.</p>';
            return;
        }
        const remaining = patient.number - current.number;
        if (remaining < 0) result.innerHTML = '<strong>Your number may have been called</strong><p>Currently serving ' + escapeHtml(data.queue.serving) + '. Please check with OPD staff if you have not been seen.</p>';
        else if (remaining === 0) result.innerHTML = '<strong>Your number is being served now</strong><p>Please proceed when called by OPD staff.</p>';
        else {
            const mins = remaining * Math.max(0, Number(data.queue.averageMinutes) || 0);
            const estimate = mins < 60 ? 'about ' + mins + ' minute' + (mins === 1 ? '' : 's') : 'about ' + Math.floor(mins / 60) + ' hour' + (mins >= 120 ? 's' : '') + (mins % 60 ? ' ' + mins % 60 + ' minutes' : '');
            result.innerHTML = '<strong>Estimated wait: ' + escapeHtml(estimate) + '</strong><p>You are about ' + remaining + ' number' + (remaining === 1 ? '' : 's') + ' after the number currently being served. This is an estimate and may change.</p>';
        }
    }

    const tabNames = {
        overview: 'Dashboard', queue: 'OPD Queue', hospital: 'Hospital Profile', services: 'Services & Departments',
        contacts: 'Contacts & Hours', faq: 'Frequently Asked Questions', opportunities: 'Job Opportunities & Requirements', application: 'Application Instructions', hiring: 'Hiring Announcements'
    };
    let activeRole = '';
    let activeTab = 'overview';

    function notify(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        window.clearTimeout(notify.timeout);
        notify.timeout = window.setTimeout(() => toast.classList.remove('show'), 2400);
    }
    function field(label, name, value, options) {
        options = options || {};
        const full = options.full ? ' full' : '';
        const type = options.type || 'text';
        const content = options.textarea
            ? '<textarea id="field-' + escapeHtml(name) + '" name="' + escapeHtml(name) + '"' + (options.rows ? ' rows="' + options.rows + '"' : '') + '>' + escapeHtml(value) + '</textarea>'
            : '<input id="field-' + escapeHtml(name) + '" name="' + escapeHtml(name) + '" type="' + type + '" value="' + escapeHtml(value) + '"' + (options.required ? ' required' : '') + (options.placeholder ? ' placeholder="' + escapeHtml(options.placeholder) + '"' : '') + '>';
        return '<div class="form-field' + full + '"><label for="field-' + escapeHtml(name) + '">' + escapeHtml(label) + '</label>' + content + '</div>';
    }
    function formButton(label) { return '<div class="staff-form-actions"><button class="btn" type="submit">' + escapeHtml(label) + '</button></div>'; }
    function renderStaffTabs() {
        const target = document.getElementById('staff-tabs');
        const keys = activeRole === 'admin' ? Object.keys(tabNames) : ['overview', 'queue'];
        target.innerHTML = keys.map(key => '<button type="button" data-tab="' + key + '" class="' + (activeTab === key ? 'active' : '') + '">' + escapeHtml(tabNames[key]) + '</button>').join('');
        document.getElementById('staff-role-label').textContent = activeRole === 'admin' ? 'Administrator' : 'Staff workspace';
    }
    function renderOverview(data) {
        const announcements = data.announcements.length;
        return '<div class="staff-stat-grid"><div class="staff-stat"><span>OPD currently serving</span><strong>' + escapeHtml(data.queue.serving) + '</strong></div><div class="staff-stat"><span>Service categories</span><strong>' + data.services.length + '</strong></div><div class="staff-stat"><span>Hiring announcements</span><strong>' + announcements + '</strong></div></div>' +
            '<section class="card card-pad"><div class="card-label">Kiosk status</div><h3>Information is stored in this browser</h3><p>Changes made here appear on the hospital, queue, and inquiry pages opened on this device. Connect a shared backend before using this prototype across multiple kiosk devices.</p><div class="staff-form-actions"><button type="button" class="btn btn-outline" data-tab="queue">Update OPD queue</button>' + (activeRole === 'admin' ? '<button type="button" class="btn" data-tab="hospital">Manage hospital information</button>' : '') + '</div></section>';
    }
    function renderQueuePanel(data) {
        return '<section class="card card-pad"><div class="card-label">OPD queue management</div><h3>Update the currently serving number</h3><p>Updates refresh the queue page and the second-monitor display on this device.</p><form id="staff-queue-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Currently serving number','serving',data.queue.serving,{required:true,placeholder:'A-017'}) + field('Estimated minutes per queue number','averageMinutes',data.queue.averageMinutes,{type:'number',required:true}) + '</div>' + formButton('Save queue update') + '</form><div class="note-box" style="margin-top:18px">The estimated wait uses the number of tickets ahead multiplied by this approximate minute interval. Staff should adjust it based on actual clinic flow.</div></section>';
    }
    function renderHospitalPanel(data) {
        return '<section class="card card-pad"><div class="card-label">Hospital information management</div><h3>Hospital profile</h3><form id="staff-profile-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Hospital name','hospitalName',data.hospital.name,{required:true}) + field('Hospital address','address',data.hospital.address) +
            field('General contact information','generalContact',data.hospital.generalContact) + field('Short description','description',data.hospital.description,{textarea:true,full:true}) +
            field('About us','about',data.hospital.about,{textarea:true,full:true}) + '</div>' + formButton('Save hospital profile') + '</form></section>';
    }
    function renderServicesPanel(data) {
        return '<section class="card card-pad"><div class="card-label">Directory management</div><h3>Services and departments</h3><p>Edit the service groups and their displayed items as JSON. Department locations can be maintained here when provided. Map navigation remains deferred.</p><form id="staff-services-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Service groups (JSON)','servicesJson',JSON.stringify(data.services,null,2),{textarea:true,full:true,rows:18}) +
            field('Department locations (JSON array)','locationsJson',JSON.stringify(data.locations || [],null,2),{textarea:true,full:true,rows:6}) + '</div>' + formButton('Save services & departments') + '</form></section>';
    }
    function renderContactsPanel(data) {
        let contactFields = Object.entries(data.contacts).map(([label,value],index) => field(label,'contact'+index,value)).join('');
        let hoursFields = Object.entries(data.hours).map(([label,value],index) => field(label+' hours','hours'+index,value)).join('');
        return '<section class="card card-pad"><div class="card-label">Department information</div><h3>Appointment contacts and operating hours</h3><form id="staff-contact-form"><div class="staff-form-grid" style="margin-top:16px">' + contactFields + hoursFields +
            field('HR Department phone','hrPhone',data.hr.phone) + field('HR Department email','hrEmail',data.hr.email) + field('HR office location','hrLocation',data.hr.location) +
            field('Application submission instructions','hrSubmission',data.hr.submission,{textarea:true}) + field('Application follow-up instructions','hrFollowUp',data.hr.followUp,{textarea:true}) + '</div>' + formButton('Save contacts & hours') + '</form></section>';
    }
    function renderFaqPanel(data) {
        return '<section class="card card-pad"><div class="card-label">General inquiry management</div><h3>FAQ questions and answers</h3><p>Each entry needs a <code>question</code> and <code>answer</code> string. Keep answers accurate to current hospital information.</p><form id="staff-faq-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('FAQs (JSON array)','faqsJson',JSON.stringify(data.faqs,null,2),{textarea:true,full:true,rows:22}) + '</div>' + formButton('Save FAQs') + '</form></section>';
    }
    function renderOpportunitiesPanel(data) {
        return '<section class="card card-pad"><div class="card-label">General inquiry management</div><h3>Job opportunities and requirements</h3><p>Each entry uses a position and a list of qualification requirement strings.</p><form id="staff-opportunities-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Positions and job requirements (JSON array)','jobsJson',JSON.stringify(data.jobs,null,2),{textarea:true,full:true,rows:22}) + '</div>' + formButton('Save job opportunities') + '</form></section>';
    }
    function renderApplicationPanel(data) {
        return '<section class="card card-pad"><div class="card-label">Application instructions management</div><h3>Steps shown to applicants</h3><p>Enter the instructions as a JSON array of strings. These steps appear on the Help &amp; Inquiries page.</p><form id="staff-application-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Application instructions (JSON array)','applicationJson',JSON.stringify(data.applicationInstructions || [],null,2),{textarea:true,full:true,rows:12}) + '</div>' + formButton('Save application instructions') + '</form></section>';
    }
    function renderHiringPanel(data) {
        const listings = data.announcements.length ? data.announcements.map((item,index) => '<div class="staff-list-item"><div><strong>' + escapeHtml(item.title || item.position) + ' · ' + escapeHtml(item.status || 'Status not provided') + '</strong><span>' + escapeHtml(item.position) + ' · ' + escapeHtml(item.department || 'Department not provided') + ' · Deadline: ' + escapeHtml(item.deadline || 'Not provided') + '</span></div><button type="button" class="btn btn-outline btn-small" data-delete-announcement="' + index + '">Remove</button></div>').join('') : '<p style="margin-top:14px">No detailed hiring announcements have been added.</p>';
        return '<section class="card card-pad"><div class="card-label">Hiring announcements management</div><h3>Post an announcement</h3><form id="staff-hiring-form"><div class="staff-form-grid" style="margin-top:16px">' +
            field('Announcement title','title','',{required:true}) + field('Available position','position','',{required:true}) + field('Department','department','') +
            field('Job description','jobDescription','',{textarea:true,full:true}) + field('Qualifications','qualifications','',{textarea:true,full:true}) + field('Application deadline','deadline','',{type:'date'}) + field('Announcement date','announcementDate',new Date().toISOString().slice(0,10),{type:'date'}) +
            '</div><div class="form-field" style="margin-top:14px"><label for="announcement-status">Hiring status</label><select id="announcement-status" name="status"><option>Open</option><option>In progress</option><option>Closed</option></select></div>' + formButton('Publish announcement') + '</form></section>' +
            '<section class="card card-pad" style="margin-top:16px"><div class="card-label">Posted announcements</div><h3>Manage current listings</h3>' + listings + '</section>';
    }

    function renderStaffPanel() {
        const data = getData();
        const panel = document.getElementById('staff-panel');
        const title = tabNames[activeTab] || 'Dashboard';
        document.getElementById('staff-heading').textContent = title;
        document.getElementById('staff-subheading').textContent = activeRole === 'admin' ? 'Manage hospital kiosk content and settings.' : 'Manage the OPD queue.';
        const renderers = { overview:renderOverview, queue:renderQueuePanel, hospital:renderHospitalPanel, services:renderServicesPanel, contacts:renderContactsPanel, faq:renderFaqPanel, opportunities:renderOpportunitiesPanel, application:renderApplicationPanel, hiring:renderHiringPanel };
        panel.innerHTML = (renderers[activeTab] || renderOverview)(data);
        renderStaffTabs();
    }

    function startStaff(role) {
        activeRole = role;
        activeTab = 'overview';
        document.getElementById('staff-login').hidden = true;
        document.getElementById('staff-dashboard').hidden = false;
        renderStaffPanel();
    }
    function parseJsonField(formData, name, expectedType) {
        const parsed = JSON.parse(formData.get(name));
        if (expectedType !== 'service' && !Array.isArray(parsed)) throw new Error('Enter a JSON array.');
        if (expectedType === 'service' && (!Array.isArray(parsed) || parsed.some(item => !item || typeof item.title !== 'string' || !Array.isArray(item.items)))) throw new Error('Each service group needs a title and an items array.');
        if (expectedType === 'faq' && parsed.some(item => !item || typeof item.question !== 'string' || typeof item.answer !== 'string')) throw new Error('Each FAQ needs question and answer text.');
        if (expectedType === 'jobs' && parsed.some(item => !item || typeof item.position !== 'string' || !Array.isArray(item.requirements) || item.requirements.some(text => typeof text !== 'string'))) throw new Error('Each job needs a position and a list of requirement strings.');
        if (expectedType === 'strings' && parsed.some(item => typeof item !== 'string')) throw new Error('Enter a list of text strings.');
        return parsed;
    }
    function submitStaffForm(event) {
        const form = event.target;
        if (!form.id || !form.id.startsWith('staff-')) return;
        event.preventDefault();
        const data = getData();
        const fields = new FormData(form);
        try {
            switch (form.id) {
                case 'staff-queue-form': {
                    const serving = parseQueueNumber(fields.get('serving'));
                    if (!serving) throw new Error('Use a queue number such as A-017.');
                    data.queue.serving = formatQueueNumber(fields.get('serving'));
                    data.queue.averageMinutes = Math.max(0, Number(fields.get('averageMinutes')) || 0);
                    data.queue.lastUpdated = new Date().toISOString();
                    break;
                }
                case 'staff-profile-form':
                    data.hospital.name = fields.get('hospitalName').trim();
                    data.hospital.address = fields.get('address').trim() || 'Not provided';
                    data.hospital.generalContact = fields.get('generalContact').trim() || 'Not provided';
                    data.hospital.description = fields.get('description').trim();
                    data.hospital.about = fields.get('about').trim();
                    break;
                case 'staff-services-form':
                    data.services = parseJsonField(fields, 'servicesJson', 'service');
                    data.locations = parseJsonField(fields, 'locationsJson', 'array');
                    break;
                case 'staff-contact-form': {
                    Object.keys(data.contacts).forEach((key,index) => { data.contacts[key] = fields.get('contact'+index).trim() || 'Not provided'; });
                    Object.keys(data.hours).forEach((key,index) => { data.hours[key] = fields.get('hours'+index).trim() || 'Not provided'; });
                    data.hr.phone = fields.get('hrPhone').trim() || 'Not provided';
                    data.hr.email = fields.get('hrEmail').trim() || 'Not provided';
                    data.hr.location = fields.get('hrLocation').trim() || 'Not provided';
                    data.hr.submission = fields.get('hrSubmission').trim() || 'Please contact the HR Department for instructions.';
                    data.hr.followUp = fields.get('hrFollowUp').trim() || 'Please contact the HR Department for follow-up instructions.';
                    break;
                }
                case 'staff-faq-form': data.faqs = parseJsonField(fields, 'faqsJson', 'faq'); break;
                case 'staff-opportunities-form': data.jobs = parseJsonField(fields, 'jobsJson', 'jobs'); break;
                case 'staff-application-form': data.applicationInstructions = parseJsonField(fields, 'applicationJson', 'strings'); break;
                case 'staff-hiring-form':
                    data.announcements.unshift({
                        title: fields.get('title').trim(), position: fields.get('position').trim(), department: fields.get('department').trim(),
                        status: fields.get('status'), description: fields.get('jobDescription').trim(), qualifications: fields.get('qualifications').trim(),
                        deadline: fields.get('deadline'), announcementDate: fields.get('announcementDate')
                    });
                    break;
                default: return;
            }
            saveData(data);
            notify('Changes saved.');
            renderStaffPanel();
            renderHospital(); renderInquiry(); renderQueue();
        } catch (error) {
            notify(error instanceof SyntaxError ? 'The JSON is not valid. Check commas, quotes, and brackets.' : error.message || 'Could not save these changes.');
        }
    }

    function initStaff() {
        document.querySelectorAll('[data-login]').forEach(button => button.addEventListener('click', () => startStaff(button.dataset.login)));
        document.getElementById('staff-logout')?.addEventListener('click', () => {
            activeRole = '';
            document.getElementById('staff-dashboard').hidden = true;
            document.getElementById('staff-login').hidden = false;
        });
        document.getElementById('staff-tabs')?.addEventListener('click', event => {
            const tab = event.target.closest('[data-tab]');
            if (!tab) return;
            const accessible = activeRole === 'admin' || tab.dataset.tab === 'overview' || tab.dataset.tab === 'queue';
            if (!accessible) return;
            activeTab = tab.dataset.tab;
            renderStaffPanel();
        });
        document.getElementById('staff-panel')?.addEventListener('click', event => {
            const tab = event.target.closest('[data-tab]');
            if (tab) { activeTab = tab.dataset.tab; renderStaffPanel(); return; }
            const remove = event.target.closest('[data-delete-announcement]');
            if (remove) {
                const data = getData();
                data.announcements.splice(Number(remove.dataset.deleteAnnouncement), 1);
                saveData(data); notify('Announcement removed.'); renderStaffPanel(); renderInquiry();
            }
        });
        document.getElementById('staff-panel')?.addEventListener('submit', submitStaffForm);
    }

    function init() {
        const page = document.body.dataset.page;
        if (window.parent !== window) document.body.classList.add('popup-embedded');
        if (page === 'hospital') renderHospital();
        if (page === 'inquiry') {
            renderFaqs(); renderInquiry();
            document.getElementById('faq-search-input')?.addEventListener('input', renderFaqs);
        }
        if (page === 'queue' || page === 'display') {
            renderQueue();
            document.getElementById('queue-check-form')?.addEventListener('submit', checkPatientQueue);
            const clock = document.getElementById('monitor-clock');
            if (clock) { const update = () => { clock.textContent = new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}); }; update(); window.setInterval(update, 30000); }
        }
        if (page === 'staff') initStaff();
        window.addEventListener('storage', event => { if (event.key === STORE) { renderHospital(); renderFaqs(); renderInquiry(); renderQueue(); if (activeRole) renderStaffPanel(); } });
        window.addEventListener('kiosk-data-updated', () => { renderHospital(); renderFaqs(); renderInquiry(); renderQueue(); });
    }

    if (window.parent !== window) {
        document.addEventListener('click', event => {
            const anchor = event.target.closest('a[href]');
            if (!anchor || anchor.target === '_blank') return;
            const href = anchor.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
            const destination = new URL(href, window.location.href);
            if (destination.origin !== window.location.origin) return;
            const page = destination.pathname.split('/').pop() || 'index.html';
            event.preventDefault();
            window.parent.postMessage({ type:'kiosk-popup-navigate', page }, '*');
        });
    }

    document.addEventListener('DOMContentLoaded', init);
}());
