import type { SectionKey } from './types';

export type FieldType = 'text' | 'textarea' | 'number' | 'select' | 'url' | 'string-list' | 'subprograms';

export interface FieldSchema {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  helpText?: string;
}

export interface SectionFormConfig {
  sectionKey: SectionKey;
  label: string;
  shortLabel: string;
  description: string;
  defaultAssetCategory: string;
  titleField: string;
  fields: FieldSchema[];
}

export const SECTION_CONFIGS: SectionFormConfig[] = [
  {
    sectionKey: 'publications',
    label: 'Publications & Patents',
    shortLabel: 'Publications',
    description: 'Journals, Indian Patents, International & National Conference papers.',
    defaultAssetCategory: 'publications',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Paper / Patent Title', type: 'textarea', required: true },
      {
        key: 'category',
        label: 'Publication Category',
        type: 'select',
        required: true,
        options: [
          { value: 'journal', label: 'Journal / Patent' },
          { value: 'international-conference', label: 'International Conference' },
          { value: 'national-conference', label: 'National Conference' },
        ],
      },
      {
        key: 'recordType',
        label: 'Record Type',
        type: 'select',
        required: true,
        options: [
          { value: 'Publication', label: 'Publication' },
          { value: 'Design Patent', label: 'Design Patent' },
          { value: 'Utility Patent', label: 'Utility Patent' },
        ],
      },
      { key: 'authors', label: 'Author(s) / Applicant(s)', type: 'textarea', required: true },
      { key: 'venue', label: 'Journal / Conference / Patent Office', type: 'textarea', required: true },
      { key: 'date', label: 'Publication Date / Month & Year', type: 'text', required: true, placeholder: 'e.g. July 2026' },
      { key: 'year', label: 'Year (Numeric)', type: 'number', placeholder: 'e.g. 2026' },
      { key: 'volume', label: 'Volume / Issue', type: 'text', placeholder: 'e.g. Vol. 347' },
      { key: 'pages', label: 'Pages', type: 'text', placeholder: 'e.g. 1-13' },
      { key: 'isbn', label: 'ISBN / Application No.', type: 'text' },
      { key: 'doi', label: 'DOI Link', type: 'url', placeholder: 'https://doi.org/...' },
      { key: 'url', label: 'External URL (if no DOI)', type: 'url', placeholder: 'https://...' },
      { key: 'organizer', label: 'Organizer / Publisher', type: 'text' },
    ],
  },
  {
    sectionKey: 'achievements',
    label: 'Achievements & Awards',
    shortLabel: 'Achievements',
    description: 'Best Paper Awards, IIT Bombay Excellence, Patents, and 100% Pass Results.',
    defaultAssetCategory: 'achievements',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Achievement Title', type: 'text', required: true },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        required: true,
        options: [
          { value: 'Best Paper Awards', label: 'Best Paper Awards' },
          { value: 'Academic Recognition', label: 'Academic Recognition' },
          { value: 'Teaching Achievements', label: 'Teaching Achievements' },
          { value: 'Professional Recognition', label: 'Professional Recognition' },
          { value: 'Institutional Contributions', label: 'Institutional Contributions' },
          { value: 'Competition and Evaluation Activities', label: 'Competition and Evaluation Activities' },
          { value: 'Additional Achievements', label: 'Additional Achievements' },
        ],
      },
      { key: 'year', label: 'Year', type: 'number', required: true },
      { key: 'dateLabel', label: 'Date / Term Label', type: 'text', required: true, placeholder: 'e.g. 25–26 March 2026' },
      { key: 'organization', label: 'Awarding Organization / Institution', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'subItems', label: 'Sub-items (one per line, optional)', type: 'string-list' },
    ],
  },
  {
    sectionKey: 'qualifications',
    label: 'Academic Qualifications',
    shortLabel: 'Qualifications',
    description: 'Degrees, specializations, institutions, boards, and distinctions.',
    defaultAssetCategory: 'qualifications',
    titleField: 'degree',
    fields: [
      { key: 'degree', label: 'Degree', type: 'text', required: true, placeholder: 'e.g. Ph.D' },
      { key: 'specialization', label: 'Specialization', type: 'text', required: true, placeholder: 'e.g. ICE' },
      { key: 'institution', label: 'Institution', type: 'text', required: true },
      { key: 'universityOrBoard', label: 'University / Board', type: 'text', required: true },
      { key: 'passingMonthYear', label: 'Month & Year of Passing', type: 'text', required: true },
      { key: 'percentage', label: 'Percentage / CGPA', type: 'text', placeholder: 'e.g. 81 or -' },
      { key: 'classification', label: 'Class / Distinction', type: 'text', placeholder: 'e.g. First class with Distinction' },
    ],
  },
  {
    sectionKey: 'experience',
    label: 'Professional Experience',
    shortLabel: 'Experience',
    description: 'Academic appointments and teaching progression.',
    defaultAssetCategory: 'overview',
    titleField: 'designation',
    fields: [
      { key: 'designation', label: 'Designation', type: 'text', required: true },
      { key: 'institution', label: 'Institution', type: 'text', required: true },
      { key: 'university', label: 'University', type: 'text', required: true },
      { key: 'from', label: 'From Date', type: 'text', required: true, placeholder: 'e.g. 16.12.2018' },
      { key: 'to', label: 'To Date', type: 'text', required: true, placeholder: 'e.g. Till Date' },
    ],
  },
  {
    sectionKey: 'subjects',
    label: 'Subjects Handled',
    shortLabel: 'Subjects',
    description: 'Undergraduate, postgraduate, lab, and value-added courses taught.',
    defaultAssetCategory: 'other',
    titleField: 'courseName',
    fields: [
      { key: 'courseName', label: 'Course / Laboratory Title', type: 'text', required: true },
      { key: 'codeLabel', label: 'Display Tag (optional)', type: 'text', placeholder: 'e.g. COURSE 35' },
    ],
  },
  {
    sectionKey: 'research_areas',
    label: 'Research Areas',
    shortLabel: 'Research Areas',
    description: 'Core domains of scientific investigation.',
    defaultAssetCategory: 'research',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Research Domain Title', type: 'text', required: true },
      { key: 'summary', label: 'Domain Summary', type: 'textarea', required: true },
      { key: 'evidenceCount', label: 'Evidence Highlight', type: 'text', required: true, placeholder: 'e.g. 2 Patents + 15+ papers' },
    ],
  },
  {
    sectionKey: 'funded_projects',
    label: 'Funded Projects',
    shortLabel: 'Funded Projects',
    description: 'Sponsored research grants and innovation projects.',
    defaultAssetCategory: 'research',
    titleField: 'projectName',
    fields: [
      { key: 'projectName', label: 'Project Name', type: 'textarea', required: true },
      { key: 'investigatorsOrStudents', label: 'Investigator(s) / Student Names', type: 'text', required: true },
      { key: 'fundingAgency', label: 'Funding Agency / Scheme', type: 'text', required: true },
      { key: 'amount', label: 'Grant Amount', type: 'text', required: true },
      { key: 'duration', label: 'Duration', type: 'text', required: true },
    ],
  },
  {
    sectionKey: 'research_profiles',
    label: 'Research Profiles',
    shortLabel: 'Research Profiles',
    description: 'Google Scholar, ORCID, Scopus, Web of Science, LinkedIn, etc.',
    defaultAssetCategory: 'other',
    titleField: 'organization',
    fields: [
      { key: 'organization', label: 'Platform / Organization', type: 'text', required: true },
      { key: 'url', label: 'Profile URL', type: 'url', required: true, placeholder: 'https://...' },
    ],
  },
  {
    sectionKey: 'workshops_attended',
    label: 'FDPs & Workshops Attended',
    shortLabel: 'Workshops Attended',
    description: 'Programs, STTPs, FDPs, and refresher courses attended.',
    defaultAssetCategory: 'workshops',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Program Title', type: 'textarea', required: true },
      { key: 'organization', label: 'Organizing Institution', type: 'textarea', required: true },
      { key: 'date', label: 'Date(s)', type: 'text', required: true },
      { key: 'year', label: 'Year (Numeric)', type: 'number' },
    ],
  },
  {
    sectionKey: 'workshops_organized',
    label: 'FDPs & Workshops Organized',
    shortLabel: 'Workshops Organized',
    description: 'Symposiums, FDPs, and workshops coordinated or organized.',
    defaultAssetCategory: 'workshops',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Program Title', type: 'textarea', required: true },
      { key: 'date', label: 'Date(s)', type: 'text', required: true },
      { key: 'year', label: 'Year (Numeric)', type: 'number' },
      { key: 'subPrograms', label: 'Nested Tracks / Sub-programs', type: 'subprograms' },
    ],
  },
  {
    sectionKey: 'seminars',
    label: 'Seminars & Guest Lectures',
    shortLabel: 'Seminars',
    description: 'Invited talks, keynote sessions, and guest lectures presented.',
    defaultAssetCategory: 'other',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Seminar / Lecture Title', type: 'textarea', required: true },
      { key: 'venue', label: 'Venue / Institution', type: 'textarea', required: true },
      { key: 'date', label: 'Date', type: 'text', required: true },
      { key: 'year', label: 'Year (Numeric)', type: 'number' },
    ],
  },
  {
    sectionKey: 'evaluations',
    label: 'Evaluations & Other Activities',
    shortLabel: 'Evaluations',
    description: 'National hackathon & competition evaluator appointments.',
    defaultAssetCategory: 'other',
    titleField: 'event',
    fields: [
      { key: 'event', label: 'Event Name', type: 'text', required: true },
      { key: 'role', label: 'Role', type: 'text', required: true },
      { key: 'monthYear', label: 'Month & Year', type: 'text', required: true },
    ],
  },
  {
    sectionKey: 'mentorship',
    label: 'Mentorship Details',
    shortLabel: 'Mentorship',
    description: 'Hackathon mentorship, IBM PBL, and MSME expert committees.',
    defaultAssetCategory: 'other',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Mentorship Program / Title', type: 'textarea', required: true },
      { key: 'organization', label: 'Organization', type: 'text', required: true },
      { key: 'duration', label: 'Duration / Date', type: 'text', required: true },
    ],
  },
  {
    sectionKey: 'memberships',
    label: 'Professional Memberships',
    shortLabel: 'Memberships',
    description: 'Lifetime and professional society memberships.',
    defaultAssetCategory: 'other',
    titleField: 'body',
    fields: [
      { key: 'body', label: 'Society Acronym', type: 'text', required: true, placeholder: 'e.g. ISTE' },
      { key: 'fullName', label: 'Full Society Name', type: 'text', required: true },
      { key: 'membershipId', label: 'Membership ID', type: 'text', required: true },
    ],
  },
  {
    sectionKey: 'reviewer_roles',
    label: 'Peer Reviewer Roles',
    shortLabel: 'Peer Reviewer',
    description: 'International journals and conference peer review service.',
    defaultAssetCategory: 'publications',
    titleField: 'journalOrConference',
    fields: [
      { key: 'journalOrConference', label: 'Journal / Conference Name', type: 'textarea', required: true },
      { key: 'publisher', label: 'Publisher', type: 'text', required: true },
    ],
  },
  {
    sectionKey: 'responsibilities',
    label: 'Institutional Responsibilities',
    shortLabel: 'Responsibilities',
    description: 'University, college, and departmental administrative roles.',
    defaultAssetCategory: 'responsibilities',
    titleField: 'roleTitle',
    fields: [
      { key: 'roleTitle', label: 'Role & Period Description', type: 'textarea', required: true },
      { key: 'roleCode', label: 'Role Code (optional)', type: 'text', placeholder: 'e.g. ROLE 45' },
    ],
  },
];

export function getSectionConfig(key: SectionKey): SectionFormConfig {
  const found = SECTION_CONFIGS.find((c) => c.sectionKey === key);
  if (!found) {
    throw new Error(`Unknown section key: ${key}`);
  }
  return found;
}
