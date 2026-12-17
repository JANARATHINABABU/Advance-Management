let currentUsername = '';
let currentUserId = '';
let currentAccountEmail = '';
let rawReportHistory = [];
let rawEmployeesList = [];
let isAuthTransitioning = false;
let isStageTransitioning = false;

let pendingRegUsername = '';
let pendingRegContact = '';
let verifiedForgotContact = '';
let regOtpInterval = null;
let forgotOtpInterval = null;
let liveClockInterval = null;
let messageToastTimer = null;
let messageToastHideTimer = null;

const COMPANY_NAME = 'STANDARD ENGINEERING ENTERPRISES';
const ADVANCE_LIMIT = 10000000;

const EYE_OPEN_SVG = `
<svg class="eye-icon eye-icon-open" viewBox="0 0 28 16" width="22" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M1.5 8C3.8 3.6 8.4 1.5 14 1.5C19.6 1.5 24.2 3.6 26.5 8C24.2 12.4 19.6 14.5 14 14.5C8.4 14.5 3.8 12.4 1.5 8Z"></path>
    <circle cx="14" cy="8" r="4.2"></circle>
    <circle cx="14" cy="8" r="1.6" fill="currentColor" stroke="none"></circle>
</svg>
`;

const EYE_CLOSED_SVG = `
<svg class="eye-icon eye-icon-closed" viewBox="0 0 28 16" width="22" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 5.2C6.2 9.4 10.2 11.2 14 11.2C17.8 11.2 21.8 9.4 26 5.2"></path>
    <line x1="5.5" y1="7.8" x2="4" y2="11.5"></line>
    <line x1="9.8" y1="9.9" x2="8.8" y2="13.8"></line>
    <line x1="14" y1="11.2" x2="14" y2="14.8"></line>
    <line x1="18.2" y1="9.9" x2="19.2" y2="13.8"></line>
    <line x1="22.5" y1="7.8" x2="24" y2="11.5"></line>
</svg>
`;

const TRANSLATIONS = {
    en: {
        brandTitle: 'STANDARD ENGINEERING ENTERPRISES',
        roleSubtitle: '',
        loggedInPrefix: 'LOGGED IN AS',
        darkMode: '🌙 Dark Mode',
        lightMode: '☀️ Light Mode',
        logout: 'Logout',
        tabEmpDetails: 'Employee details',
        tabStatement: 'Advance & Deduction',
        tabHistory: 'Transaction history',
        recordHeading: 'Record / Update Advance & Deduction',
        selectDateLabel: 'Select Date & Time (Calendar)*',
        empIdLabel: 'Employee ID*',
        empIdPlaceholder: 'Employee ID',
        empNameLabel: 'Employee Name*',
        empNamePlaceholder: 'Employee Name',
        emailAddressLabel: 'Email Address',
        emailAddressPlaceholder: 'Enter email address',
        advanceAmtLabel: 'Advance Amount (₹)',
        advanceAmtPlaceholder: 'Advance Amount (₹)',
        deductedAmtLabel: 'Deducted Amount (₹)',
        deductedAmtPlaceholder: 'Deducted Amount (₹)',
        submitEntryBtn: 'Submit',
        selectEmployeeLabel: 'Select Employee:',
        allEmployeesOption: 'All Employees',
        yearLabel: 'Year:',
        allYearsOption: 'All Years',
        ledgerTitle: 'ADVANCE & DEDUCTION',
        totalEmployeesLabel: 'Total Employees',
        importCsvBtn: 'Import Excel (CSV)',
        exportCsvBtn: 'Export Excel (CSV)',
        printAllBtn: 'Print All',
        deleteAllBtn: 'Delete All',
        colName: 'Name',
        colTotalAdvance: 'Total Advance',
        colTotalDeducted: 'Total Deducted',
        colBalance: 'Balance',
        colStatus: 'Status',
        colLastUpdated: 'Last Updated',
        colRemark: 'Remark',
        colAction: 'Action',
        statusCleared: 'Cleared',
        statusPending: 'Pending',
        editBtn: 'Edit',
        deleteBtn: 'Delete',
        printSingleBtn: 'Print',
        deleteAllHistoryBtn: 'Delete All',
        noRecords: 'No records found for this account.',
        searchEmployeeLabel: 'Search Employee Name',
        searchPlaceholder: 'Type name',
        txnHistoryTitle: 'TRANSACTION REPORT HISTORY',
        printHistoryBtn: 'Print History',
        txnId: 'S.No',
        empNameShort: 'Emp Name',
        txnType: 'Type',
        txnAmount: 'Amount',
        txnDateTime: 'Date & Time',
        typeAdvance: 'ADVANCE',
        typeDeduction: 'DEDUCTION',
        noTxnHistory: 'No transaction history found.',
        messageSent: 'Message sent'
    },
    ta: {
        brandTitle: 'STANDARD ENGINEERING ENTERPRISES',
        roleSubtitle: '',
        loggedInPrefix: 'உள்நுழைந்தது',
        darkMode: '🌙 இருண்ட பயன்முறை',
        lightMode: '☀️ வெளிச்ச பயன்முறை',
        logout: 'வெளியேறு',
        tabEmpDetails: 'ஊழியர் விவரங்கள்',
        tabStatement: 'முன்பணம் & பிடித்தம்',
        tabHistory: 'பரிவர்த்தனை வரலாறு',
        recordHeading: 'முன்பணம் & பிடித்தம் பதிவு / புதுப்பிப்பு',
        selectDateLabel: 'தேதி & நேரம் (நாட்காட்டி)*',
        empIdLabel: 'ஊழியர் எண்*',
        empIdPlaceholder: 'ஊழியர் எண்',
        empNameLabel: 'ஊழியர் பெயர்*',
        empNamePlaceholder: 'ஊழியர் பெயர்',
        emailAddressLabel: 'Email Address',
        emailAddressPlaceholder: 'Enter email address',
        advanceAmtLabel: 'முன்பணத் தொகை (₹)',
        advanceAmtPlaceholder: 'முன்பணத் தொகை (₹)',
        deductedAmtLabel: 'பிடித்தத் தொகை (₹)',
        deductedAmtPlaceholder: 'பிடித்தத் தொகை (₹)',
        submitEntryBtn: 'சமர்ப்பிக்கவும்',
        selectEmployeeLabel: 'ஊழியரைத் தேர்ந்தெடுக்கவும்:',
        allEmployeesOption: 'அனைத்து ஊழியர்கள்',
        yearLabel: 'ஆண்டு:',
        allYearsOption: 'அனைத்து ஆண்டுகள்',
        ledgerTitle: 'முன்பணம் & பிடித்தம்',
        totalEmployeesLabel: 'மொத்த ஊழியர்கள்',
        importCsvBtn: 'CSV இறக்குமதி',
        exportCsvBtn: 'CSV ஏற்றுமதி',
        printAllBtn: 'அனைத்தும் அச்சிடுக',
        deleteAllBtn: 'அனைத்தையும் நீக்கு',
        colName: 'பெயர்',
        colTotalAdvance: 'மொத்த முன்பணம்',
        colTotalDeducted: 'மொத்த பிடித்தம்',
        colBalance: 'நிலுவைத் தொகை',
        colStatus: 'நிலை',
        colLastUpdated: 'கடைசியாக புதுப்பித்த தேதி & நேரம்',
        colRemark: 'Remark',
        colAction: 'செயல்',
        statusCleared: 'முடிந்தது',
        statusPending: 'நிலுவையில்',
        editBtn: 'திருத்து',
        deleteBtn: 'நீக்கு',
        printSingleBtn: 'அச்சிடு',
        deleteAllHistoryBtn: 'அனைத்தையும் நீக்கு',
        noRecords: 'இந்தக் கணக்கில் பதிவுகள் எதுவும் இல்லை.',
        searchEmployeeLabel: 'Search Employee Name',
        searchPlaceholder: 'Type name',
        txnHistoryTitle: 'பரிவர்த்தனை அறிக்கை வரலாறு',
        printHistoryBtn: 'வரலாற்றை அச்சிடுக',
        txnId: 'வ.எண்',
        empNameShort: 'ஊழியர் பெயர்',
        txnType: 'வகை',
        txnAmount: 'தொகை',
        txnDateTime: 'தேதி & நேரம்',
        typeAdvance: 'முன்பணம்',
        typeDeduction: 'பிடித்தம்',
        noTxnHistory: 'பரிவர்த்தனை வரலாறு எதுவும் இல்லை.',
        messageSent: 'மெசேஜ் அனுப்பப்பட்டது'
    },
    hi: {
        brandTitle: 'STANDARD ENGINEERING ENTERPRISES',
        roleSubtitle: '',
        loggedInPrefix: 'लॉगिन किया गया',
        darkMode: '🌙 डार्क मोड',
        lightMode: '☀️ लाइट मोड',
        logout: 'लॉगआउट',
        tabEmpDetails: 'कर्मचारी विवरण',
        tabStatement: 'अग्रिम और कटौती',
        tabHistory: 'लेनदेन इतिहास',
        recordHeading: 'अग्रिम और कटौती दर्ज / अपडेट करें',
        selectDateLabel: 'तारीख और समय (कैलेंडर)*',
        empIdLabel: 'कर्मचारी आईडी*',
        empIdPlaceholder: 'कर्मचारी आईडी',
        empNameLabel: 'कर्मचारी का नाम*',
        empNamePlaceholder: 'कर्मचारी का नाम',
        emailAddressLabel: 'Email Address',
        emailAddressPlaceholder: 'Enter email address',
        advanceAmtLabel: 'अग्रिम राशि (₹)',
        advanceAmtPlaceholder: 'अग्रिम राशि (₹)',
        deductedAmtLabel: 'कटी हुई राशि (₹)',
        deductedAmtPlaceholder: 'कटी हुई राशि (₹)',
        submitEntryBtn: 'सबमिट करें',
        selectEmployeeLabel: 'कर्मचारी चुनें:',
        allEmployeesOption: 'सभी कर्मचारी',
        yearLabel: 'वर्ष:',
        allYearsOption: 'सभी वर्ष',
        ledgerTitle: 'अग्रिम और कटौती',
        totalEmployeesLabel: 'कुल कर्मचारी',
        importCsvBtn: 'CSV आयात करें',
        exportCsvBtn: 'CSV निर्यात करें',
        printAllBtn: 'सभी प्रिंट करें',
        deleteAllBtn: 'सभी हटाएं',
        colName: 'नाम',
        colTotalAdvance: 'कुल अग्रिम',
        colTotalDeducted: 'कुल कटौती',
        colBalance: 'बकाया राशि',
        colStatus: 'स्थिति',
        colLastUpdated: 'अंतिम अपडेट दिनांक व समय',
        colRemark: 'Remark',
        colAction: 'कार्रवाई',
        statusCleared: 'पूर्ण',
        statusPending: 'बकाया',
        editBtn: 'संपादित करें',
        deleteBtn: 'हटाएं',
        printSingleBtn: 'प्रिंट करें',
        deleteAllHistoryBtn: 'सभी हटाएं',
        noRecords: 'इस खाते के लिए कोई रिकॉर्ड नहीं मिला।',
        searchEmployeeLabel: 'Search Employee Name',
        searchPlaceholder: 'Type name',
        txnHistoryTitle: 'लेनदेन रिपोर्ट इतिहास',
        printHistoryBtn: 'इतिहास प्रिंट करें',
        txnId: 'क्र.सं.',
        empNameShort: 'कर्म. नाम',
        txnType: 'प्रकार',
        txnAmount: 'राशि',
        txnDateTime: 'दिनांक और समय',
        typeAdvance: 'अग्रिम',
        typeDeduction: 'कटौती',
        noTxnHistory: 'कोई लेनदेन इतिहास नहीं मिला।',
        messageSent: 'संदेश भेजा गया'
    }
};

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function isValidEmailAddress(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || '').trim());
}

