import { jsPDF } from 'jspdf';
import {
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  HERO_PILLARS,
  PROFILE,
} from '../data/profile';
import { getSiteUrl } from './getSiteUrl';

/**
 * Generates and immediately downloads a crisp, print-ready A4 PDF resume
 * styled in Boy Clintone Onoka's dark green, antique gold, and white palette.
 */
export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;

  // Color tokens
  const emerald: [number, number, number] = [13, 38, 29];
  const gold: [number, number, number] = [212, 175, 55];
  const goldDark: [number, number, number] = [140, 106, 25];
  const ink: [number, number, number] = [15, 31, 25];
  const muted: [number, number, number] = [70, 88, 80];
  const ruleColor: [number, number, number] = [214, 222, 217];

  // Header band
  doc.setFillColor(...emerald);
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Subtle gold bottom accent bar
  doc.setFillColor(...gold);
  doc.rect(0, 42, pageWidth, 1.4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.text(PROFILE.fullName, marginX, 20);

  doc.setTextColor(...gold);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(
    `${PROFILE.title}  |  ${PROFILE.tagline}`,
    marginX,
    27.5
  );

  const siteUrl = getSiteUrl();

  doc.setTextColor(225, 232, 228);
  doc.setFontSize(8.6);
  doc.text(
    `${PROFILE.email}   •   ${PROFILE.phone}   •   ${PROFILE.location}`,
    marginX,
    33.5
  );
  doc.setTextColor(...gold);
  doc.textWithLink(siteUrl, marginX, 38.8, { url: siteUrl });

  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 21) {
      doc.addPage();
      y = 18;
    }
  };

  const sectionHeading = (title: string) => {
    ensureSpace(12);
    doc.setTextColor(...emerald);
    doc.setFont('times', 'bold');
    doc.setFontSize(13.5);
    doc.text(title, marginX, y);
    y += 2;
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.5);
    doc.line(marginX, y, marginX + 26, y);
    doc.setDrawColor(...ruleColor);
    doc.setLineWidth(0.2);
    doc.line(marginX + 26, y, marginX + contentWidth, y);
    y += 6.5;
  };

  // Profile Summary
  sectionHeading('Executive Profile');
  doc.setTextColor(...ink);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const summaryLines = doc.splitTextToSize(PROFILE.aboutSummary, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.7 + 4;

  // Core Practice Areas (2x2 clean grid)
  const colW = (contentWidth - 8) / 2;
  HERO_PILLARS.forEach((pillar, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const px = marginX + col * (colW + 8);
    const py = y + row * 12;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...goldDark);
    doc.text(pillar.label, px, py);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...muted);
    doc.text(pillar.detail, px, py + 4.2);
  });
  y += 26;

  // Experience
  sectionHeading('Professional Experience');
  EXPERIENCE.forEach((item) => {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...emerald);
    doc.text(item.role, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...goldDark);
    doc.text(item.period, marginX + contentWidth, y, { align: 'right' });

    y += 4.6;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.2);
    doc.setTextColor(...muted);
    doc.text(`${item.organization}  ·  ${item.location}`, marginX, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...ink);
    item.highlights.forEach((point) => {
      const wrapped = doc.splitTextToSize(point, contentWidth - 4);
      ensureSpace(wrapped.length * 4.4 + 2);
      doc.setFillColor(...gold);
      doc.circle(marginX + 1.2, y - 1.1, 0.7, 'F');
      doc.text(wrapped, marginX + 4, y);
      y += wrapped.length * 4.3 + 1.4;
    });
    y += 3.5;
  });

  // Education
  sectionHeading('Education & Credentials');
  EDUCATION.forEach((edu) => {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...emerald);
    doc.text(edu.qualification, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...goldDark);
    doc.text(edu.period, marginX + contentWidth, y, { align: 'right' });

    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...muted);
    doc.text(`${edu.institution}  —  ${edu.details}`, marginX, y);
    y += 7;
  });

  // Core Competencies
  sectionHeading('Core Competencies');
  const skillCategories = Object.entries(CORE_SKILLS);
  const skillColWidth = (contentWidth - 10) / 3;
  ensureSpace(32);
  const startSkillY = y;
  skillCategories.forEach(([category, list], i) => {
    const sx = marginX + i * (skillColWidth + 5);
    let sy = startSkillY;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...emerald);
    doc.text(category, sx, sy);
    sy += 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...muted);
    list.forEach((skill) => {
      doc.text(`–  ${skill}`, sx, sy);
      sy += 4.2;
    });
  });

  // Repeating footer with website URL on every PDF page
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setDrawColor(...ruleColor);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageHeight - 15.5, marginX + contentWidth, pageHeight - 15.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...muted);
    doc.text(
      `${PROFILE.fullName} — Curriculum Vitae`,
      marginX,
      pageHeight - 11
    );
    doc.text(
      `Page ${page} of ${totalPages}`,
      marginX + contentWidth,
      pageHeight - 11,
      { align: 'right' }
    );
    doc.setFontSize(7.5);
    doc.setTextColor(...goldDark);
    doc.textWithLink(siteUrl, marginX, pageHeight - 6.6, {
      url: siteUrl,
    });
  }

  doc.save('Boy_Clintone_Onoka_CV.pdf');
}
