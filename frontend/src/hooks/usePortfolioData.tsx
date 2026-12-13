import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { portfolioApi } from '../services/api';
import {
  isPortfolioBundle,
  type PortfolioBundle,
  type PortfolioCounts,
  type PortfolioRecordsMap,
  type SiteContentMap,
} from '../data/types';
import { portfolioFallback } from '../data/portfolioFallback';

interface PortfolioContextValue {
  data: PortfolioBundle | null;
  siteContent: SiteContentMap;
  records: PortfolioRecordsMap;
  counts: PortfolioCounts;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const EMPTY_RECORDS: PortfolioRecordsMap = {
  qualifications: [],
  experience: [],
  subjects: [],
  research_areas: [],
  publications: [],
  funded_projects: [],
  research_profiles: [],
  achievements: [],
  workshops_attended: [],
  workshops_organized: [],
  seminars: [],
  evaluations: [],
  mentorship: [],
  memberships: [],
  reviewer_roles: [],
  responsibilities: [],
};

const EMPTY_COUNTS: PortfolioCounts = {
  qualifications: 0,
  experience: 0,
  subjects: 0,
  researchAreas: 0,
  publicationsTotal: 0,
  journalsAndPatents: 0,
  internationalConferences: 0,
  nationalConferences: 0,
  fundedProjects: 0,
  researchProfiles: 0,
  achievements: 0,
  workshopsAttended: 0,
  workshopsOrganized: 0,
  seminars: 0,
  evaluations: 0,
  mentorship: 0,
  memberships: 0,
  reviewerRoles: 0,
  responsibilities: 0,
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const PORTFOLIO_CACHE_KEY = 'arjun-portfolio-content-v1';

function getInitialData(): PortfolioBundle {
  try {
    const cached = window.localStorage.getItem(PORTFOLIO_CACHE_KEY);
    if (cached) {
      const parsed: unknown = JSON.parse(cached);
      if (isPortfolioBundle(parsed)) return parsed;
      console.warn('[PORTFOLIO] Cached portfolio data has an invalid shape.');
    }
  } catch (err) {
    console.warn('[PORTFOLIO] Unable to read cached portfolio data:', err);
  }

  return portfolioFallback;
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioBundle>(getInitialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchContent = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const bundle = await portfolioApi.getAllContent();
      setData(bundle);
      try {
        window.localStorage.setItem(PORTFOLIO_CACHE_KEY, JSON.stringify(bundle));
      } catch (err) {
        console.warn('[PORTFOLIO] Unable to cache refreshed portfolio data:', err);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to connect to portfolio backend.';
      setError(message);
      console.error('[PORTFOLIO] Live content refresh failed; continuing with saved portfolio data.', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchContent();
  }, [fetchContent]);

  const value: PortfolioContextValue = {
    data,
    siteContent: data?.siteContent || {},
    records: data?.records || EMPTY_RECORDS,
    counts: data?.counts || EMPTY_COUNTS,
    loading,
    error,
    refresh: fetchContent,
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolioData must be used inside PortfolioProvider');
  }
  return ctx;
}