function isValidPhoneNumber(val) {
    const digits = String(val || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
}

function normalizePhoneNumber(val) {
    const digits = String(val || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 10) return `+91${digits}`;
    if (digits.length > 10 && !String(val || '').trim().startsWith('+')) return `+${digits}`;
    return String(val || '').trim();
}

function parseContactInput(rawVal) {
    const trimmed = String(rawVal || '').trim();
    if (!trimmed) {
        return { raw: '', email: '', phone: '', canonical: '', valid: false };
    }
    if (isValidEmailAddress(trimmed)) {
        const lowerEmail = trimmed.toLowerCase();
        return { raw: trimmed, email: lowerEmail, phone: '', canonical: lowerEmail, valid: true };
    }
    if (isValidPhoneNumber(trimmed)) {
        const normPhone = normalizePhoneNumber(trimmed);
        return { raw: trimmed, email: '', phone: normPhone, canonical: normPhone, valid: true };
    }
    return { raw: trimmed, email: '', phone: '', canonical: trimmed.toLowerCase(), valid: false };
}

function showMessageSentToast(text = '', isError = false) {
    const finalText = text && String(text).trim() ? String(text).trim() : t('messageSent');

    if (messageToastTimer) clearTimeout(messageToastTimer);
    if (messageToastHideTimer) clearTimeout(messageToastHideTimer);

    let toast = document.getElementById('message-sent-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'message-sent-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }

    toast.className = isError ? 'message-toast message-toast--error' : 'message-toast';
    toast.textContent = isError ? finalText : `✓ ${finalText}`;

    messageToastTimer = setTimeout(() => {
        toast.classList.add('message-toast--hide');
        messageToastHideTimer = setTimeout(() => {
            if (toast) {
                toast.classList.add('hidden');
                toast.classList.remove('message-toast--hide', 'message-toast--error');
            }
        }, 450);
    }, 2800);
}

function maskEmailAddress(emailVal) {
    const clean = String(emailVal || '').trim();
    if (!clean || clean === '-' || clean.includes('#')) return '-';

    const atIndex = clean.indexOf('@');
    if (atIndex <= 0) {
        if (clean.length <= 2) return `${clean[0] || '*'}*`;
        return `${clean[0]}***${clean[clean.length - 1]}`;
    }

    const localPart = clean.slice(0, atIndex);
    const domainPart = clean.slice(atIndex + 1);

    let maskedLocal = '';
    if (localPart.length === 1) {
        maskedLocal = `${localPart}***`;
    } else if (localPart.length === 2) {
        maskedLocal = `${localPart[0]}***${localPart[1]}`;
    } else {
        maskedLocal = `${localPart[0]}***${localPart[localPart.length - 1]}`;
    }

    const dotIndex = domainPart.lastIndexOf('.');
    let maskedDomain = domainPart;
    if (dotIndex > 0) {
        const hostName = domainPart.slice(0, dotIndex);
        const tld = domainPart.slice(dotIndex);
        const maskedHost =
            hostName.length <= 1
                ? `${hostName}***`
                : `${hostName[0]}***${hostName[hostName.length - 1]}`;
        maskedDomain = `${maskedHost}${tld}`;
    } else if (domainPart.length > 1) {
        maskedDomain = `${domainPart[0]}***${domainPart[domainPart.length - 1]}`;
    }

    return `${maskedLocal}@${maskedDomain}`;
}

function parseNumericValue(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? Math.max(0, val) : 0;
    const cleaned = String(val ?? '').replace(/[₹,\s]/g, '').trim();
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? Math.max(0, num) : 0;
}

function getCurrentLang() {
    const langSelect = document.getElementById('language-select');
    const saved = langSelect?.value || localStorage.getItem('seeLang') || 'en';
    return TRANSLATIONS[saved] ? saved : 'en';
}

function t(key) {
    const lang = getCurrentLang();
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
}

function sortAlphabeticallyByName(list, nameField = 'name') {
    return [...(Array.isArray(list) ? list : [])].sort((a, b) => {
        const nameA = String(a?.[nameField] || '').trim();
        const nameB = String(b?.[nameField] || '').trim();
        return nameA.localeCompare(nameB, undefined, { sensitivity: 'base' });
    });
}

function getSearchQueryValue() {
    return (
        document.getElementById('employee-search')?.value ||
        document.getElementById('searchInput')?.value ||
        ''
    )
        .trim()
        .toLowerCase();
}

function matchesSearchQuery(nameVal, query) {
    if (!query) return true;
    return String(nameVal || '').toLowerCase().includes(query);
}

function handleSearchInput() {
    renderEmployeeLedgerTable(rawEmployeesList);
    filterAndRenderHistory();
}

function getCurrentTimeHHMMSS() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function getTodayISO() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function formatDateOnly(rawDate) {
    const str = String(rawDate ?? '').trim();
    if (!str || str === '0' || str.includes('#') || str === '-') return getTodayISO();

    const isoMatch = str.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];

    const dmyMatch = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (dmyMatch) {
        const day = dmyMatch[1].padStart(2, '0');
        const month = dmyMatch[2].padStart(2, '0');
        const year = dmyMatch[3];
        return `${year}-${month}-${day}`;
    }

    const parsed = new Date(str);
    if (!Number.isNaN(parsed.getTime())) {
        const pad = (n) => String(n).padStart(2, '0');
        return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
    }

    return getTodayISO();
}

function resolveExportDateOnly(emp) {
    const candidates = [
        emp?.entryDate,
        emp?.ENTRY_DATE,
        emp?.lastUpdated,
        emp?.LAST_UPDATED,
        emp?.updatedAt,
        emp?.UPDATED_AT,
        emp?.createdAt,
        emp?.CREATED_AT,
        emp?.date,
        emp?.DATE
    ];

    for (const val of candidates) {
        const str = String(val ?? '').trim();
        if (!str || str === '0' || str.includes('#') || str === '-') continue;

        const isoMatch = str.match(/^(\d{4}-\d{2}-\d{2})/);
        if (isoMatch) return isoMatch[1];

        const dmyMatch = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
        if (dmyMatch) {
            return `${dmyMatch[3]}-${dmyMatch[2].padStart(2, '0')}-${dmyMatch[1].padStart(2, '0')}`;
        }

        const parsed = new Date(str);
        if (!Number.isNaN(parsed.getTime())) {
            const pad = (n) => String(n).padStart(2, '0');
            return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
        }
    }

    return getTodayISO();
}

function formatDateTimeDisplay(rawDateTime) {
    const str = String(rawDateTime ?? '').trim();
    if (!str || str === '0' || str.includes('#')) return `${getTodayISO()} ${getCurrentTimeHHMMSS()}`;

    const fullIsoMatch = str.match(/^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2}(?::\d{2})?)/);
    if (fullIsoMatch) {
        const timeStr = fullIsoMatch[2].length === 5 ? `${fullIsoMatch[2]}:00` : fullIsoMatch[2];
        return `${fullIsoMatch[1]} ${timeStr}`;
    }

    const dateOnlyMatch = str.match(/^(\d{4}-\d{2}-\d{2})$/);
    if (dateOnlyMatch) {
        return `${dateOnlyMatch[1]} 00:00:00`;
    }

    return str;
}

function formatReadableDateForEmail(dateInputVal) {
    const cleanDate = formatDateOnly(dateInputVal || getTodayISO());
    const parts = cleanDate.split('-');
    if (parts.length !== 3) return cleanDate;
    const [year, month, day] = parts;
    const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
    if (Number.isNaN(dateObj.getTime())) return cleanDate;

    const monthName = dateObj.toLocaleString('en-US', { month: 'long' });
    return `${day} ${monthName} ${year} (${cleanDate})`;
}

function formatMonthYearForEmail(dateInputVal) {
    const cleanDate = formatDateOnly(dateInputVal || getTodayISO());
    const parts = cleanDate.split('-');
    if (parts.length !== 3) return cleanDate;
    const [year, month] = parts;
    const dateObj = new Date(Number(year), Number(month) - 1, 1);
    if (Number.isNaN(dateObj.getTime())) return cleanDate;

    const monthName = dateObj.toLocaleString('en-US', { month: 'long' });
    return `${monthName} ${year}`;
}

function getCombinedEntryDateTime() {
    const dateVal = formatDateOnly(document.getElementById('entryDate')?.value || getTodayISO());
    return `${dateVal} ${getCurrentTimeHHMMSS()}`;
}

function updateLiveEntryDateTimePreview() {
    const badge = document.getElementById('live-entry-datetime-preview');
    if (badge) {
        badge.textContent = getCombinedEntryDateTime();
    }
}

function updateStoredEmployeesCount(employees = rawEmployeesList) {
    const countEl = document.getElementById('storedEmployeesCount');
    if (!countEl) return;
    const total = Array.isArray(employees) ? employees.length : 0;
    countEl.textContent = String(total);
}

function applyAuthCardHeadings() {
    const map = [
        { containerId: 'login-container', suffix: 'Login' },
        { containerId: 'register-container', suffix: 'Register' },
        { containerId: 'forgot-container', suffix: 'Reset Password' }
    ];

    map.forEach(({ containerId, suffix }) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        const headingEl = container.querySelector('h1, h2, .brand-title, .auth-title');
        if (!headingEl) return;

        const baseTitle = 'STANDARD ENGINEERING ENTERPRISES';
        headingEl.dataset.baseTitle = baseTitle;
        headingEl.innerHTML = `${escapeHtml(baseTitle)}<span class="auth-heading-sub">${escapeHtml(suffix)}</span>`;
    });
}

function alignForgotPasswordRight() {
    const loginContainer = document.getElementById('login-container');
    if (!loginContainer) return;

    const forgotLink =
        loginContainer.querySelector('#go-to-forgot-btn') ||
        Array.from(loginContainer.querySelectorAll('a, button[type="button"]')).find((el) =>
            /forgot\s*password/i.test(String(el.textContent || '').trim())
        );
    if (!forgotLink) return;

    let row = forgotLink.closest('.forgot-row, .form-extra-link');
    if (!row) {
        row = document.createElement('div');
        row.className = 'forgot-row';
        forgotLink.parentElement?.insertBefore(row, forgotLink);
        row.appendChild(forgotLink);
    }

    row.style.display = 'flex';
    row.style.justifyContent = 'flex-end';
    row.style.alignItems = 'center';
    row.style.margin = '6px 0 18px';
    row.style.width = '100%';

    forgotLink.style.fontSize = '12.5px';
    forgotLink.style.fontWeight = '600';
    forgotLink.style.marginLeft = 'auto';

    const submitBtn = loginContainer.querySelector('button[type="submit"]');
    if (submitBtn && row.nextElementSibling !== submitBtn) {
        submitBtn.parentElement?.insertBefore(row, submitBtn);
    }
}

function arrangeEmployeeDetailsFields() {
    const form = document.getElementById('advance-form');
    if (!form) return;

    const grid = form.querySelector('.entry-grid') || form;
    const findField = (inputIds, labelMatchRegex) => {
        for (const id of inputIds) {
            const inp = document.getElementById(id);
            if (inp) {
                const wrapper = inp.closest('.form-field, .form-group, .input-group') || inp.parentElement;
                if (wrapper && wrapper !== form && wrapper !== grid) return wrapper;
            }
        }
        const candidates = Array.from(form.querySelectorAll('.form-field, .form-group, .input-group'));
        return candidates.find((el) => labelMatchRegex.test(String(el.textContent || ''))) || null;
    };

    const empIdField = findField(['empId', 'employeeId'], /employee\s*id|ஊழியர்\s*எண்|कर्मचारी\s*आईडी/i);
    const empNameField = findField(['empName', 'employeeName'], /employee\s*name|ஊழியர்\s*பெயர்|कर्मचारी\s*का\s*नाम/i);
    const emailField = findField(['empPhone', 'empEmail', 'emailAddress'], /email\s*address/i);
    const advanceField = findField(['advanceAmount', 'advanceAmt'], /advance\s*amount|முன்பணத்\s*தொகை|अग्रिम\s*राशि/i);
    const deductField = findField(['deductedAmount', 'deductedAmt'], /deducted\s*amount|பிடித்தத்\s*தொகை|कटी\s*हुई\s*राशि/i);
    const dateField = findField(['entryDate', 'selectDate'], /select\s*date|தேதி|तारीख/i);

    const orderedFields = [empIdField, empNameField, emailField, advanceField, deductField, dateField].filter(Boolean);
    if (orderedFields.length === 6) {
        grid.classList.add('ordered-entry-grid');
        orderedFields.forEach((fieldEl) => {
            grid.appendChild(fieldEl);
        });
    }

    const submitBtn =
        form.querySelector('button[type="submit"]') ||
        Array.from(form.querySelectorAll('button')).find((b) => /submit|சமர்ப்பிக்கவும்|सबमिट/i.test(b.textContent || ''));
    if (submitBtn) {
        let submitRow = submitBtn.closest('.submit-action-row');
        if (!submitRow) {
            submitRow = document.createElement('div');
            submitRow.className = 'submit-action-row';
            form.appendChild(submitRow);
        }
        submitRow.appendChild(submitBtn);
    }
}

function getActiveDisplayUsername() {
    if (currentUsername && String(currentUsername).trim()) {
        return String(currentUsername).trim();
    }
    const savedUsername = String(localStorage.getItem('seeUsername') || '').trim();
    if (savedUsername) {
        currentUsername = savedUsername;
        return savedUsername;
    }
    return '';
}

function syncDropdownOptionsVisibility() {
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
        const optionLabels = {
            en: 'English',
            ta: 'தமிழ்',
            hi: 'हिन्दी'
        };
        Array.from(langSelect.options).forEach((opt) => {
            if (optionLabels[opt.value]) {
                opt.textContent = optionLabels[opt.value];
            }
        });
    }

    const isDark = document.body.classList.contains('dark-mode');
    document.querySelectorAll('select').forEach((sel) => {
        sel.style.colorScheme = isDark ? 'dark' : 'light';
    });
}

function applyLanguage(langCode) {
    const validLang = TRANSLATIONS[langCode] ? langCode : 'en';
    localStorage.setItem('seeLang', validLang);

    const langSelect = document.getElementById('language-select');
    if (langSelect && langSelect.value !== validLang) {
        langSelect.value = validLang;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && TRANSLATIONS[validLang][key]) {
            el.textContent = TRANSLATIONS[validLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key && TRANSLATIONS[validLang][key]) {
            el.setAttribute('placeholder', TRANSLATIONS[validLang][key]);
        }
    });

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const isDark = document.body.classList.contains('dark-mode');
        themeBtn.textContent = isDark ? t('lightMode') : t('darkMode');
    }

    const roleDisplay = document.getElementById('roleDisplay');
    if (roleDisplay) {
        const displayUser = getActiveDisplayUsername() || currentAccountEmail;
        roleDisplay.textContent = displayUser
            ? `${t('loggedInPrefix')} ${String(displayUser).toUpperCase()}`
            : '';
    }

    syncLedgerRemarkHeader();
    populateEmployeeDropdown(rawEmployeesList);
    renderEmployeeLedgerTable(rawEmployeesList);
    filterAndRenderHistory();
    applyAuthCardHeadings();
    alignForgotPasswordRight();
    arrangeEmployeeDetailsFields();
    syncDropdownOptionsVisibility();
}

function syncLedgerRemarkHeader() {
    const table = document.getElementById('records-body')?.closest('table');
    const headerRow = table?.querySelector('thead tr');
    if (!headerRow) return;

    let remarkTh = headerRow.querySelector('th[data-remark-col="true"]');
    const actionTh = Array.from(headerRow.children).find((th) =>
        /action|செயல்|कार्रवाई/i.test(String(th.textContent || '').trim())
    );

    if (!remarkTh) {
        remarkTh = document.createElement('th');
        remarkTh.setAttribute('data-remark-col', 'true');
        if (actionTh) {
            headerRow.insertBefore(remarkTh, actionTh);
        } else {
            headerRow.appendChild(remarkTh);
        }
    }
    remarkTh.textContent = t('colRemark');
}

