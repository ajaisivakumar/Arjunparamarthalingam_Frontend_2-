import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, FileText, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SECTION_CONFIGS } from '../data/sectionSchemas';
import type { SectionKey } from '../data/types';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { adminApi, ApiError, type AdminOverviewResponse } from '../services/api';
import { useRouteSEO } from '../utils/seo';
import { AdminLogin } from './AdminLogin';
import { RecordSectionManager } from './RecordSectionManager';
import { SiteContentEditor } from './SiteContentEditor';

type AdminView = 'overview' | 'site-content' | SectionKey;

export function AdminDashboard() {
  useRouteSEO({
    title: 'Admin CMS',
    description: 'Private content management dashboard for Dr. P. Arjun academic portfolio.',
    path: '/admin',
    noindex: true,
  });

  const { refresh: refreshPublicPortfolio } = usePortfolioData();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminId, setAdminId] = useState<string | null>(null);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<AdminView>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);

  const loadOverview = useCallback(async () => {
    try {
      const ov = await adminApi.overview();
      setOverview(ov);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAdminId(null);
        setSessionNotice('Your admin session expired. Please sign in again.');
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    adminApi
      .me()
      .then((res) => {
        if (!active) return;
        setAdminId(res.admin.id);
        void loadOverview();
      })
      .catch(() => {
        if (!active) return;
        setAdminId(null);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [loadOverview]);

  const handleDataChanged = useCallback(() => {
    void loadOverview();
    void refreshPublicPortfolio();
  }, [loadOverview, refreshPublicPortfolio]);

  const handleUnauthorized = useCallback(() => {
    setAdminId(null);
    setSessionNotice('Your session has expired. Please sign in again.');
  }, []);

  const handleLogout = async () => {
    try {
      await adminApi.logout();
    } finally {
      setAdminId(null);
      setSessionNotice(null);
    }
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <p className="text-sm font-medium text-text/72">Verifying administrator session...</p>
      </div>
    );
  }

  if (!adminId) {
    return (
      <AdminLogin
        sessionNotice={sessionNotice}
        onSuccess={(id) => {
          setAdminId(id);
          setSessionNotice(null);
          void loadOverview();
        }}
      />
    );
  }

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between space-y-6 p-4">
      <div className="space-y-5">
        <div className="border-b border-border pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text/72">
            Admin CMS
          </p>
          <p className="mt-0.5 font-serif-editorial text-2xl text-text">Dr. P. Arjun</p>
          <p className="text-xs text-text/72">Signed in as {adminId}</p>
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setActiveView('overview');
              setMobileMenuOpen(false);
            }}
            className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
              activeView === 'overview'
                ? 'bg-primary-dark text-text'
                : 'text-text hover:bg-primary-hover/18'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span>Overview</span>
            </span>
            {overview && <span className="tabular-nums">{overview.totalRecords}</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveView('site-content');
              setMobileMenuOpen(false);
            }}
            className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
              activeView === 'site-content'
                ? 'bg-primary-dark text-text'
                : 'text-text hover:bg-primary-hover/18'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Website Text &amp; Bio</span>
            </span>
            {overview && <span className="tabular-nums">{overview.siteContentCount}</span>}
          </button>
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-text/72">
            Portfolio Sections (16)
          </p>
          {SECTION_CONFIGS.map((cfg) => {
            const active = activeView === cfg.sectionKey;
            const count = overview?.sectionCounts?.[cfg.sectionKey] ?? 0;
            return (
              <button
                key={cfg.sectionKey}
                type="button"
                onClick={() => {
                  setActiveView(cfg.sectionKey);
                  setMobileMenuOpen(false);
                }}
                className={`flex min-h-[38px] w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                  active
                    ? 'bg-primary-dark font-semibold text-text'
                    : 'text-text hover:bg-primary-hover/18'
                }`}
              >
                <span className="truncate pr-2">{cfg.shortLabel}</span>
                <span className="shrink-0 tabular-nums opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-text hover:bg-primary-hover/16"
        >
          <span>View Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-primary-dark px-3 py-2 text-xs font-semibold text-text hover:opacity-90"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Admin Top Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-white px-4 py-3 lg:hidden">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text/72">
            Admin CMS
          </p>
          <p className="font-serif-editorial text-xl text-text">Dr. P. Arjun</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle admin menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto bg-white lg:hidden">
          {SidebarContent}
        </div>
      )}

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-border bg-light-blue lg:block">
          <div className="sticky top-0 max-h-screen overflow-y-auto">{SidebarContent}</div>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {activeView === 'overview' && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                  Portfolio Control Center
                </p>
                <h1 className="mt-1 font-serif-editorial text-4xl text-text">
                  Database Overview
                </h1>
                <p className="mt-1 text-sm text-text/72">
                  Live counts from Neon PostgreSQL. Select any category below to add, edit, reorder, or delete records.
                </p>
              </div>

              {overview && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setActiveView('site-content')}
                    className="editorial-surface-icy p-5 text-left transition hover:border-accent"
                  >
                    <p className="font-serif-editorial text-4xl text-text tabular-nums">
                      {overview.siteContentCount}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-text">
                      Editable Website Text Fields
                    </p>
                    <p className="mt-1 text-xs text-text/72">
                      Hero, biography, Ph.D. details, section headings, contact &amp; footer
                    </p>
                  </button>

                  {SECTION_CONFIGS.map((cfg) => (
                    <button
                      key={cfg.sectionKey}
                      type="button"
                      onClick={() => setActiveView(cfg.sectionKey)}
                      className="editorial-card p-5 text-left"
                    >
                      <p className="font-serif-editorial text-4xl text-text tabular-nums">
                        {overview.sectionCounts[cfg.sectionKey] ?? 0}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-text">{cfg.label}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-text/72">{cfg.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeView === 'site-content' && (
            <SiteContentEditor
              onChanged={handleDataChanged}
              onUnauthorized={handleUnauthorized}
            />
          )}

          {activeView !== 'overview' && activeView !== 'site-content' && (
            <RecordSectionManager
              sectionKey={activeView}
              onChanged={handleDataChanged}
              onUnauthorized={handleUnauthorized}
            />
          )}
        </main>
      </div>
    </div>
  );
}
