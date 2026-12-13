export type SectionKey =
  | 'qualifications'
  | 'experience'
  | 'subjects'
  | 'research_areas'
  | 'publications'
  | 'funded_projects'
  | 'research_profiles'
  | 'achievements'
  | 'workshops_attended'
  | 'workshops_organized'
  | 'seminars'
  | 'evaluations'
  | 'mentorship'
  | 'memberships'
  | 'reviewer_roles'
  | 'responsibilities';

export interface PortfolioRecord<TData = Record<string, unknown>> {
  id: string;
  sectionKey: SectionKey;
  title: string;
  data: TData;
  imagePath: string | null;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface QualificationData {
  degree: string;
  specialization: string;
  institution: string;
  universityOrBoard: string;
  passingMonthYear: string;
  percentage: string;
  classification: string;
}

export interface ExperienceData {
  institution: string;
  university: string;
  designation: string;
  from: string;
  to: string;
}

export interface SubjectData {
  courseName: string;
  codeLabel?: string;
}

export interface ResearchAreaData {
  title: string;
  summary: string;
  evidenceCount: string;
}

export type PublicationCategory = 'national-conference' | 'international-conference' | 'journal';

export interface PublicationData {
  sourceNo?: string;
  category: PublicationCategory;
  recordType: string;
  title: string;
  authors: string;
  venue: string;
  date: string;
  year: number | null;
  pages?: string | null;
  isbn?: string | null;
  doi?: string | null;
  url?: string | null;
  organizer?: string | null;
  volume?: string | null;
  rawText?: string;
}

export interface FundedProjectData {
  sourceNo?: string;
  projectName: string;
  investigatorsOrStudents: string;
  fundingAgency: string;
  amount: string;
  duration: string;
}

export interface ResearchProfileData {
  sourceNo?: string;
  organization: string;
  url: string;
}

export interface AchievementData {
  year: number;
  dateLabel: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  subItems?: string[];
}

export interface WorkshopAttendedData {
  sourceNo?: string;
  title: string;
  date: string;
  organization: string;
  year: number | null;
}

export interface WorkshopOrganizedSubProgram {
  title: string;
  date: string;
}

export interface WorkshopOrganizedData {
  sourceNo?: string;
  title: string;
  date: string;
  year: number | null;
  subPrograms?: WorkshopOrganizedSubProgram[];
}

export interface SeminarData {
  sourceNo?: string;
  title: string;
  venue: string;
  date: string;
  year: number | null;
}

export interface EvaluationData {
  sourceNo?: string;
  event: string;
  role: string;
  monthYear: string;
}

export interface MentorshipData {
  sourceNo?: string;
  title: string;
  organization: string;
  duration: string;
}

export interface MembershipData {
  sourceNo?: string;
  body: string;
  fullName: string;
  membershipId: string;
  raw?: string;
}

export interface ReviewerRoleData {
  sourceNo?: string;
  journalOrConference: string;
  publisher: string;
}

export interface ResponsibilityData {
  roleTitle: string;
  roleCode?: string;
}

export interface PortfolioCounts {
  qualifications: number;
  experience: number;
  subjects: number;
  researchAreas: number;
  publicationsTotal: number;
  journalsAndPatents: number;
  internationalConferences: number;
  nationalConferences: number;
  fundedProjects: number;
  researchProfiles: number;
  achievements: number;
  workshopsAttended: number;
  workshopsOrganized: number;
  seminars: number;
  evaluations: number;
  mentorship: number;
  memberships: number;
  reviewerRoles: number;
  responsibilities: number;
}

export interface PortfolioRecordsMap {
  qualifications: PortfolioRecord<QualificationData>[];
  experience: PortfolioRecord<ExperienceData>[];
  subjects: PortfolioRecord<SubjectData>[];
  research_areas: PortfolioRecord<ResearchAreaData>[];
  publications: PortfolioRecord<PublicationData>[];
  funded_projects: PortfolioRecord<FundedProjectData>[];
  research_profiles: PortfolioRecord<ResearchProfileData>[];
  achievements: PortfolioRecord<AchievementData>[];
  workshops_attended: PortfolioRecord<WorkshopAttendedData>[];
  workshops_organized: PortfolioRecord<WorkshopOrganizedData>[];
  seminars: PortfolioRecord<SeminarData>[];
  evaluations: PortfolioRecord<EvaluationData>[];
  mentorship: PortfolioRecord<MentorshipData>[];
  memberships: PortfolioRecord<MembershipData>[];
  reviewer_roles: PortfolioRecord<ReviewerRoleData>[];
  responsibilities: PortfolioRecord<ResponsibilityData>[];
}

export type SiteContentMap = Record<string, string>;

export interface PortfolioBundle {
  siteContent: SiteContentMap;
  records: PortfolioRecordsMap;
  counts: PortfolioCounts;
}

const PORTFOLIO_SECTIONS: SectionKey[] = [
  'qualifications',
  'experience',
  'subjects',
  'research_areas',
  'publications',
  'funded_projects',
  'research_profiles',
  'achievements',
  'workshops_attended',
  'workshops_organized',
  'seminars',
  'evaluations',
  'mentorship',
  'memberships',
  'reviewer_roles',
  'responsibilities',
];

const PORTFOLIO_COUNT_FIELDS: (keyof PortfolioCounts)[] = [
  'qualifications',
  'experience',
  'subjects',
  'researchAreas',
  'publicationsTotal',
  'journalsAndPatents',
  'internationalConferences',
  'nationalConferences',
  'fundedProjects',
  'researchProfiles',
  'achievements',
  'workshopsAttended',
  'workshopsOrganized',
  'seminars',
  'evaluations',
  'mentorship',
  'memberships',
  'reviewerRoles',
  'responsibilities',
];

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPortfolioRecord(value: unknown, section: SectionKey): boolean {
  if (!isObjectRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    value.sectionKey === section &&
    typeof value.title === 'string' &&
    isObjectRecord(value.data) &&
    (value.imagePath === null || typeof value.imagePath === 'string') &&
    typeof value.displayOrder === 'number' &&
    Number.isFinite(value.displayOrder)
  );
}

export function isPortfolioBundle(value: unknown): value is PortfolioBundle {
  if (!isObjectRecord(value)) return false;
  const { siteContent, records, counts } = value;
  if (!isObjectRecord(siteContent) || !isObjectRecord(records) || !isObjectRecord(counts)) {
    return false;
  }

  return (
    Object.values(siteContent).every((item) => typeof item === 'string') &&
    PORTFOLIO_SECTIONS.every(
      (section) =>
        Array.isArray(records[section]) &&
        records[section].every((record) => isPortfolioRecord(record, section))
    ) &&
    PORTFOLIO_COUNT_FIELDS.every(
      (field) =>
        typeof counts[field] === 'number' &&
        Number.isFinite(counts[field]) &&
        counts[field] >= 0
    )
  );
}

export interface SiteContentItem {
  id: string;
  contentKey: string;
  sectionGroup: string;
  label: string;
  contentType: 'text' | 'textarea' | 'json';
  contentValue: string;
  updatedAt: string;
}