function getEmployeeRemark(emp) {
    const raw =
        emp?.remark ??
        emp?.REMARK ??
        emp?.reasonNote ??
        emp?.note ??
        '';
    return String(raw || '').trim();
}

function getRemarksStorageKey() {
    const acct = getStoredAccountEmail() || 'default';
    return `see_emp_remarks_v1_${acct}`;
}

function readLocalRemarksMap() {
    try {
        const raw = localStorage.getItem(getRemarksStorageKey());
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
        return {};
    }
}

function saveLocalRemark(empId, remarkText) {
    if (!empId) return;
    try {
        const map = readLocalRemarksMap();
        const key = String(empId);
        if (remarkText && String(remarkText).trim()) {
            map[key] = String(remarkText).trim();
        } else {
            delete map[key];
        }
        localStorage.setItem(getRemarksStorageKey(), JSON.stringify(map));
    } catch (_) {}
}

function getEffectiveEmployeeRemark(emp) {
    const serverRemark = getEmployeeRemark(emp);
    if (serverRemark) return serverRemark;
    const localMap = readLocalRemarksMap();
    return String(localMap[String(emp?.id || '')] || '').trim();
}

function getEmployeeEntryDateOnly(emp) {
    const candidate =
        emp?.lastUpdated ??
        emp?.LAST_UPDATED ??
        emp?.entryDate ??
        emp?.ENTRY_DATE ??
        emp?.createdAt ??
        emp?.CREATED_AT ??
        '';

    const str = String(candidate || '').trim();
    if (!str || str === '0' || str.includes('#')) {
        return getTodayISO();
    }
    return formatDateOnly(str);
}

function getStoredAccountEmail() {
    if (currentAccountEmail) return String(currentAccountEmail).trim().toLowerCase();
    const saved = String(localStorage.getItem('seeAccountEmail') || localStorage.getItem('seeUserId') || '').trim().toLowerCase();
    currentAccountEmail = saved;
    return saved;
}

function getHistoryStorageKey() {
    const acct = getStoredAccountEmail() || 'default';
    return `see_txn_history_v1_${acct}`;
}

function getDeletedHistoryIdsKey() {
    const acct = getStoredAccountEmail() || 'default';
    return `see_txn_deleted_ids_v1_${acct}`;
}

function readDeletedHistoryIds() {
    try {
        const raw = localStorage.getItem(getDeletedHistoryIdsKey());
        const parsed = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
    } catch (_) {
        return new Set();
    }
}

function addDeletedHistoryId(txnId) {
    try {
        const set = readDeletedHistoryIds();
        set.add(String(txnId));
        localStorage.setItem(getDeletedHistoryIdsKey(), JSON.stringify(Array.from(set)));
    } catch (_) {}
}

