/**
 * Helper utility to determine dynamic email subjects, dynamic sender names,
 * formatted IST dates, and safe, rich lead notification emails.
 */

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeader(str = '') {
  return String(str).replace(/[\r\n"]+/g, ' ').trim();
}

export function sanitizeHref(url = '') {
  const s = String(url).trim();
  return /^https?:\/\//i.test(s) ? escapeHtml(s) : '';
}

export function formatISTDate(inputTime) {
  const d = inputTime ? new Date(inputTime) : new Date();
  const validDate = isNaN(d.getTime()) ? new Date() : d;

  const optionsDate = { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' };
  const optionsTime = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' };

  const formattedDate = validDate.toLocaleDateString('en-GB', optionsDate);
  const formattedTime = validDate.toLocaleTimeString('en-US', optionsTime);

  return `${formattedDate}, ${formattedTime} (IST)`;
}

export function getDynamicSenderName(data = {}) {
  const { role, pagePath = '', formType = 'contact' } = data;
  const path = String(pagePath || '').toLowerCase();

  let name = 'Tetrahedron Official';
  if (formType === 'apply' || role || path.includes('/career')) {
    name = 'Tetrahedron Careers';
  } else if (
    path.includes('/manufacturing-operational-excellence-consulting') ||
    path.includes('/tpm-consultants') ||
    path.includes('/tqm-consultants') ||
    path.includes('/lean-manufacturing-consultants') ||
    path.includes('/manufacturing-excellence') ||
    path.includes('/visual-management-consultants')
  ) {
    name = 'Tetrahedron Manufacturing Excellence';
  } else if (path.includes('/plant-layout-design')) {
    name = 'Tetrahedron Plant Layout';
  } else if (
    path.includes('/dojo-training-center') ||
    path.includes('/dojo-2-0') ||
    path.includes('/mini-dojo-training-center')
  ) {
    name = 'Tetrahedron DOJO Center';
  } else if (path.includes('/digitization') || path.includes('/smart-factory')) {
    name = 'Tetrahedron Digitization';
  } else if (path.includes('/iso-') || path.includes('/iso-certification-consultants')) {
    name = 'Tetrahedron ISO Consulting';
  } else if (path.includes('/corporate-training-companies/technical-trainings')) {
    name = 'Tetrahedron Technical Training';
  } else if (path.includes('/corporate-training-companies/process-improvement-training-courses')) {
    name = 'Tetrahedron Process Improvement';
  } else if (path.includes('/corporate-training-companies/strategic-training')) {
    name = 'Tetrahedron Strategic Training';
  } else if (path.includes('/corporate-training-companies/behavioural-training')) {
    name = 'Tetrahedron Behavioural Training';
  } else if (path.includes('/corporate-training-companies')) {
    name = 'Tetrahedron Skill Training';
  } else if (
    path.includes('/automated-guided-vehicle-manufacturers') ||
    path.includes('/agv') ||
    path.includes('/amr')
  ) {
    name = 'Tetrahedron AMR Automation';
  } else if (path.includes('/energy-audit-and-efficiency-services')) {
    name = 'Tetrahedron Energy Cost Reduction';
  }

  return sanitizeHeader(name);
}

export function getDynamicEmailSubject(data = {}) {
  const { name = 'Visitor', company, role, pagePath = '', pageTitle = '', formType = 'contact' } = data;
  const safeName = sanitizeHeader(name || 'Visitor');
  const safeCompany = company ? sanitizeHeader(company) : '';
  const displayName = safeCompany ? `${safeCompany} (${safeName})` : safeName;
  const path = String(pagePath || '').toLowerCase();

  if (formType === 'apply' || role || path.includes('/career')) {
    const jobRole = sanitizeHeader(role || 'Career Opportunity');
    return sanitizeHeader(`[Job Application - ${jobRole}] New Application from ${safeName}`);
  }

  if (formType === 'brochure') {
    const bName = sanitizeHeader(data.brochureName || 'Technical Brochure');
    return sanitizeHeader(`[Brochure Download - ${bName}] Lead from ${displayName}`);
  }

  if (
    path.includes('/manufacturing-operational-excellence-consulting') ||
    path.includes('/tpm-consultants') ||
    path.includes('/tqm-consultants') ||
    path.includes('/lean-manufacturing-consultants') ||
    path.includes('/manufacturing-excellence') ||
    path.includes('/visual-management-consultants')
  ) {
    let serviceName = 'Manufacturing Excellence Services';
    if (path.includes('/manufacturing-operational-excellence-consulting')) serviceName = 'Operational Excellence';
    else if (path.includes('/tpm-consultants')) serviceName = 'TPM Consulting';
    else if (path.includes('/tqm-consultants')) serviceName = 'TQM Consulting';
    else if (path.includes('/lean-manufacturing-consultants')) serviceName = 'Lean Manufacturing';
    else if (path.includes('/manufacturing-excellence')) serviceName = 'Manufacturing Cost Reduction';
    else if (path.includes('/visual-management-consultants')) serviceName = 'Visual Management';
    return sanitizeHeader(`[Lead - Manufacturing Excellence] ${serviceName} Inquiry from ${displayName}`);
  }

  if (path.includes('/plant-layout-design')) {
    return sanitizeHeader(`[Lead - Plant Layout Design] New Inquiry from ${displayName}`);
  }

  if (
    path.includes('/dojo-training-center') ||
    path.includes('/dojo-2-0') ||
    path.includes('/mini-dojo-training-center')
  ) {
    let dojoName = 'Dojo Training Center';
    if (path.includes('/dojo-2-0')) dojoName = 'DOJO 2.0';
    else if (path.includes('/mini-dojo')) dojoName = 'Mini DOJO';
    return sanitizeHeader(`[Lead - Dojo Training Center] ${dojoName} Inquiry from ${displayName}`);
  }

  if (path.includes('/digitization') || path.includes('/smart-factory')) {
    return sanitizeHeader(`[Lead - Digitization & Smart Factory] New Inquiry from ${displayName}`);
  }

  if (path.includes('/iso-') || path.includes('/iso-certification-consultants')) {
    return sanitizeHeader(`[Lead - ISO Implementation] Inquiry from ${displayName}`);
  }

  if (path.includes('/corporate-training-companies/technical-trainings')) {
    return sanitizeHeader(`[Lead - Technical Training] Inquiry from ${displayName}`);
  }
  if (path.includes('/corporate-training-companies/process-improvement-training-courses')) {
    return sanitizeHeader(`[Lead - Process Improvement Training] Inquiry from ${displayName}`);
  }
  if (path.includes('/corporate-training-companies/strategic-training')) {
    return sanitizeHeader(`[Lead - Strategic Training] Inquiry from ${displayName}`);
  }
  if (path.includes('/corporate-training-companies/behavioural-training')) {
    return sanitizeHeader(`[Lead - Behavioural Training] Inquiry from ${displayName}`);
  }
  if (path.includes('/corporate-training-companies')) {
    return sanitizeHeader(`[Lead - Skill Training] Corporate Training Inquiry from ${displayName}`);
  }

  if (
    path.includes('/automated-guided-vehicle-manufacturers') ||
    path.includes('/agv') ||
    path.includes('/amr')
  ) {
    return sanitizeHeader(`[Lead - AMR/AGV/RGV Automation] New Inquiry from ${displayName}`);
  }

  if (path.includes('/energy-audit-and-efficiency-services')) {
    return sanitizeHeader(`[Lead - Energy Cost Reduction] New Inquiry from ${displayName}`);
  }

  if (path.includes('/contact-us')) {
    return sanitizeHeader(`[Lead - Contact Us] New Inquiry from ${displayName}`);
  }

  if (path === '/' || path === '') {
    return sanitizeHeader(`[Lead - Home Page] Website Inquiry from ${displayName}`);
  }

  const cleanCategory = pageTitle ? String(pageTitle).split('|')[0].trim() : 'Website';
  return sanitizeHeader(`[Lead - ${cleanCategory}] New Inquiry from ${displayName}`);
}

export function formatAdminEmailHtml(data = {}) {
  const {
    name = '',
    company = '',
    email = '',
    mobile = '',
    requirements = '',
    role = '',
    linkedin = '',
    coverLetter = '',
    pageUrl = '',
    pagePath = '',
    pageTitle = '',
    referrer = '',
    submissionTime = '',
    formType = 'contact',
  } = data;

  const isCareer = formType === 'apply' || !!role;
  const isBrochure = formType === 'brochure';
  const categorySender = getDynamicSenderName(data);
  const heading = isCareer
    ? `New Job Application: ${escapeHtml(role)}`
    : isBrochure
    ? `Brochure Download Lead: ${escapeHtml(data.brochureName || categorySender)}`
    : `New Lead / ${escapeHtml(categorySender)} Inquiry`;
  const timeFormatted = formatISTDate(submissionTime);

  const safeLinkedinHref = sanitizeHref(linkedin);
  const safePageHref = sanitizeHref(pageUrl);
  const safeEmailHref = escapeHtml(String(email || '').replace(/[\r\n"]/g, ''));
  const safeTelHref = escapeHtml(String(mobile || '').replace(/[^\d+\-() ]/g, ''));
  const utmSummary = data.utm?.source
    ? `${data.utm.source}${data.utm.medium ? ` / ${data.utm.medium}` : ''}${data.utm.campaign ? ` (${data.utm.campaign})` : ''}`
    : '';
  const locationSummary = [data.geo?.city, data.geo?.region, data.geo?.country]
    .filter(Boolean)
    .join(', ');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #333; }
        .container { max-width: 650px; background: #ffffff; margin: 0 auto; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08); border: 1px solid #e1e8ed; }
        .header { background: linear-gradient(135deg, #ff6600, #ff8800); padding: 24px; text-align: center; color: #ffffff; }
        .header h2 { margin: 0; font-size: 22px; font-weight: 700; }
        .content { padding: 25px; }
        .section-title { font-size: 15px; text-transform: uppercase; letter-spacing: 1px; color: #ff6600; font-weight: 700; margin-bottom: 12px; border-bottom: 2px solid #fff0e6; padding-bottom: 6px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th, td { padding: 10px 12px; text-align: left; font-size: 14px; border-bottom: 1px solid #f0f0f0; }
        th { width: 35%; color: #666; font-weight: 600; background: #fafafa; }
        td { color: #111; word-break: break-word; }
        .message-box { background: #f9fbfd; border-left: 4px solid #ff6600; padding: 15px; font-size: 14px; color: #222; border-radius: 4px; line-height: 1.6; white-space: pre-wrap; margin-bottom: 20px; }
        .footer { background: #f8f9fa; text-align: center; padding: 15px; font-size: 12px; color: #888; border-top: 1px solid #eee; }
        a { color: #ff6600; text-decoration: none; word-break: break-all; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>${heading}</h2>
        </div>
        <div class="content">

          <div class="section-title">Lead Information</div>
          <table>
            ${isCareer ? `<tr><th>Applied Role</th><td><strong>${escapeHtml(role)}</strong></td></tr>` : ''}
            ${data.brochureName ? `<tr><th>Brochure</th><td><strong>${escapeHtml(data.brochureName)}</strong></td></tr>` : ''}
            <tr><th>Full Name</th><td><strong>${escapeHtml(name)}</strong></td></tr>
            ${company ? `<tr><th>Company Name</th><td>${escapeHtml(company)}</td></tr>` : ''}
            ${data.designation ? `<tr><th>Designation</th><td>${escapeHtml(data.designation)}</td></tr>` : ''}
            <tr><th>Email Address</th><td><a href="mailto:${safeEmailHref}">${escapeHtml(email)}</a></td></tr>
            <tr><th>Mobile Number</th><td><a href="tel:${safeTelHref}">${escapeHtml(mobile)}</a></td></tr>
            ${linkedin ? `<tr><th>LinkedIn Profile</th><td>${safeLinkedinHref ? `<a href="${safeLinkedinHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkedin)}</a>` : escapeHtml(linkedin)}</td></tr>` : ''}
            ${data.formSource ? `<tr><th>Form Source</th><td>${escapeHtml(data.formSource)}</td></tr>` : ''}
            ${data.isRepeatLead ? `<tr><th>Repeat Visitor</th><td><strong style="color:#d97706;">Yes (Previous inquiries found)</strong></td></tr>` : ''}
          </table>

          <div class="section-title">${isCareer ? 'Cover Letter / Remarks' : 'Requirements / Message'}</div>
          <div class="message-box">${isCareer ? escapeHtml(coverLetter || 'No cover letter provided.') : escapeHtml(requirements || 'No requirements specified.')}</div>

          <div class="section-title">Submission Context &amp; Source</div>
          <table>
            <tr><th>Submission Date &amp; Time</th><td>${escapeHtml(timeFormatted)}</td></tr>
            ${pageUrl ? `<tr><th>Page URL</th><td>${safePageHref ? `<a href="${safePageHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(pageUrl)}</a>` : escapeHtml(pageUrl)}</td></tr>` : ''}
            ${pagePath ? `<tr><th>Page Path</th><td><code>${escapeHtml(pagePath)}</code></td></tr>` : ''}
            ${pageTitle ? `<tr><th>Page Title</th><td>${escapeHtml(pageTitle)}</td></tr>` : ''}
            ${referrer ? `<tr><th>Traffic Referrer</th><td>${escapeHtml(referrer)}</td></tr>` : ''}
            ${utmSummary ? `<tr><th>UTM Source / Campaign</th><td>${escapeHtml(utmSummary)}</td></tr>` : ''}
            ${data.device?.type ? `<tr><th>Device / Browser</th><td>${escapeHtml(data.device.type)} &middot; ${escapeHtml(data.device.browser || '')} (${escapeHtml(data.device.os || '')})</td></tr>` : ''}
            ${locationSummary ? `<tr><th>Location</th><td>${escapeHtml(locationSummary)}</td></tr>` : ''}
            ${data.pagesVisitedCount ? `<tr><th>Session Journey</th><td>${Number(data.pagesVisitedCount) || 0} page(s) viewed before submitting</td></tr>` : ''}
          </table>

        </div>
        <div class="footer">
          Notification sent automatically from Tetrahedron Website Lead Management System.
        </div>
      </div>
    </body>
    </html>
  `;
}

export function formatAdminEmailText(data = {}) {
  const {
    name = '',
    company = '',
    email = '',
    mobile = '',
    requirements = '',
    role = '',
    linkedin = '',
    coverLetter = '',
    pageUrl = '',
    pagePath = '',
    pageTitle = '',
    referrer = '',
    submissionTime = '',
    formType = 'contact',
  } = data;

  const isCareer = formType === 'apply' || !!role;
  const isBrochure = formType === 'brochure';
  const categorySender = getDynamicSenderName(data);
  const timeFormatted = formatISTDate(submissionTime);
  const utmSummary = data.utm?.source
    ? `${data.utm.source}${data.utm.medium ? ` / ${data.utm.medium}` : ''}${data.utm.campaign ? ` (${data.utm.campaign})` : ''}`
    : '';
  const locationSummary = [data.geo?.city, data.geo?.region, data.geo?.country]
    .filter(Boolean)
    .join(', ');

  return `
==================================================
${isCareer ? `NEW JOB APPLICATION: ${role}` : isBrochure ? `BROCHURE DOWNLOAD LEAD: ${data.brochureName || categorySender}` : `NEW LEAD / ${categorySender.toUpperCase()} INQUIRY`}
==================================================

LEAD DETAILS:
--------------------------------------------------
${isCareer ? `Applied Role: ${role}\n` : ''}${data.brochureName ? `Brochure: ${data.brochureName}\n` : ''}Name: ${name}
${company ? `Company: ${company}\n` : ''}${data.designation ? `Designation: ${data.designation}\n` : ''}Email: ${email}
Mobile: ${mobile}
${linkedin ? `LinkedIn: ${linkedin}\n` : ''}${data.formSource ? `Form Source: ${data.formSource}\n` : ''}${data.isRepeatLead ? `Repeat Visitor: Yes (Previous inquiries found)\n` : ''}
${isCareer ? 'COVER LETTER:' : 'REQUIREMENTS / MESSAGE:'}
--------------------------------------------------
${isCareer ? coverLetter || 'No cover letter provided.' : requirements || 'No requirements specified.'}

SUBMISSION CONTEXT & SOURCE:
--------------------------------------------------
Submission Time: ${timeFormatted}
${pageUrl ? `Page URL: ${pageUrl}\n` : ''}${pagePath ? `Page Path: ${pagePath}\n` : ''}${pageTitle ? `Page Title: ${pageTitle}\n` : ''}${referrer ? `Referrer Source: ${referrer}\n` : ''}${utmSummary ? `UTM Source / Campaign: ${utmSummary}\n` : ''}${data.device?.type ? `Device / Browser: ${data.device.type} · ${data.device.browser || ''} (${data.device.os || ''})\n` : ''}${locationSummary ? `Location: ${locationSummary}\n` : ''}${data.pagesVisitedCount ? `Session Journey: ${data.pagesVisitedCount} page(s) viewed before submitting\n` : ''}==================================================
  `.trim();
}
