import { useCallback, useEffect, useMemo, useState } from 'react';
import { Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { getSectionConfig } from '../data/sectionSchemas';
import type { PortfolioRecord, SectionKey } from '../data/types';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';
import { adminApi, ApiError } from '../services/api';
import { RecordFormModal } from './RecordFormModal';

interface RecordSectionManagerProps {
  sectionKey: SectionKey;
  onChanged: () => void;
  onUnauthorized: () => void;
}

const PAGE_SIZE = 15;

export function RecordSectionManager({
  sectionKey,
  onChanged,
  onUnauthorized,
}: RecordSectionManagerProps) {
  const config = getSectionConfig(sectionKey);
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<PortfolioRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<PortfolioRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.listRecords(sectionKey);
      setRecords(res.records);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load records.');
    } finally {
      setLoading(false);
    }
  }, [sectionKey, onUnauthorized]);

  useEffect(() => {
    setSearchText('');
    setPage(1);
    setNotice(null);
    void loadRecords();
  }, [loadRecords]);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return records;
    return records.filter((rec) => {
      const hay = `${rec.title} ${JSON.stringify(rec.data)}`.toLowerCase();
      return hay.includes(q);
    });
  }, [records, searchText]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSave = async (payload: {
    title: string;
    data: Record<string, unknown>;
    imagePath: string | null;
    displayOrder: number;
  }) => {
    try {
      if (editingRecord) {
        const res = await adminApi.updateRecord(sectionKey, editingRecord.id, payload);
        setRecords((prev) =>
          prev.map((r) => (r.id === res.record.id ? res.record : r)).sort((a, b) => a.displayOrder - b.displayOrder)
        );
        setNotice(`Updated "${res.record.title}" successfully.`);
      } else {
        const res = await adminApi.createRecord(sectionKey, payload);
        setRecords((prev) => [...prev, res.record].sort((a, b) => a.displayOrder - b.displayOrder));
        setNotice(`Added "${res.record.title}" successfully.`);
      }
      onChanged();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      }
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete || deleting) return;
    setDeleting(true);
    setError(null);
    try {
      await adminApi.deleteRecord(sectionKey, confirmDelete.id);
      setRecords((prev) => prev.filter((r) => r.id !== confirmDelete.id));
      setNotice(`Deleted "${confirmDelete.title}".`);
      setConfirmDelete(null);
      onChanged();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to delete record.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
            Section Manager · {records.length} Records
          </p>
          <h2 className="mt-0.5 font-serif-editorial text-3xl text-text">
            {config.label}
          </h2>
          <p className="mt-1 text-xs text-text/72">{config.description}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingRecord(null);
            setModalOpen(true);
          }}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-primary-dark px-5 py-2 text-xs font-semibold text-text transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          <span>Add New {config.shortLabel}</span>
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between rounded-lg border border-border bg-light-blue px-4 py-2.5 text-xs font-semibold text-text"
        >
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="underline">
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border-2 border-primary bg-light-blue px-4 py-2.5 text-xs font-semibold text-text"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-light-blue p-3">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/72" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${config.label.toLowerCase()}...`}
            className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm text-text"
          />
        </div>
        <span className="text-xs font-medium text-text/72 tabular-nums">
          {filtered.length} matching · Page {safePage} of {totalPages}
        </span>
      </div>

      {loading ? (
        <div className="editorial-card p-8 text-center text-sm text-text/72">
          Loading {config.label}...
        </div>
      ) : filtered.length === 0 ? (
        <div className="editorial-card p-8 text-center text-sm text-text/72">
          No records found in this section. Click &ldquo;Add New&rdquo; to create one.
        </div>
      ) : (
        <div className="space-y-3">
          {pageItems.map((rec) => {
            const subline =
              (rec.data.venue as string) ||
              (rec.data.organization as string) ||
              (rec.data.institution as string) ||
              (rec.data.publisher as string) ||
              (rec.data.fundingAgency as string) ||
              (rec.data.url as string) ||
              (rec.data.evidenceCount as string) ||
              '';
            const metaLine =
              (rec.data.date as string) ||
              (rec.data.dateLabel as string) ||
              (rec.data.passingMonthYear as string) ||
              (rec.data.duration as string) ||
              (rec.data.from ? `${rec.data.from} — ${rec.data.to}` : '') ||
              '';

            return (
              <div
                key={rec.id}
                className="editorial-card flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3">
                  {rec.imagePath && (
                    <img
                      src={rec.imagePath}
                      alt={rec.title}
                      onError={(event) => hideFailedImage(event.currentTarget)}
                      onLoad={(event) => showLoadedImage(event.currentTarget)}
                      className="h-14 w-16 shrink-0 rounded border border-border object-cover"
                    />
                  )}
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-text/72">
                      <span className="tabular-nums">Order #{rec.displayOrder}</span>
                      {metaLine && <span>· {metaLine}</span>}
                    </div>
                    <h4 className="text-sm font-semibold text-text sm:text-base">
                      {rec.title}
                    </h4>
                    {subline && <p className="line-clamp-2 text-xs text-text/72">{subline}</p>}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingRecord(rec);
                      setModalOpen(true);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-light-blue px-3 py-1.5 text-xs font-semibold text-text hover:bg-primary-hover/24"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(rec)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-text hover:border-accent hover:bg-primary-hover/14"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="min-h-[38px] rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold text-text disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 text-xs font-semibold text-text/72 tabular-nums">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="min-h-[38px] rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold text-text disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {modalOpen && (
        <RecordFormModal
          config={config}
          initialRecord={editingRecord}
          defaultDisplayOrder={records.length + 1}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Deletion"
          className="fixed inset-0 z-50 flex items-center justify-center bg-text/40 p-4"
        >
          <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-white p-6 shadow-2xl">
            <h3 className="font-serif-editorial text-2xl text-text">
              Confirm Permanent Deletion
            </h3>
            <p className="text-sm text-text/88">
              Are you sure you want to delete{' '}
              <strong className="text-text">&ldquo;{confirmDelete.title}&rdquo;</strong>? This
              removes the record from PostgreSQL and the public portfolio.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDelete(null)}
                className="min-h-[40px] rounded-full border border-border px-4 py-2 text-xs font-semibold text-text"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="min-h-[40px] rounded-full bg-primary-dark px-5 py-2 text-xs font-semibold text-text"
              >
                {deleting ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