function readLocalHistoryRecords() {
    try {
        const raw = localStorage.getItem(getHistoryStorageKey());
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function writeLocalHistoryRecords(records) {
    try {
        localStorage.setItem(getHistoryStorageKey(), JSON.stringify(records));
    } catch (_) {}
}

function normalizeHistoryItem(item, fallbackIndex = 0) {
    const txnId =
        item?.transactionId ??
        item?.id ??
        item?.txnId ??
        `txn_${Date.now()}_${fallbackIndex}`;
    const typeUpper = String(item?.type || '').toUpperCase() === 'DEDUCTION' ? 'DEDUCTION' : 'ADVANCE';
    return {
        transactionId: txnId,
        employeeId: String(item?.employeeId ?? item?.empId ?? ''),
        employeeName: String(item?.employeeName ?? item?.empName ?? item?.name ?? '').trim(),
        type: typeUpper,
        amount: parseNumericValue(item?.amount),
        createdAt: formatDateTimeDisplay(item?.createdAt || item?.entryDate || getCombinedEntryDateTime())
    };
}

function appendTransactionHistoryRecord({ employeeId, employeeName, type, amount, createdAt }) {
    const amt = parseNumericValue(amount);
    if (amt <= 0) return;

    const newItem = normalizeHistoryItem({
        transactionId: `txn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        employeeId,
        employeeName,
        type,
        amount: amt,
        createdAt: createdAt || getCombinedEntryDateTime()
    });

    const existing = readLocalHistoryRecords();
    const updated = [newItem, ...existing];
    writeLocalHistoryRecords(updated);

    const merged = mergeHistoryWithLocal(rawReportHistory);
    rawReportHistory = sortAlphabeticallyByName(merged, 'employeeName');
    filterAndRenderHistory();
}

function mergeHistoryWithLocal(apiHistory) {
    const deletedIds = readDeletedHistoryIds();
    const localItems = readLocalHistoryRecords().map((r, idx) => normalizeHistoryItem(r, idx));
    const apiItems = (Array.isArray(apiHistory) ? apiHistory : []).map((r, idx) => normalizeHistoryItem(r, idx));

    const mapById = new Map();
    [...localItems, ...apiItems].forEach((item) => {
        const key = String(item.transactionId);
        if (!deletedIds.has(key) && !mapById.has(key)) {
            mapById.set(key, item);
        }
    });

    return Array.from(mapById.values());
}

function setStoredSession(userId, username, email = '') {
    const parsed = parseContactInput(email || userId);
    const cleanAccountKey = parsed.canonical || String(email || userId || '').trim().toLowerCase();
    const cleanUsername = String(username || '').trim();

    currentAccountEmail = cleanAccountKey;
    currentUserId = cleanAccountKey || (userId ? String(userId) : '');
    currentUsername = cleanUsername;

    if (cleanAccountKey) {
        localStorage.setItem('seeAccountEmail', cleanAccountKey);
        localStorage.setItem('seeUserId', cleanAccountKey);
    } else {
        localStorage.removeItem('seeAccountEmail');
        localStorage.removeItem('seeUserId');
    }

    if (cleanUsername) {
        localStorage.setItem('seeUsername', cleanUsername);
    } else {
        localStorage.removeItem('seeUsername');
    }
}

function clearAccountDashboardData() {
    rawEmployeesList = [];
    rawReportHistory = [];
    updateStoredEmployeesCount([]);
    const tbody = document.getElementById('records-body');
    if (tbody) tbody.innerHTML = '';
    const histBody = document.getElementById('historyTableBody');
    if (histBody) histBody.innerHTML = '';
}

function buildAuthHeaders(extraHeaders = {}) {
    const headers = { ...extraHeaders };
    const acctEmail = getStoredAccountEmail();
    if (acctEmail) {
        headers['x-user-email'] = acctEmail;
        headers['x-user-id'] = acctEmail;
    }
    return headers;
}

async function apiFetch(url, options = {}) {
    const mergedHeaders = buildAuthHeaders(options.headers || {});
    return fetch(url, {
        ...options,
        headers: mergedHeaders
    });
}

function getEmployeeEmail(emp) {
    const raw = String(emp?.email || emp?.emailAddress || '').trim();
    if (isValidEmailAddress(raw)) return raw;
    const contactRaw = String(emp?.phone || emp?.contact || '').trim();
    return isValidEmailAddress(contactRaw) ? contactRaw : '';
}

function getEmployeePhone(emp) {
    const raw = String(emp?.phone || emp?.contact || '').trim();
    return isValidPhoneNumber(raw) ? normalizePhoneNumber(raw) : '';
}

function getEmployeeContactDisplay(emp) {
    return getEmployeePhone(emp) || getEmployeeEmail(emp) || '';
}

function buildEmployeeEmailPayload({
    empName,
    email,
    phone = '',
    advanceAmt = 0,
    deductedAmt = 0,
    balanceAmt = null,
    notDeductedRequested = false,
    reasonNote = '',
    entryDate = ''
}) {
    const cleanEmail = String(email || '').trim();
    const cleanPhone = String(phone || '').trim();
    const safeName = String(empName || 'Employee').trim();
    const adv = parseNumericValue(advanceAmt);
    const ded = parseNumericValue(deductedAmt);
    const cleanReason = String(reasonNote || '').trim();
    const formattedDate = formatReadableDateForEmail(entryDate);
    const monthYearLabel = formatMonthYearForEmail(entryDate);

    const bal =
        balanceAmt !== null && Number.isFinite(Number(balanceAmt))
            ? Math.max(0, Number(balanceAmt))
            : Math.max(0, adv - ded);

    let eventType = 'update';
    let message = '';

    if (notDeductedRequested) {
        eventType = 'not_deducted_this_month';
        const reasonPart = cleanReason ? ` (${cleanReason})` : '';
        message = `${COMPANY_NAME}: Hello ${safeName}, for ${monthYearLabel} (on ${formattedDate}), as requested your amount is not deducted this month${reasonPart}. Current Balance: Rs.${bal.toFixed(2)}.`;
    } else {
        const parts = [];
        if (adv > 0) {
            parts.push(`Advance added: Rs.${adv.toFixed(2)}`);
            eventType = 'advance';
        }
        if (ded > 0) {
            parts.push(`Deduction made: Rs.${ded.toFixed(2)}`);
            eventType = eventType === 'advance' ? 'advance_and_deduction' : 'deduction';
        }
        if (cleanReason) {
            parts.push(`Remark: ${cleanReason}`);
        }
        parts.push(`Remaining Balance: Rs.${bal.toFixed(2)}`);

        message = `${COMPANY_NAME}: Hello ${safeName}, for ${monthYearLabel} (on ${formattedDate}), ${parts.join(', ')}.`;
    }

    return {
        channel: cleanPhone ? 'sms_and_email' : 'email',
        eventType,
        companyName: COMPANY_NAME,
        to: cleanEmail || cleanPhone,
        email: cleanEmail,
        phone: cleanPhone,
        contact: cleanPhone || cleanEmail,
        employeeName: safeName,
        advanceAmount: adv,
        deductedAmount: ded,
        balanceAmount: bal,
        notDeductedRequested: Boolean(notDeductedRequested),
        reasonNote: cleanReason,
        remark: cleanReason,
        entryDate: formatDateOnly(entryDate || getTodayISO()),
        monthYear: monthYearLabel,
        formattedDate,
        message
    };
}

async function sendEmployeeEmailNotification(payload) {
    const hasEmail = Boolean(payload && isValidEmailAddress(payload.email || payload.to));
    const hasPhone = Boolean(payload && isValidPhoneNumber(payload.phone || payload.contact));

    if (!hasEmail && !hasPhone) {
        return { success: false, skipped: true, message: 'Missing or invalid contact' };
    }

    try {
        const res = await apiFetch('/api/notifications/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        return await res.json().catch(() => ({}));
    } catch (err) {
        console.error('Error sending notification:', err);
        return { success: false, message: err.message };
    }
}

function closeImportSummaryBanner() {
    document.getElementById('csv-import-summary-banner')?.classList.add('hidden');
}

function showImportSummaryBanner(fileName, rows) {
    const banner = document.getElementById('csv-import-summary-banner');
    const textEl = document.getElementById('csv-import-summary-text');
    if (!banner || !textEl) return;

    const previewItems = rows
        .slice(0, 10)
        .map((r) => {
            const adv = parseNumericValue(r.totalAdvance).toFixed(2);
            const ded = parseNumericValue(r.totalDeducted).toFixed(2);
            const dt = escapeHtml(formatDateTimeDisplay(r.lastUpdated || ''));
            return `<li><strong>${escapeHtml(r.name)}</strong> (${escapeHtml(r.id)}) — Advance: ₹${adv}, Deducted: ₹${ded}, Date: ${dt}</li>`;
        })
        .join('');

    const extraNote = rows.length > 10 ? `<li><em>...and ${rows.length - 10} more record(s)</em></li>` : '';

    textEl.innerHTML = `
        <div><strong>Imported "${escapeHtml(fileName)}" (${rows.length} record(s) shown in table below):</strong></div>
        <ul class="import-summary-list">${previewItems}${extraNote}</ul>
    `;
    banner.classList.remove('hidden');
}

function clearPageTurnClasses(el) {
    if (!el) return;
    el.classList.remove(
        'page-turn-out-register',
        'page-turn-in-register',
        'page-turn-out-login',
        'page-turn-in-login'
    );
}

function resetRegisterStages() {
    pendingRegUsername = '';
    pendingRegContact = '';
    if (regOtpInterval) {
        clearInterval(regOtpInterval);
        regOtpInterval = null;
    }

    const uEl = document.getElementById('reg-username');
    const cEl = document.getElementById('reg-contact');
    const oEl = document.getElementById('reg-otp-input');
    const p1El = document.getElementById('reg-new-password');
    const p2El = document.getElementById('reg-reenter-password');

    if (uEl) uEl.value = '';
    if (cEl) cEl.value = '';
    if (oEl) oEl.value = '';
    if (p1El) p1El.value = '';
    if (p2El) p2El.value = '';

    ['reg-stage1-error', 'reg-stage2-error', 'reg-stage2-status', 'reg-stage3-error'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = '';
            el.style.display = 'none';
        }
    });

    const banner = document.getElementById('reg-otp-dispatch-banner');
    if (banner) {
        banner.textContent = '';
        banner.classList.add('hidden');
    }

    setRegisterStage(1);
}

function resetForgotSections(keepContact = false) {
    verifiedForgotContact = '';
    if (forgotOtpInterval) {
        clearInterval(forgotOtpInterval);
        forgotOtpInterval = null;
    }

    if (!keepContact) {
        const contactInput = document.getElementById('forgot-contact');
        if (contactInput) contactInput.value = '';
    }

    const otpInput = document.getElementById('forgot-otp-input');
    const newPassInput = document.getElementById('forgot-new-password');
    const confirmPassInput = document.getElementById('forgot-reenter-password');
    const timerEl = document.getElementById('forgot-otp-timer');
    const resendEl = document.getElementById('forgot-resend-otp-link');
    const bannerEl = document.getElementById('forgot-otp-banner');
    const sec1El = document.getElementById('forgot-section-1');
    const sec2El = document.getElementById('forgot-password-form');

    if (otpInput) otpInput.value = '';
    if (newPassInput) newPassInput.value = '';
    if (confirmPassInput) confirmPassInput.value = '';
    if (timerEl) timerEl.textContent = '01:00';
    if (resendEl) {
        resendEl.classList.add('disabled-link');
        resendEl.setAttribute('aria-disabled', 'true');
    }
    if (bannerEl) {
        bannerEl.textContent = '';
        bannerEl.classList.add('hidden');
    }

    ['forgot-sec1-error', 'forgot-sec1-success', 'forgot-error', 'forgot-success'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = '';
            el.style.display = 'none';
        }
    });

    if (sec1El) sec1El.classList.remove('hidden');
    if (sec2El) sec2El.classList.add('hidden');
}

function setRegisterStage(stageNum) {
    const stage1El = document.getElementById('reg-stage-1');
    const stage2El = document.getElementById('reg-stage-2');
    const stage3Form = document.getElementById('register-final-form');

    if (stage1El) stage1El.classList.toggle('hidden', stageNum !== 1);
    if (stage2El) stage2El.classList.toggle('hidden', stageNum !== 2);
    if (stage3Form) stage3Form.classList.toggle('hidden', stageNum !== 3);

    [1, 2, 3].forEach((n) => {
        const pill = document.getElementById(`reg-step-pill-${n}`);
        if (!pill) return;
        pill.classList.remove('active', 'done');
        if (n < stageNum) pill.classList.add('done');
        if (n === stageNum) pill.classList.add('active');
    });

    isStageTransitioning = false;

    setTimeout(() => {
        if (stageNum === 2) {
            document.getElementById('reg-otp-input')?.focus();
        } else if (stageNum === 3) {
            document.getElementById('reg-new-password')?.focus();
        }
        initAllPasswordToggles();
    }, 150);
}

function startOtpCountdown(seconds, timerId, resendAnchorId, onExpire) {
    const timerEl = document.getElementById(timerId);
    const resendEl = document.getElementById(resendAnchorId);

    if (timerId === 'reg-otp-timer' && regOtpInterval) clearInterval(regOtpInterval);
    if (timerId === 'forgot-otp-timer' && forgotOtpInterval) clearInterval(forgotOtpInterval);

    let remaining = seconds;
    if (resendEl) {
        resendEl.classList.add('disabled-link');
        resendEl.setAttribute('aria-disabled', 'true');
    }

    const renderTime = (sec) => {
        const mins = Math.floor(sec / 60);
        const secs = sec % 60;
        if (timerEl) {
            timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
    };

    renderTime(remaining);

    const intervalId = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
            clearInterval(intervalId);
            renderTime(0);
            if (resendEl) {
                resendEl.classList.remove('disabled-link');
                resendEl.setAttribute('aria-disabled', 'false');
            }
            if (typeof onExpire === 'function') onExpire();
            return;
        }
        renderTime(remaining);
    }, 1000);

    if (timerId === 'reg-otp-timer') regOtpInterval = intervalId;
    if (timerId === 'forgot-otp-timer') forgotOtpInterval = intervalId;
}

function showAuthView(viewName, animate = true) {
    const cards = {
        login: document.getElementById('login-container'),
        register: document.getElementById('register-container'),
        forgot: document.getElementById('forgot-container')
    };

    const incomingCard = cards[viewName] || cards.login;
    const outgoingCard = Object.values(cards).find((c) => c && !c.classList.contains('hidden')) || null;

    ['login-error', 'forgot-sec1-error', 'forgot-sec1-success', 'forgot-error', 'forgot-success'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    if (viewName === 'register') {
        resetRegisterStages();
    } else if (viewName === 'login') {
        document.getElementById('login-form')?.reset();
    } else if (viewName === 'forgot') {
        resetForgotSections(false);
    }

    applyAuthCardHeadings();
    alignForgotPasswordRight();
    initAllPasswordToggles();

    if (!animate || !incomingCard || !outgoingCard || outgoingCard === incomingCard || isAuthTransitioning) {
        Object.values(cards).forEach((c) => {
            clearPageTurnClasses(c);
            if (c) c.classList.add('hidden');
        });
        incomingCard?.classList.remove('hidden');
        return;
    }

    isAuthTransitioning = true;
    clearPageTurnClasses(incomingCard);
    clearPageTurnClasses(outgoingCard);

    const outClass = viewName === 'register' ? 'page-turn-out-register' : 'page-turn-out-login';
    const inClass = viewName === 'register' ? 'page-turn-in-register' : 'page-turn-in-login';

    outgoingCard.classList.add(outClass);

    setTimeout(() => {
        outgoingCard.classList.add('hidden');
        clearPageTurnClasses(outgoingCard);

        incomingCard.classList.remove('hidden');
        incomingCard.classList.add(inClass);

        setTimeout(() => {
            clearPageTurnClasses(incomingCard);
            isAuthTransitioning = false;
        }, 680);
    }, 520);
}

function showPage(pageId, btnElement) {
    document.querySelectorAll('.page-view').forEach((page) => {
        page.classList.add('hidden');
    });
    document.querySelectorAll('.feature-tab').forEach((btn) => {
        btn.classList.remove('active');
    });

    document.getElementById(pageId)?.classList.remove('hidden');
    if (btnElement) {
        btnElement.classList.add('active');
    } else {
        document.querySelector(`.feature-tab[onclick*="showPage('${pageId}'"]`)?.classList.add('active');
    }

    if (pageId === 'page-emp-details') {
        arrangeEmployeeDetailsFields();
        updateLiveEntryDateTimePreview();
    } else if (pageId === 'page-statement') {
        syncLedgerRemarkHeader();
        renderEmployeeLedgerTable(rawEmployeesList);
    } else if (pageId === 'page-history') {
        filterAndRenderHistory();
    }
    syncDropdownOptionsVisibility();
}

function setEyeButtonState(toggleBtn, isVisible) {
    if (!toggleBtn) return;
    toggleBtn.innerHTML = isVisible ? EYE_OPEN_SVG : EYE_CLOSED_SVG;
    toggleBtn.setAttribute('aria-label', isVisible ? 'Hide password' : 'Show password');
    toggleBtn.setAttribute('title', isVisible ? 'Hide password' : 'Show password');
    toggleBtn.classList.add('password-toggle-btn');
    toggleBtn.classList.remove('eye-left');
    toggleBtn.classList.toggle('is-open', isVisible);
    toggleBtn.style.position = 'absolute';
    toggleBtn.style.right = '12px';
    toggleBtn.style.left = 'auto';
    toggleBtn.style.top = '50%';
    toggleBtn.style.transform = 'translateY(-50%)';
}

function ensureRightCornerWrapper(toggleBtn, inputEl) {
    if (!inputEl) return;
    const parent = inputEl.parentElement;
    if (!parent) return;

    parent.classList.add('password-wrapper');
    parent.classList.remove('eye-left-wrapper');
    parent.style.position = 'relative';
    inputEl.classList.remove('has-left-eye');
    inputEl.style.paddingRight = '42px';

    if (toggleBtn && toggleBtn.parentElement !== parent) {
        parent.appendChild(toggleBtn);
    }
}

function attachPasswordToggle(toggleId, inputId) {
    const toggleBtn = document.getElementById(toggleId);
    const inputEl = document.getElementById(inputId);
    if (!inputEl) return;

    let activeBtn = toggleBtn;
    if (!activeBtn) {
        activeBtn = document.createElement('button');
        activeBtn.type = 'button';
        if (toggleId) activeBtn.id = toggleId;
    }

    ensureRightCornerWrapper(activeBtn, inputEl);
    setEyeButtonState(activeBtn, inputEl.getAttribute('type') === 'text');

    if (activeBtn.dataset.eyeBound === 'true') return;
    activeBtn.dataset.eyeBound = 'true';

    activeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const nextVisible = inputEl.getAttribute('type') === 'password';
        inputEl.setAttribute('type', nextVisible ? 'text' : 'password');
        setEyeButtonState(activeBtn, nextVisible);
    });
}

function initAllPasswordToggles() {
    const knownPairs = [
        ['toggleLoginPassword', 'login-password'],
        ['toggleRegNewPassword', 'reg-new-password'],
        ['toggleRegReenterPassword', 'reg-reenter-password'],
        ['toggleForgotNewPass', 'forgot-new-password'],
        ['toggleForgotReenterPass', 'forgot-reenter-password']
    ];

    const wiredInputs = new Set();
    knownPairs.forEach(([btnId, inpId]) => {
        attachPasswordToggle(btnId, inpId);
        const inp = document.getElementById(inpId);
        if (inp) wiredInputs.add(inp);
    });

    document.querySelectorAll('input[type="password"]').forEach((inp) => {
        if (wiredInputs.has(inp)) return;
        const parent = inp.parentElement;
        const existingBtn = parent?.querySelector('.password-toggle-btn, button[type="button"]') || null;
        if (existingBtn && !existingBtn.dataset.eyeBound) {
            existingBtn.dataset.eyeBound = 'true';
            ensureRightCornerWrapper(existingBtn, inp);
            setEyeButtonState(existingBtn, inp.getAttribute('type') === 'text');
            existingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const nextVisible = inp.getAttribute('type') === 'password';
                inp.setAttribute('type', nextVisible ? 'text' : 'password');
                setEyeButtonState(existingBtn, nextVisible);
            });
        }
    });
}

function ensureEditReasonInput() {
    let noteEl = document.getElementById('edit-reason-note');
    const editForm = document.getElementById('edit-record-form');
    if (!editForm) return null;

    if (!noteEl) {
        const wrapper = document.createElement('div');
        wrapper.id = 'edit-reason-group';
        wrapper.className = 'form-field form-group';
        wrapper.style.marginTop = '12px';

        const label = document.createElement('label');
        label.setAttribute('for', 'edit-reason-note');
        label.textContent = 'Remark';

        noteEl = document.createElement('input');
        noteEl.type = 'text';
        noteEl.id = 'edit-reason-note';
        noteEl.placeholder = 'Type remark or reason';

        wrapper.appendChild(label);
        wrapper.appendChild(noteEl);

        const submitBtn =
            editForm.querySelector('button[type="submit"]') ||
            Array.from(editForm.querySelectorAll('button')).find((b) =>
                /save|update|submit/i.test(String(b.textContent || ''))
            );

        if (submitBtn && submitBtn.parentElement) {
            submitBtn.parentElement.insertBefore(wrapper, submitBtn);
        } else {
            editForm.appendChild(wrapper);
        }
    }

    const wrap = noteEl.closest('.form-field, .form-group, .input-group') || noteEl.parentElement;
    const labelEl = wrap?.querySelector('label');
    if (labelEl) {
        labelEl.textContent = 'Remark';
        labelEl.style.fontWeight = '400';
    }

    noteEl.style.fontWeight = '400';
    noteEl.style.fontStyle = 'normal';

    return noteEl;
}

function activateNotDeductedRemarkTyping() {
    const noteEl = ensureEditReasonInput();
    if (!noteEl) return;

    const typeSelect = document.getElementById('edit-entry-type-select');
    if (typeSelect) {
        typeSelect.value = '';
        syncEditTypeFields();
    }

    const dedInput = document.getElementById('edit-deducted-amt');
    if (dedInput) dedInput.value = '';

    const currentVal = String(noteEl.value || '').trim();
    if (!/^not\s*deducted\b/i.test(currentVal)) {
        noteEl.value = currentVal ? `Not Deducted - ${currentVal}` : 'Not Deducted - ';
    }

    noteEl.style.fontWeight = '400';
    noteEl.style.fontStyle = 'normal';
    noteEl.focus();
    const endPos = noteEl.value.length;
    try {
        noteEl.setSelectionRange(endPos, endPos);
    } catch (_) {}
}

function bindNotDeductedTrigger() {
    const modal = document.getElementById('edit-record-modal');
    if (!modal || modal.dataset.notDeductedBound === 'true') return;
    modal.dataset.notDeductedBound = 'true';

    modal.addEventListener('click', (e) => {
        const trigger = e.target.closest('button, [role="button"], .not-deducted-btn, [data-action="not-deducted"]');
        if (!trigger) return;
        const txt = String(trigger.textContent || '').trim().toLowerCase();
        const attrVal = String(trigger.dataset.action || trigger.id || '').toLowerCase();
        if (txt === 'not deducted' || txt.includes('not deducted') || attrVal.includes('not-deducted')) {
            e.preventDefault();
            activateNotDeductedRemarkTyping();
        }
    });

    modal.addEventListener('change', (e) => {
        const sel = e.target.closest('select');
        if (!sel) return;
        const val = String(sel.value || '').trim().toUpperCase();
        if (val === 'NOT_DEDUCTED' || val === 'NOT DEDUCTED') {
            activateNotDeductedRemarkTyping();
        }
    });
}

function arrangeEditModalLayout() {
    const editForm = document.getElementById('edit-record-form');
    if (!editForm) return;

    bindNotDeductedTrigger();
    const reasonInput = ensureEditReasonInput();

    const nameEl = document.getElementById('edit-emp-name');
    const phoneEl = document.getElementById('edit-emp-phone');
    const typeEl = document.getElementById('edit-entry-type-select');
    const advEl = document.getElementById('edit-advance-amt');
    const dedEl = document.getElementById('edit-deducted-amt');
    const dateEl = document.getElementById('edit-entry-date');
    const legacyStatusEl = document.getElementById('edit-status-select');

    const getWrapper = (el) => {
        if (!el) return null;
        return el.closest('.form-field, .form-group, .input-group') || el.parentElement;
    };

    if (legacyStatusEl) {
        const legacyWrap = getWrapper(legacyStatusEl);
        if (legacyWrap && legacyWrap !== editForm) {
            legacyWrap.classList.add('hidden');
            legacyWrap.style.display = 'none';
        }
    }

    const orderedWrappers = [
        getWrapper(nameEl),
        getWrapper(phoneEl),
        getWrapper(typeEl),
        getWrapper(advEl),
        getWrapper(dedEl),
        getWrapper(dateEl),
        getWrapper(reasonInput)
    ].filter((el, idx, arr) => el && el !== editForm && arr.indexOf(el) === idx);

    const container =
        editForm.querySelector('.edit-grid, .modal-body') || editForm;

    orderedWrappers.forEach((wrap) => {
        container.appendChild(wrap);
    });

    const submitBtn =
        editForm.querySelector('button[type="submit"]') ||
        Array.from(editForm.querySelectorAll('button')).find((b) =>
            /save|update|submit/i.test(String(b.textContent || ''))
        );
    if (submitBtn && submitBtn.parentElement === container) {
        container.appendChild(submitBtn);
    }
}

function syncEditTypeFields() {
    const typeSelect = document.getElementById('edit-entry-type-select');
    const advGroup = document.getElementById('edit-advance-group') || document.getElementById('edit-advance-amt')?.closest('.form-field, .form-group, .input-group');
    const dedGroup = document.getElementById('edit-deducted-group') || document.getElementById('edit-deducted-amt')?.closest('.form-field, .form-group, .input-group');
    const advInput = document.getElementById('edit-advance-amt');
    const dedInput = document.getElementById('edit-deducted-amt');

    const selectedType = String(typeSelect?.value || '').trim().toUpperCase();

    if (selectedType === 'ADVANCE') {
        if (advGroup) {
            advGroup.classList.remove('hidden');
            advGroup.style.display = '';
        }
        if (dedGroup) {
            dedGroup.classList.add('hidden');
            dedGroup.style.display = 'none';
        }
        if (dedInput) dedInput.value = '';
    } else if (selectedType === 'DEDUCTION') {
        if (dedGroup) {
            dedGroup.classList.remove('hidden');
            dedGroup.style.display = '';
        }
        if (advGroup) {
            advGroup.classList.add('hidden');
            advGroup.style.display = 'none';
        }
        if (advInput) advInput.value = '';
    } else {
        if (advGroup) {
            advGroup.classList.add('hidden');
            advGroup.style.display = 'none';
        }
        if (dedGroup) {
            dedGroup.classList.add('hidden');
            dedGroup.style.display = 'none';
        }
        if (advInput) advInput.value = '';
        if (dedInput) dedInput.value = '';
    }
}

async function performLogout() {
    try {
        await apiFetch('/api/logout', { method: 'POST' });
    } catch (_) {}

    setStoredSession('', '', '');
    clearAccountDashboardData();

    const dashboardEl = document.getElementById('dashboard');
    if (dashboardEl) {
        dashboardEl.classList.add('hidden');
    }

    document.body.classList.remove('dark-mode');
    document.body.classList.add('has-auth-bg');
    syncDropdownOptionsVisibility();

    const loginEl = document.getElementById('login-container');
    const regEl = document.getElementById('register-container');
    const forgotEl = document.getElementById('forgot-container');

    if (regEl) regEl.classList.add('hidden');
    if (forgotEl) forgotEl.classList.add('hidden');
    if (loginEl) loginEl.classList.remove('hidden');

    showAuthView('login', false);
}

window.performLogout = performLogout;

document.addEventListener('click', (e) => {
    const logoutTarget = e.target.closest('#logout-btn, #logoutBtn, [data-logout="true"]');
    if (logoutTarget) {
        e.preventDefault();
        performLogout();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const loginContainer = document.getElementById('login-container');
    const registerContainer = document.getElementById('register-container');
    const forgotContainer = document.getElementById('forgot-container');
    const dashboard = document.getElementById('dashboard');
    const loginForm = document.getElementById('login-form');
    const themeToggleBtn = document.getElementById('themeToggle');
    const advanceForm = document.getElementById('advance-form');
    const editForm = document.getElementById('edit-record-form');
    const editModal = document.getElementById('edit-record-modal');
    const entryDateInput = document.getElementById('entryDate');

    applyAuthCardHeadings();
    arrangeEmployeeDetailsFields();
    arrangeEditModalLayout();
    syncEditTypeFields();
    syncLedgerRemarkHeader();
    syncDropdownOptionsVisibility();

    if (entryDateInput && !entryDateInput.value) {
        entryDateInput.value = getTodayISO();
    }
    updateLiveEntryDateTimePreview();

    if (liveClockInterval) clearInterval(liveClockInterval);
    liveClockInterval = setInterval(updateLiveEntryDateTimePreview, 1000);

    document.getElementById('language-select')?.addEventListener('change', (e) => {
        applyLanguage(e.target.value);
    });

    document.getElementById('go-to-register-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showAuthView('register', true);
    });

    document.getElementById('back-to-login-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showAuthView('login', true);
    });

    document.getElementById('go-to-forgot-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showAuthView('forgot', true);
    });

    document.getElementById('forgot-back-to-login-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showAuthView('login', true);
    });

    document.getElementById('edit-entry-type-select')?.addEventListener('change', syncEditTypeFields);
    document.getElementById('close-edit-modal-btn')?.addEventListener('click', closeEditRecordModal);
    document.getElementById('cancel-edit-modal-btn')?.addEventListener('click', closeEditRecordModal);
    editModal?.addEventListener('click', (e) => {
        if (e.target === editModal) closeEditRecordModal();
    });

    initAllPasswordToggles();
    alignForgotPasswordRight();

    themeToggleBtn?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggleBtn.textContent = isDark ? t('lightMode') : t('darkMode');
        syncDropdownOptionsVisibility();
    });

    function enterDashboard(username, userId, accountKey = '') {
        const parsed = parseContactInput(accountKey || userId);
        const cleanAccountKey = parsed.canonical || String(accountKey || userId || '').trim().toLowerCase();
        const resolvedUsername =
            String(username || '').trim() ||
            String(localStorage.getItem('seeUsername') || '').trim();

        setStoredSession(cleanAccountKey, resolvedUsername, cleanAccountKey);
        clearAccountDashboardData();

        document.body.classList.remove('has-auth-bg');
        if (loginContainer) loginContainer.classList.add('hidden');
        if (registerContainer) registerContainer.classList.add('hidden');
        if (forgotContainer) forgotContainer.classList.add('hidden');
        if (dashboard) dashboard.classList.remove('hidden');

        applyLanguage(getCurrentLang());
        arrangeEmployeeDetailsFields();
        arrangeEditModalLayout();
        syncLedgerRemarkHeader();

        if (entryDateInput && !entryDateInput.value) {
            entryDateInput.value = getTodayISO();
        }
        updateLiveEntryDateTimePreview();

        showPage('page-emp-details');
        fetchEmployeesAndHistory();
    }

    // CREATE ACCOUNT: STEP 1 (USERNAME + EMAIL OR PHONE -> SEND OTP) -> STEP 2 (OTP) -> STEP 3 (NEW & RE-ENTER PASSWORD)
    const regConfirmBtn = document.getElementById('reg-confirm-contact-btn');
    const regStage1Err = document.getElementById('reg-stage1-error');

    async function sendRegistrationOtp(username, contactInfo) {
        const res = await fetch('/api/otp/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username,
                contact: contactInfo.canonical,
                email: contactInfo.email || undefined,
                phone: contactInfo.phone || undefined,
                purpose: 'register'
            })
        });
        return res.json();
    }

    regConfirmBtn?.addEventListener('click', async () => {
        const username = document.getElementById('reg-username').value.trim();
        const rawContact = document.getElementById('reg-contact').value.trim();
        const contactInfo = parseContactInput(rawContact);

        regStage1Err.style.display = 'none';
        regStage1Err.textContent = '';

        if (username.length < 3) {
            regStage1Err.textContent = 'Username must be at least 3 characters.';
            regStage1Err.style.display = 'block';
            return;
        }
        if (!contactInfo.valid) {
            regStage1Err.textContent = 'Please enter a valid Email Address or Phone Number.';
            regStage1Err.style.display = 'block';
            return;
        }

        regConfirmBtn.disabled = true;
        regConfirmBtn.textContent = 'Sending OTP...';

        try {
            const data = await sendRegistrationOtp(username, contactInfo);
            if (!data.success) {
                regStage1Err.textContent = data.message || 'Unable to send OTP';
                regStage1Err.style.display = 'block';
                return;
            }

            pendingRegUsername = username;
            pendingRegContact = contactInfo.canonical;
            localStorage.setItem('seeUsername', username);

            setRegisterStage(2);

            const banner = document.getElementById('reg-otp-dispatch-banner');
            if (banner) {
                banner.textContent = data.message || `OTP sent to ${contactInfo.canonical}. Enter OTP below.`;
                banner.classList.remove('hidden');
            }

            startOtpCountdown(data.expiresInSeconds || 60, 'reg-otp-timer', 'reg-resend-otp-link', () => {
                const st2Err = document.getElementById('reg-stage2-error');
                if (st2Err) {
                    st2Err.textContent = 'Code expired after 1 minute. Click Resend for a new code.';
                    st2Err.style.display = 'block';
                }
            });
        } catch (err) {
            console.error(err);
            regStage1Err.textContent = 'Server error while sending OTP.';
            regStage1Err.style.display = 'block';
        } finally {
            regConfirmBtn.disabled = false;
            regConfirmBtn.textContent = 'Confirm';
        }
    });

    const regOtpInput = document.getElementById('reg-otp-input');
    const regResendLink = document.getElementById('reg-resend-otp-link');
    const regStage2Err = document.getElementById('reg-stage2-error');
    const regStage2Status = document.getElementById('reg-stage2-status');
    let isVerifyingRegOtp = false;

    async function verifyRegistrationOtpCode(code) {
        if (isVerifyingRegOtp || !pendingRegContact) return;
        isVerifyingRegOtp = true;
        regStage2Err.style.display = 'none';
        regStage2Status.style.display = 'none';

        const contactInfo = parseContactInput(pendingRegContact);

        try {
            const res = await fetch('/api/otp/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    otp: code,
                    purpose: 'register'
                })
            });
            const data = await res.json();

            if (!data.success) {
                regStage2Err.textContent = data.message || 'Invalid code';
                regStage2Err.style.display = 'block';
                return;
            }

            if (regOtpInterval) {
                clearInterval(regOtpInterval);
                regOtpInterval = null;
            }

            regStage2Status.textContent = 'OTP Verified! Enter New Password and Re-Enter Password.';
            regStage2Status.style.display = 'block';

            setTimeout(() => setRegisterStage(3), 250);
        } catch (err) {
            console.error(err);
            regStage2Err.textContent = 'Error verifying code.';
            regStage2Err.style.display = 'block';
        } finally {
            isVerifyingRegOtp = false;
        }
    }

    regOtpInput?.addEventListener('input', () => {
        regOtpInput.value = regOtpInput.value.replace(/\D/g, '').slice(0, 6);
        regStage2Err.style.display = 'none';
        if (regOtpInput.value.length === 6) {
            verifyRegistrationOtpCode(regOtpInput.value);
        }
    });

    regResendLink?.addEventListener('click', async (e) => {
        e.preventDefault();
        if (regResendLink.classList.contains('disabled-link') || !pendingRegContact) return;

        regStage2Err.style.display = 'none';
        regStage2Status.style.display = 'none';
        regOtpInput.value = '';

        const contactInfo = parseContactInput(pendingRegContact);

        try {
            const data = await sendRegistrationOtp(pendingRegUsername, contactInfo);
            if (!data.success) {
                regStage2Err.textContent = data.message || 'Failed to resend code';
                regStage2Err.style.display = 'block';
                return;
            }

            const banner = document.getElementById('reg-otp-dispatch-banner');
            if (banner) {
                banner.textContent = data.message || `New OTP sent to ${contactInfo.canonical}`;
                banner.classList.remove('hidden');
            }

            regStage2Status.textContent = 'A new 6-digit code has been sent.';
            regStage2Status.style.display = 'block';

            startOtpCountdown(data.expiresInSeconds || 60, 'reg-otp-timer', 'reg-resend-otp-link', () => {
                regStage2Err.textContent = 'Code expired after 1 minute. Click Resend for a new code.';
                regStage2Err.style.display = 'block';
            });
        } catch (err) {
            console.error(err);
            regStage2Err.textContent = 'Server error while resending code.';
            regStage2Err.style.display = 'block';
        }
    });

    const registerFinalForm = document.getElementById('register-final-form');
    const regStage3Err = document.getElementById('reg-stage3-error');
    const regSuccessModal = document.getElementById('reg-success-modal');
    const regModalOkBtn = document.getElementById('reg-modal-ok-btn');

    registerFinalForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newPass = document.getElementById('reg-new-password').value;
        const reenterPass = document.getElementById('reg-reenter-password').value;

        regStage3Err.style.display = 'none';

        if (newPass.length < 4) {
            regStage3Err.textContent = 'Password must be at least 4 characters.';
            regStage3Err.style.display = 'block';
            return;
        }
        if (newPass !== reenterPass) {
            regStage3Err.textContent = 'New Password and Re-Enter Password do not match.';
            regStage3Err.style.display = 'block';
            return;
        }

        const contactInfo = parseContactInput(pendingRegContact);

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: pendingRegUsername,
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    password: newPass
                })
            });
            const data = await res.json();

            if (!data.success) {
                regStage3Err.textContent = data.message || 'Registration failed';
                regStage3Err.style.display = 'block';
                return;
            }

            if (pendingRegUsername) {
                localStorage.setItem('seeUsername', pendingRegUsername);
            }

            regSuccessModal?.classList.remove('hidden');
        } catch (err) {
            console.error(err);
            regStage3Err.textContent = 'Server error during registration.';
            regStage3Err.style.display = 'block';
        }
    });

    regModalOkBtn?.addEventListener('click', () => {
        regSuccessModal?.classList.add('hidden');
        showAuthView('login', true);
    });

    // FORGOT PASSWORD: EMAIL OR PHONE -> SEND OTP -> OTP VERIFY -> NEW & RE-ENTER PASSWORD
    const forgotSendOtpBtn = document.getElementById('forgot-send-otp-btn');
    const forgotOtpInput = document.getElementById('forgot-otp-input');
    const forgotChangeContactBtn = document.getElementById('forgot-change-contact-btn');
    const forgotResendLink = document.getElementById('forgot-resend-otp-link');
    const forgotForm = document.getElementById('forgot-password-form');
    const forgotSec1Err = document.getElementById('forgot-sec1-error');
    const forgotSec1Success = document.getElementById('forgot-sec1-success');
    const forgotErr = document.getElementById('forgot-error');
    const forgotSuccess = document.getElementById('forgot-success');
    let isVerifyingForgotOtp = false;

    async function triggerForgotOtp() {
        const rawContact = document.getElementById('forgot-contact').value.trim();
        const contactInfo = parseContactInput(rawContact);

        forgotSec1Err.style.display = 'none';
        forgotSec1Success.style.display = 'none';
        verifiedForgotContact = '';

        if (!contactInfo.valid) {
            forgotSec1Err.textContent = 'Please enter a valid Email Address or Phone Number.';
            forgotSec1Err.style.display = 'block';
            return;
        }

        forgotSendOtpBtn.disabled = true;
        forgotSendOtpBtn.textContent = 'Sending...';

        try {
            const res = await fetch('/api/otp/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    purpose: 'reset'
                })
            });
            const data = await res.json();

            if (!data.success) {
                forgotSec1Err.textContent = data.message || 'Unable to send OTP';
                forgotSec1Err.style.display = 'block';
                return;
            }

            const banner = document.getElementById('forgot-otp-banner');
            if (banner) {
                banner.textContent = data.message || `Verification code sent to ${contactInfo.canonical}`;
                banner.classList.remove('hidden');
            }

            forgotSec1Success.textContent = 'Code sent. Enter OTP below (valid for 1 minute).';
            forgotSec1Success.style.display = 'block';

            if (forgotOtpInput) {
                forgotOtpInput.value = '';
                forgotOtpInput.focus();
            }

            startOtpCountdown(data.expiresInSeconds || 60, 'forgot-otp-timer', 'forgot-resend-otp-link', () => {
                forgotSec1Err.textContent = 'Code expired after 1 minute. Click Resend for a new code.';
                forgotSec1Err.style.display = 'block';
            });
        } catch (err) {
            console.error(err);
            forgotSec1Err.textContent = 'Error sending OTP.';
            forgotSec1Err.style.display = 'block';
        } finally {
            forgotSendOtpBtn.disabled = false;
            forgotSendOtpBtn.textContent = 'Send OTP';
        }
    }

    async function verifyForgotOtpCode(code) {
        const rawContact = document.getElementById('forgot-contact').value.trim();
        const contactInfo = parseContactInput(rawContact);

        if (isVerifyingForgotOtp) return;

        forgotSec1Err.style.display = 'none';
        forgotSec1Success.style.display = 'none';

        if (!contactInfo.valid) {
            forgotSec1Err.textContent = 'Please enter your Email Address or Phone Number first.';
            forgotSec1Err.style.display = 'block';
            return;
        }

        isVerifyingForgotOtp = true;
        forgotSec1Success.textContent = 'Verifying code...';
        forgotSec1Success.style.display = 'block';

        try {
            const verifyRes = await fetch('/api/otp/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    otp: code,
                    purpose: 'reset'
                })
            });
            const verifyData = await verifyRes.json();

            if (!verifyData.success) {
                forgotSec1Success.style.display = 'none';
                forgotSec1Err.textContent = verifyData.message || 'Invalid 6-digit code';
                forgotSec1Err.style.display = 'block';
                return;
            }

            if (forgotOtpInterval) {
                clearInterval(forgotOtpInterval);
                forgotOtpInterval = null;
            }

            verifiedForgotContact = contactInfo.canonical;
            forgotSec1Success.textContent = 'Verified! Moving to New Password...';
            forgotSec1Success.style.display = 'block';

            setTimeout(() => {
                document.getElementById('forgot-section-1')?.classList.add('hidden');
                document.getElementById('forgot-password-form')?.classList.remove('hidden');
                document.getElementById('forgot-new-password')?.focus();
                initAllPasswordToggles();
            }, 200);
        } catch (err) {
            console.error(err);
            forgotSec1Success.style.display = 'none';
            forgotSec1Err.textContent = 'Error verifying code.';
            forgotSec1Err.style.display = 'block';
        } finally {
            isVerifyingForgotOtp = false;
        }
    }

    forgotSendOtpBtn?.addEventListener('click', triggerForgotOtp);

    forgotOtpInput?.addEventListener('input', () => {
        forgotOtpInput.value = forgotOtpInput.value.replace(/\D/g, '').slice(0, 6);
        forgotSec1Err.style.display = 'none';
        if (forgotOtpInput.value.length === 6) {
            verifyForgotOtpCode(forgotOtpInput.value);
        }
    });

    forgotResendLink?.addEventListener('click', (e) => {
        e.preventDefault();
        if (forgotResendLink.classList.contains('disabled-link')) return;
        triggerForgotOtp();
    });

    forgotChangeContactBtn?.addEventListener('click', () => resetForgotSections(true));

    forgotForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawContact = (verifiedForgotContact || document.getElementById('forgot-contact').value).trim();
        const contactInfo = parseContactInput(rawContact);
        const newPassword = document.getElementById('forgot-new-password').value;
        const reenterPassword = document.getElementById('forgot-reenter-password').value;

        forgotErr.style.display = 'none';
        forgotSuccess.style.display = 'none';

        if (!contactInfo.valid) {
            forgotErr.textContent = 'Please verify your Email Address or Phone Number OTP first.';
            forgotErr.style.display = 'block';
            return;
        }
        if (newPassword.length < 4) {
            forgotErr.textContent = 'New password must be at least 4 characters.';
            forgotErr.style.display = 'block';
            return;
        }
        if (newPassword !== reenterPassword) {
            forgotErr.textContent = 'New Password and Confirm Password do not match.';
            forgotErr.style.display = 'block';
            return;
        }

        try {
            const resetRes = await fetch('/api/password/reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    newPassword
                })
            });
            const resetData = await resetRes.json();

            if (!resetData.success) {
                forgotErr.textContent = resetData.message || 'Failed to reset password';
                forgotErr.style.display = 'block';
                return;
            }

            forgotSuccess.textContent = 'Password updated! Opening account...';
            forgotSuccess.style.display = 'block';

            const savedName = resetData.username || localStorage.getItem('seeUsername') || '';
            setTimeout(() => {
                enterDashboard(savedName, contactInfo.canonical, contactInfo.canonical);
            }, 600);
        } catch (err) {
            console.error(err);
            forgotErr.textContent = 'Server error while resetting password.';
            forgotErr.style.display = 'block';
        }
    });

    // LOGIN (EMAIL OR PHONE NUMBER)
    loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawContact = String(document.getElementById('login-contact')?.value || '').trim();
        const contactInfo = parseContactInput(rawContact);
        const password = String(document.getElementById('login-password')?.value || '');
        const loginError = document.getElementById('login-error');

        if (loginError) {
            loginError.style.display = 'none';
            loginError.textContent = '';
        }

        if (!contactInfo.valid) {
            if (loginError) {
                loginError.textContent = 'Please enter a valid Email Address or Phone Number.';
                loginError.style.display = 'block';
            }
            return;
        }

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contact: contactInfo.canonical,
                    email: contactInfo.email || undefined,
                    phone: contactInfo.phone || undefined,
                    password
                })
            });
            const data = await response.json().catch(() => ({}));

            if (response.ok && data.success) {
                const resolvedUsername =
                    data.username ||
                    data.user?.username ||
                    localStorage.getItem('seeUsername') ||
                    '';
                const accountKey = data.email || data.phone || contactInfo.canonical;
                enterDashboard(resolvedUsername, accountKey, accountKey);
            } else if (loginError) {
                loginError.textContent = data.message || 'Wrong email address, phone number, or password.';
                loginError.style.display = 'block';
            }
        } catch (err) {
            console.error(err);
            if (loginError) {
                loginError.textContent = 'Server error during login.';
                loginError.style.display = 'block';
            }
        }
    });

    // SECTION 1: EMPLOYEE DETAILS SUBMIT -> SAVE + SEND MESSAGE + TOAST
    advanceForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const entryDateOnly = formatDateOnly(document.getElementById('entryDate')?.value || getTodayISO());
        const entryDate = `${entryDateOnly} ${getCurrentTimeHHMMSS()}`;
        const employeeId = document.getElementById('empId').value.trim();
        const empName = document.getElementById('empName').value.trim();
        const rawContactOrEmail = document.getElementById('empPhone')?.value.trim() || '';
        const contactInfo = parseContactInput(rawContactOrEmail);
        const email = contactInfo.email || '';
        const phone = contactInfo.phone || '';
        const advanceAmount = parseNumericValue(document.getElementById('advanceAmount').value);
        const deductedAmount = parseNumericValue(document.getElementById('deductedAmount').value);

        if (!employeeId || !empName) {
            alert('Please enter Employee ID and Employee Name.');
            return;
        }
        if (rawContactOrEmail && !contactInfo.valid) {
            alert('Please enter a valid Email Address or Phone Number.');
            return;
        }
        if (advanceAmount === 0 && deductedAmount === 0) {
            alert('Please enter an Advance Amount or Deducted Amount.');
            return;
        }
        if (advanceAmount > ADVANCE_LIMIT) {
            alert(`Advance amount cannot exceed ₹${ADVANCE_LIMIT.toLocaleString('en-IN')}.`);
            return;
        }

        if (advanceAmount > 0) {
            appendTransactionHistoryRecord({
                employeeId,
                employeeName: empName,
                type: 'ADVANCE',
                amount: advanceAmount,
                createdAt: entryDate
            });
        }
        if (deductedAmount > 0) {
            appendTransactionHistoryRecord({
                employeeId,
                employeeName: empName,
                type: 'DEDUCTION',
                amount: deductedAmount,
                createdAt: entryDate
            });
        }

        try {
            const response = await apiFetch('/api/advances/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employeeId,
                    empName,
                    email,
                    phone,
                    contact: contactInfo.canonical,
                    advanceAmount,
                    deductedAmount,
                    entryDate
                })
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok || !data.success) {
                console.warn('Backend save warning:', data.error || 'Failed to save record');
            }

            document.getElementById('empId').value = '';
            document.getElementById('empName').value = '';
            if (document.getElementById('empPhone')) {
                document.getElementById('empPhone').value = '';
            }
            document.getElementById('advanceAmount').value = '';
            document.getElementById('deductedAmount').value = '';
            if (entryDateInput) {
                entryDateInput.value = getTodayISO();
            }
            updateLiveEntryDateTimePreview();

            await fetchEmployeesAndHistory();

            if (email || phone) {
                const payload = buildEmployeeEmailPayload({
                    empName,
                    email,
                    phone,
                    advanceAmt: advanceAmount,
                    deductedAmt: deductedAmount,
                    entryDate: entryDateOnly
                });
                const notifyRes = await sendEmployeeEmailNotification(payload);
                showMessageSentToast(notifyRes?.message || t('messageSent'), !notifyRes?.success);
            } else {
                showMessageSentToast(t('messageSent'), false);
            }
        } catch (err) {
            console.error('Error submitting advance:', err);
            await fetchEmployeesAndHistory();
            showMessageSentToast('Error saving record.', true);
        }
    });

    // SECTION 2: ADVANCE & DEDUCTION EDIT SAVE -> REMARK + HISTORY + MESSAGE + TOAST
    editForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('edit-emp-id')?.value || '';
        const emp = rawEmployeesList.find((item) => String(item.id) === String(id));
        if (!emp) return;

        const updatedName = document.getElementById('edit-emp-name').value.trim() || emp.name;
        const rawUpdatedContact = document.getElementById('edit-emp-phone').value.trim();
        const contactInfo = parseContactInput(rawUpdatedContact);
        const updatedEmail = contactInfo.email || getEmployeeEmail(emp) || '';
        const updatedPhone = contactInfo.phone || getEmployeePhone(emp) || '';

        const selectedType = String(document.getElementById('edit-entry-type-select')?.value || '')
            .trim()
            .toUpperCase();
        const rawAdv = parseNumericValue(document.getElementById('edit-advance-amt')?.value);
        const rawDed = parseNumericValue(document.getElementById('edit-deducted-amt')?.value);

        const addAdvance = selectedType === 'ADVANCE' ? rawAdv : 0;
        const addDeducted = selectedType === 'DEDUCTION' ? rawDed : 0;

        const selectedDateOnly = formatDateOnly(document.getElementById('edit-entry-date')?.value || getTodayISO());
        const editDateTime = `${selectedDateOnly} ${getCurrentTimeHHMMSS()}`;
        const reasonNote = String(document.getElementById('edit-reason-note')?.value || '').trim();

        if (rawUpdatedContact && !contactInfo.valid) {
            alert('Please enter a valid Email Address or Phone Number.');
            return;
        }
        if (addAdvance > ADVANCE_LIMIT) {
            alert(`Advance amount cannot exceed ₹${ADVANCE_LIMIT.toLocaleString('en-IN')}.`);
            return;
        }

        const hasAmountChange = addAdvance > 0 || addDeducted > 0;
        const isNotDeductedRequest = !hasAmountChange && reasonNote.length > 0;

        if (reasonNote) {
            saveLocalRemark(emp.id, reasonNote);
        }

        const currentBal = parseNumericValue(emp.balance);
        const projectedBal = Math.max(0, currentBal + addAdvance - addDeducted);

        if (addAdvance > 0) {
            appendTransactionHistoryRecord({
                employeeId: emp.id,
                employeeName: updatedName,
                type: 'ADVANCE',
                amount: addAdvance,
                createdAt: editDateTime
            });
        }
        if (addDeducted > 0) {
            appendTransactionHistoryRecord({
                employeeId: emp.id,
                employeeName: updatedName,
                type: 'DEDUCTION',
                amount: addDeducted,
                createdAt: editDateTime
            });
        }

        try {
            if (
                updatedName !== emp.name ||
                rawUpdatedContact !== getEmployeeContactDisplay(emp) ||
                reasonNote ||
                editDateTime
            ) {
                await apiFetch(`/api/advances/${encodeURIComponent(id)}/update-name`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: updatedName,
                        email: updatedEmail,
                        phone: updatedPhone,
                        contact: contactInfo.canonical || updatedPhone || updatedEmail,
                        remark: reasonNote || getEffectiveEmployeeRemark(emp),
                        reasonNote: reasonNote || undefined,
                        entryDate: editDateTime
                    })
                });
            }

            if (hasAmountChange) {
                const res = await apiFetch('/api/advances/add', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        employeeId: emp.id,
                        empName: updatedName,
                        email: updatedEmail,
                        phone: updatedPhone,
                        contact: contactInfo.canonical || updatedPhone || updatedEmail,
                        advanceAmount: addAdvance,
                        deductedAmount: addDeducted,
                        remark: reasonNote || getEffectiveEmployeeRemark(emp),
                        reasonNote: reasonNote || undefined,
                        entryDate: editDateTime
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok || !data.success) {
                    console.warn('Backend update warning:', data.error || 'Failed to update advance/deduction.');
                }
            }

            closeEditRecordModal();
            await fetchEmployeesAndHistory();

            if ((hasAmountChange || isNotDeductedRequest) && (updatedEmail || updatedPhone)) {
                const payload = buildEmployeeEmailPayload({
                    empName: updatedName,
                    email: updatedEmail,
                    phone: updatedPhone,
                    advanceAmt: addAdvance,
                    deductedAmt: addDeducted,
                    balanceAmt: projectedBal,
                    notDeductedRequested: isNotDeductedRequest,
                    reasonNote,
                    entryDate: selectedDateOnly
                });
                const notifyRes = await sendEmployeeEmailNotification(payload);
                showMessageSentToast(notifyRes?.message || t('messageSent'), !notifyRes?.success);
            } else if (hasAmountChange || isNotDeductedRequest) {
                showMessageSentToast(t('messageSent'), false);
            }
        } catch (err) {
            console.error('Error updating employee record:', err);
            await fetchEmployeesAndHistory();
            showMessageSentToast('Error saving record.', true);
        } finally {
            if (editModal) editModal.classList.add('hidden');
        }
    });

    document.getElementById('employee-select')?.addEventListener('change', filterAndRenderHistory);
    document.getElementById('year-select')?.addEventListener('change', filterAndRenderHistory);

    ['employee-search', 'searchInput'].forEach((searchId) => {
        const el = document.getElementById(searchId);
        if (el) {
            el.addEventListener('input', handleSearchInput);
            el.addEventListener('keyup', handleSearchInput);
        }
    });
});

function openEditEmployeeModal(id) {
    const emp = rawEmployeesList.find((item) => String(item.id) === String(id));
    if (!emp) return;

    arrangeEditModalLayout();

    document.getElementById('edit-emp-id').value = String(emp.id);
    document.getElementById('edit-emp-name').value = String(emp.name || '');
    document.getElementById('edit-emp-phone').value = getEmployeeContactDisplay(emp);

    const typeSelect = document.getElementById('edit-entry-type-select');
    if (typeSelect) typeSelect.value = '';

    document.getElementById('edit-advance-amt').value = '';
    document.getElementById('edit-deducted-amt').value = '';
    document.getElementById('edit-entry-date').value = getEmployeeEntryDateOnly(emp) || getTodayISO();

    const reasonInput = document.getElementById('edit-reason-note');
    if (reasonInput) {
        reasonInput.value = getEffectiveEmployeeRemark(emp);
        reasonInput.style.fontWeight = '400';
        reasonInput.style.fontStyle = 'normal';
    }

    syncEditTypeFields();
    document.getElementById('edit-record-modal')?.classList.remove('hidden');
}

function closeEditRecordModal() {
    document.getElementById('edit-record-modal')?.classList.add('hidden');
}

async function fetchEmployeesAndHistory() {
    if (!getStoredAccountEmail()) {
        clearAccountDashboardData();
        return;
    }

    try {
        const [empRes, histRes] = await Promise.all([
            apiFetch('/api/advances'),
            apiFetch('/api/reports/history')
        ]);

        if (empRes.status === 401 || histRes.status === 401) {
            clearAccountDashboardData();
            return;
        }

        const employees = await empRes.json().catch(() => []);
        const history = await histRes.json().catch(() => []);

        const localRemarks = readLocalRemarksMap();
        rawEmployeesList = sortAlphabeticallyByName(
            Array.isArray(employees)
                ? employees.map((item) => ({
                      ...item,
                      remark: getEmployeeRemark(item) || localRemarks[String(item.id || '')] || ''
                  }))
                : [],
            'name'
        );

        const mergedHistory = mergeHistoryWithLocal(Array.isArray(history) ? history : []);
        rawReportHistory = sortAlphabeticallyByName(mergedHistory, 'employeeName');

        syncLedgerRemarkHeader();
        populateEmployeeDropdown(rawEmployeesList);
        renderEmployeeLedgerTable(rawEmployeesList);
        filterAndRenderHistory();
    } catch (err) {
        console.error('Error loading dashboard data:', err);
        const localOnly = mergeHistoryWithLocal([]);
        rawReportHistory = sortAlphabeticallyByName(localOnly, 'employeeName');
        filterAndRenderHistory();
    }
}

function populateEmployeeDropdown(employees) {
    const selectEl = document.getElementById('employee-select');
    if (!selectEl) return;

    const currentVal = selectEl.value || 'ALL';
    selectEl.innerHTML = `<option value="ALL">${escapeHtml(t('allEmployeesOption'))}</option>`;

    sortAlphabeticallyByName(employees, 'name').forEach((emp) => {
        const opt = document.createElement('option');
        opt.value = String(emp.id);
        opt.textContent = String(emp.name);
        selectEl.appendChild(opt);
    });

    const stillExists = Array.from(selectEl.options).some((opt) => opt.value === currentVal);
    selectEl.value = stillExists ? currentVal : 'ALL';
}

function renderEmployeeLedgerTable(employees) {
    const tbody = document.getElementById('records-body');
    if (!tbody) return;

    syncLedgerRemarkHeader();
    tbody.innerHTML = '';
    updateStoredEmployeesCount(employees);

    const searchQuery = getSearchQueryValue();
    const sortedEmployees = sortAlphabeticallyByName(employees, 'name').filter((emp) =>
        matchesSearchQuery(emp.name, searchQuery)
    );

    if (!sortedEmployees.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align:center; padding:18px;">${escapeHtml(t('noRecords'))}</td>
            </tr>
        `;
        return;
    }

    sortedEmployees.forEach((emp, index) => {
        const sNo = index + 1;
        const empName = String(emp.name || '').trim();
        const contactDisplay = getEmployeePhone(emp) || maskEmailAddress(getEmployeeEmail(emp)) || '-';
        const totalAdv = parseNumericValue(emp.totalAdvance);
        const totalDed = parseNumericValue(emp.totalDeducted);
        const balance = Math.max(0, totalAdv - totalDed);
        const isCleared = balance <= 0;
        const statusLabel = isCleared ? t('statusCleared') : t('statusPending');
        const badgeClass = isCleared ? 'status-badge status-cleared' : 'status-badge status-pending';
        const lastUpdatedDateTime = formatDateTimeDisplay(emp.lastUpdated);
        const remarkText = getEffectiveEmployeeRemark(emp) || '-';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="col-align-center col-mono">${sNo}</td>
            <td class="col-align-left col-name">${escapeHtml(empName)}</td>
            <td class="col-align-left col-mono">${escapeHtml(contactDisplay)}</td>
            <td class="col-align-right col-num">₹${totalAdv.toFixed(2)}</td>
            <td class="col-align-right col-num">₹${totalDed.toFixed(2)}</td>
            <td class="col-align-right col-num col-balance"><strong>₹${balance.toFixed(2)}</strong></td>
            <td class="col-align-center"><span class="${badgeClass}">${escapeHtml(statusLabel)}</span></td>
            <td class="col-align-center col-date">${escapeHtml(lastUpdatedDateTime)}</td>
            <td class="col-align-left col-remark">${escapeHtml(remarkText)}</td>
            <td class="no-print col-align-center action-cell">
                <button type="button" class="btn-print btn-row-action" onclick="printSingleEmployee('${escapeHtml(emp.id)}')">${escapeHtml(t('printSingleBtn'))}</button>
                <button type="button" class="btn-print btn-row-action" onclick="openEditEmployeeModal('${escapeHtml(emp.id)}')">${escapeHtml(t('editBtn'))}</button>
                <button type="button" class="btn-logout btn-row-action" onclick="deleteEmployeeRecord('${escapeHtml(emp.id)}')">${escapeHtml(t('deleteBtn'))}</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function deleteEmployeeRecord(id) {
    if (!confirm('Are you sure to delete this employee data? Transaction history will remain saved.')) return;

    try {
        const res = await apiFetch(`/api/advances/${encodeURIComponent(id)}`, { method: 'DELETE' });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
            alert(data.error || 'Failed to delete employee');
            return;
        }
        await fetchEmployeesAndHistory();
    } catch (err) {
        console.error('Error deleting employee:', err);
        alert('Server error while deleting employee.');
    }
}

async function deleteAllEmployeeRecords() {
    if (!confirm('Are you sure to delete all employee records? Transaction history will remain saved.')) return;

    try {
        const res = await apiFetch('/api/advances/all', { method: 'DELETE' });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
            alert(data.error || 'Failed to delete all records');
            return;
        }
        closeImportSummaryBanner();
        await fetchEmployeesAndHistory();
    } catch (err) {
        console.error('Error deleting all records:', err);
        alert('Server error while deleting all records.');
    }
}

function getFilteredHistoryRows() {
    const selectedEmp = document.getElementById('employee-select')?.value || 'ALL';
    const selectedYear = document.getElementById('year-select')?.value || 'ALL';
    const searchQuery = getSearchQueryValue();

    return sortAlphabeticallyByName(rawReportHistory, 'employeeName').filter((row) => {
        const matchesEmp =
            selectedEmp === 'ALL' ||
            String(row.employeeId) === String(selectedEmp) ||
            String(row.employeeName || '').toLowerCase() ===
                String(
                    rawEmployeesList.find((e) => String(e.id) === String(selectedEmp))?.name || ''
                ).toLowerCase();
        const dateStr = String(row.createdAt || '');
        const rowYear = dateStr.slice(0, 4);
        const matchesYear = selectedYear === 'ALL' || rowYear === selectedYear;
        const matchesSearch = matchesSearchQuery(row.employeeName, searchQuery);
        return matchesEmp && matchesYear && matchesSearch;
    });
}

function filterAndRenderHistory() {
    const histBody = document.getElementById('historyTableBody');
    if (!histBody) return;

    const filtered = getFilteredHistoryRows();
    histBody.innerHTML = '';

    if (!filtered.length) {
        histBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:16px;">${escapeHtml(t('noTxnHistory'))}</td>
            </tr>
        `;
        return;
    }

    filtered.forEach((row, idx) => {
        const typeLabel = row.type === 'ADVANCE' ? t('typeAdvance') : t('typeDeduction');
        const safeTxnId = escapeHtml(String(row.transactionId));
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="col-align-center col-mono">${idx + 1}</td>
            <td class="col-align-left col-name">${escapeHtml(row.employeeName)}</td>
            <td class="col-align-center">${escapeHtml(typeLabel)}</td>
            <td class="col-align-right col-num">₹${parseNumericValue(row.amount).toFixed(2)}</td>
            <td class="col-align-center col-date">${escapeHtml(formatDateTimeDisplay(row.createdAt))}</td>
            <td class="no-print col-align-center action-cell">
                <button type="button" class="btn-logout btn-row-action" onclick="deleteSingleTransaction('${safeTxnId}')">${escapeHtml(t('deleteBtn'))}</button>
            </td>
        `;
        histBody.appendChild(tr);
    });
}

async function deleteSingleTransaction(transactionId) {
    if (!confirm('Are you sure to delete this transaction record?')) return;

    const targetIdStr = String(transactionId);
    addDeletedHistoryId(targetIdStr);

    const updatedLocal = readLocalHistoryRecords().filter(
        (r) => String(r.transactionId) !== targetIdStr
    );
    writeLocalHistoryRecords(updatedLocal);

    rawReportHistory = rawReportHistory.filter(
        (r) => String(r.transactionId) !== targetIdStr
    );
    filterAndRenderHistory();

    try {
        await apiFetch(`/api/reports/history/${encodeURIComponent(targetIdStr)}`, {
            method: 'DELETE'
        });
    } catch (_) {}
}

async function deleteAllTransactionHistory() {
    if (!confirm('Are you sure to delete all transaction history?')) return;

    rawReportHistory.forEach((r) => addDeletedHistoryId(r.transactionId));
    writeLocalHistoryRecords([]);
    rawReportHistory = [];
    filterAndRenderHistory();

    try {
        await apiFetch('/api/reports/history/all', { method: 'DELETE' });
    } catch (_) {}
}

function detectCsvDelimiter(sampleLines) {
    const joined = sampleLines.join('\n');
    const commaCount = (joined.match(/,/g) || []).length;
    const semiCount = (joined.match(/;/g) || []).length;
    const tabCount = (joined.match(/\t/g) || []).length;
    if (tabCount > commaCount && tabCount > semiCount) return '\t';
    if (semiCount > commaCount) return ';';
    return ',';
}

function parseCsvLine(line, delimiter = ',') {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i += 1;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (ch === delimiter && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += ch;
        }
    }
    result.push(current.trim());
    return result;
}

function exportToCSV() {
    const exportDate = getTodayISO();
    const headers = ['Employee ID', 'Name', 'Phone / Email', 'Total Advance', 'Total Deducted', 'Balance', 'Date', 'Remark'];
    const lines = [headers.join(',')];

    rawEmployeesList.forEach((emp, idx) => {
        const totalAdv = parseNumericValue(emp.totalAdvance);
        const totalDed = parseNumericValue(emp.totalDeducted);
        const balance = Math.max(0, totalAdv - totalDed);
        const dateOnly = resolveExportDateOnly(emp) || exportDate;
        const contactStr = getEmployeePhone(emp) || getEmployeeEmail(emp) || '-';
        const remarkStr = getEffectiveEmployeeRemark(emp) || '-';

        const row = [
            `"${String(emp.id || `EMP-${idx + 1}`).replace(/"/g, '""')}"`,
            `"${String(emp.name || '').replace(/"/g, '""')}"`,
            `"${String(contactStr).replace(/"/g, '""')}"`,
            totalAdv.toFixed(2),
            totalDed.toFixed(2),
            balance.toFixed(2),
            `"${dateOnly}"`,
            `"${String(remarkStr).replace(/"/g, '""')}"`
        ];
        lines.push(row.join(','));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `advance_ledger_${exportDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

async function importFromCSV(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
        const rawText = await file.text();
        const cleanedText = rawText.replace(/^\uFEFF/, '');
        const lines = cleanedText
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean);

        if (!lines.length) {
            alert('Selected file has no data rows.');
            return;
        }

        const delimiter = detectCsvDelimiter(lines.slice(0, 5));
        const firstCols = parseCsvLine(lines[0], delimiter).map((c) => c.toLowerCase());
        const looksLikeHeader = firstCols.some((c) =>
            /employee\s*id|emp\s*id|^id$|^name$|employee\s*name|advance|deducted|balance|^date$/i.test(c)
        );
        const dataLines = looksLikeHeader && lines.length > 1 ? lines.slice(1) : lines;

        const rows = dataLines
            .map((line, index) => {
                const cols = parseCsvLine(line, delimiter);
                const empId = String(cols[0] || '').trim() || `EMP${index + 1}`;
                const empName = String(cols[1] || '').trim();
                const rawContact = String(cols[2] || '').trim();
                const parsedContact = parseContactInput(rawContact);
                const rawDateCol = String(cols[6] ?? '').trim();
                const remarkCol = String(cols[7] ?? '').trim();

                const hasValidDate = rawDateCol && rawDateCol !== '0' && !rawDateCol.includes('#');
                const datePart = hasValidDate ? formatDateOnly(rawDateCol) : getTodayISO();
                const dtDisplay =
                    hasValidDate && rawDateCol.includes(':')
                        ? formatDateTimeDisplay(rawDateCol)
                        : `${datePart} ${getCurrentTimeHHMMSS()}`;

                const advVal = parseNumericValue(cols[3]);
                const dedVal = parseNumericValue(cols[4]);

                return {
                    id: empId,
                    name: empName,
                    email: parsedContact.email || '',
                    phone: parsedContact.phone || '',
                    totalAdvance: advVal,
                    totalDeducted: dedVal,
                    lastUpdated: dtDisplay,
                    remark: remarkCol
                };
            })
            .filter((r) => r.name);

        if (!rows.length) {
            alert('No valid employee rows found in the imported file.');
            return;
        }

        rows.forEach((r) => {
            if (r.remark) {
                saveLocalRemark(r.id, r.remark);
            }
            if (r.totalAdvance > 0) {
                appendTransactionHistoryRecord({
                    employeeId: r.id,
                    employeeName: r.name,
                    type: 'ADVANCE',
                    amount: r.totalAdvance,
                    createdAt: r.lastUpdated
                });
            }
            if (r.totalDeducted > 0) {
                appendTransactionHistoryRecord({
                    employeeId: r.id,
                    employeeName: r.name,
                    type: 'DEDUCTION',
                    amount: r.totalDeducted,
                    createdAt: r.lastUpdated
                });
            }
        });

        const res = await apiFetch('/api/advances/import', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rows })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
            console.warn('Backend CSV import warning:', data.error || 'CSV import failed');
        }

        showImportSummaryBanner(file.name, rows);
        await fetchEmployeesAndHistory();
    } catch (err) {
        console.error('CSV import error:', err);
        alert('Error reading imported file.');
    } finally {
        event.target.value = '';
    }
}

function getPrintBaseStyles() {
    return `
        @page {
            size: A4 portrait;
            margin: 14mm;
        }
        * {
            box-sizing: border-box;
        }
        html, body {
            width: 100%;
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            color: #0f172a;
            background: #ffffff;
        }
        .print-sheet {
            width: 100%;
            padding: 16px 20px;
        }
        .print-header-group {
            margin: 0 0 22px 0;
            text-align: center;
        }
        .print-company-title {
            margin: 0;
            font-size: 20px;
            font-weight: 700;
            text-align: center;
            text-transform: uppercase;
            letter-spacing: 0.6px;
        }
        .print-sub-heading {
            margin: 6px 0 0 0;
            font-size: 14px;
            font-weight: 700;
            text-align: center;
            color: #334155;
            letter-spacing: 0.3px;
        }
        .print-left-label {
            margin: 14px 0 10px 0;
            font-size: 15px;
            font-weight: 700;
            text-align: left;
            color: #0f172a;
        }
        .print-section-heading {
            margin: 22px 0 10px 0;
            font-size: 14px;
            font-weight: 700;
            text-align: left;
            color: #0f172a;
        }
        table {
            width: 100%;
            table-layout: fixed;
            border-collapse: collapse;
            margin-top: 6px;
            font-size: 12px;
        }
        th, td {
            border: 1px solid #1e293b;
            padding: 8px 8px;
            word-wrap: break-word;
            overflow-wrap: break-word;
        }
        th {
            background: #e2e8f0;
            font-weight: 700;
            text-align: center;
        }
    `;
}

function getEmployeeSpecificHistoryRows(emp) {
    const empIdStr = String(emp?.id ?? '').trim().toLowerCase();
    const empNameStr = String(emp?.name ?? '').trim().toLowerCase();

    return mergeHistoryWithLocal(rawReportHistory).filter((row) => {
        const rowId = String(row.employeeId ?? '').trim().toLowerCase();
        const rowName = String(row.employeeName ?? '').trim().toLowerCase();
        return (empIdStr && rowId === empIdStr) || (empNameStr && rowName === empNameStr);
    });
}

function buildPrintableLedgerTableHTML(list, options = {}) {
    const includeNameColumn = options.includeNameColumn !== false;
    const includeIdColumn = options.includeIdColumn === true;
    const labelAboveTable = String(options.labelAboveTable || '').trim();
    const subHeading = String(options.subHeading || 'Advance Ledger Statement').trim();
    const extraBottomHtml = String(options.extraBottomHtml || '');

    const rowsHtml = sortAlphabeticallyByName(list, 'name')
        .map((emp, idx) => {
            const totalAdv = parseNumericValue(emp.totalAdvance);
            const totalDed = parseNumericValue(emp.totalDeducted);
            const balance = Math.max(0, totalAdv - totalDed);
            const statusText = balance <= 0 ? 'Cleared' : 'Pending';
            const dateOnly = resolveExportDateOnly(emp);
            const contactDisplay = getEmployeePhone(emp) || maskEmailAddress(getEmployeeEmail(emp)) || '-';
            const remarkDisplay = getEffectiveEmployeeRemark(emp) || '-';

            return `
                <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    ${includeIdColumn ? `<td style="text-align:center;">${escapeHtml(emp.id)}</td>` : ''}
                    ${includeNameColumn ? `<td>${escapeHtml(emp.name)}</td>` : ''}
                    <td>${escapeHtml(contactDisplay)}</td>
                    <td style="text-align:right;">₹${totalAdv.toFixed(2)}</td>
                    <td style="text-align:right;">₹${totalDed.toFixed(2)}</td>
                    <td style="text-align:right;"><strong>₹${balance.toFixed(2)}</strong></td>
                    <td style="text-align:center;">${escapeHtml(statusText)}</td>
                    <td style="text-align:center;">${escapeHtml(dateOnly)}</td>
                    <td>${escapeHtml(remarkDisplay)}</td>
                </tr>
            `;
        })
        .join('');

    const headersHtml = `
        <tr>
            <th>S.No</th>
            ${includeIdColumn ? '<th>Emp ID</th>' : ''}
            ${includeNameColumn ? '<th>Name</th>' : ''}
            <th>Phone / Email</th>
            <th>Total Advance</th>
            <th>Total Deducted</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Date</th>
            <th>Remark</th>
        </tr>
    `;

    const aboveTableHtml = labelAboveTable
        ? `<div class="print-left-label">${escapeHtml(labelAboveTable)}</div>`
        : '';

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8" />
            <title>${escapeHtml(COMPANY_NAME)} - ${escapeHtml(subHeading)}</title>
            <style>${getPrintBaseStyles()}</style>
        </head>
        <body>
            <div class="print-sheet">
                <div class="print-header-group">
                    <h2 class="print-company-title">${escapeHtml(COMPANY_NAME)}</h2>
                    <div class="print-sub-heading">${escapeHtml(subHeading)}</div>
                </div>
                ${aboveTableHtml}
                <table>
                    <thead>${headersHtml}</thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
                ${extraBottomHtml}
            </div>
            <script>window.onload = function() { window.print(); };</script>
        </body>
        </html>
    `;
}

function printSingleEmployee(id) {
    const emp = rawEmployeesList.find((item) => String(item.id) === String(id));
    if (!emp) return;

    const win = window.open('', '_blank', 'width=960,height=700');
    if (!win) return;

    const empName = String(emp.name || '').trim();
    const empHistory = getEmployeeSpecificHistoryRows(emp);

    const historyRowsHtml = empHistory.length
        ? empHistory
              .map((row, idx) => {
                  const typeLabel = row.type === 'ADVANCE' ? 'ADVANCE' : 'DEDUCTION';
                  return `
                      <tr>
                          <td style="text-align:center;">${idx + 1}</td>
                          <td style="text-align:center;">${escapeHtml(typeLabel)}</td>
                          <td style="text-align:right;">₹${parseNumericValue(row.amount).toFixed(2)}</td>
                          <td style="text-align:center;">${escapeHtml(formatDateTimeDisplay(row.createdAt))}</td>
                      </tr>
                  `;
              })
              .join('')
        : `
            <tr>
                <td colspan="4" style="text-align:center;">No transaction history found for this employee.</td>
            </tr>
        `;

    const employeeHistorySectionHtml = `
        <div class="print-section-heading">Transaction History</div>
        <table>
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Date &amp; Time</th>
                </tr>
            </thead>
            <tbody>${historyRowsHtml}</tbody>
        </table>
    `;

    win.document.write(
        buildPrintableLedgerTableHTML([emp], {
            includeNameColumn: false,
            includeIdColumn: true,
            labelAboveTable: empName ? `Name: ${empName}` : '',
            subHeading: 'Employee Advance & Deduction Statement',
            extraBottomHtml: employeeHistorySectionHtml
        })
    );
    win.document.close();
}

function printAllEmployees() {
    const win = window.open('', '_blank', 'width=960,height=700');
    if (!win) return;

    win.document.write(
        buildPrintableLedgerTableHTML(rawEmployeesList, {
            includeNameColumn: true,
            includeIdColumn: true,
            labelAboveTable: '',
            subHeading: 'All Employees Advance Ledger',
            extraBottomHtml: ''
        })
    );
    win.document.close();
}

function printTransactionHistory() {
    const rows = getFilteredHistoryRows();
    const rowsHtml = rows
        .map((row, idx) => {
            const typeLabel = row.type === 'ADVANCE' ? 'ADVANCE' : 'DEDUCTION';
            return `
                <tr>
                    <td style="text-align:center;">${idx + 1}</td>
                    <td>${escapeHtml(row.employeeName)}</td>
                    <td style="text-align:center;">${escapeHtml(typeLabel)}</td>
                    <td style="text-align:right;">₹${parseNumericValue(row.amount).toFixed(2)}</td>
                    <td style="text-align:center;">${escapeHtml(formatDateTimeDisplay(row.createdAt))}</td>
                </tr>
            `;
        })
        .join('');

    const win = window.open('', '_blank', 'width=960,height=700');
    if (!win) return;

    win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8" />
            <title>${escapeHtml(COMPANY_NAME)} - Transaction Report History</title>
            <style>${getPrintBaseStyles()}</style>
        </head>
        <body>
            <div class="print-sheet">
                <div class="print-header-group">
                    <h2 class="print-company-title">${escapeHtml(COMPANY_NAME)}</h2>
                    <div class="print-sub-heading">Transaction Report History</div>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Emp Name</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Date &amp; Time</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
            <script>window.onload = function() { window.print(); };</script>
        </body>
        </html>
    `);
    win.document.close();
}
