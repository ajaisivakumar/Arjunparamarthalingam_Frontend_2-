import { useCallback, useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import type { SiteContentItem } from '../data/types';
import { adminApi, ApiError } from '../services/api';

interface SiteContentEditorProps {
  onChanged: () => void;
  onUnauthorized: () => void;
}

const GROUP_LABELS: Record<string, string> = {
  profile: 'Professor Identity & IDs',
  homepage: 'Homepage Headings & Introductions',
  about: 'About & Ph.D. Dissertation Details',
  research: 'Research Section Copy',
  publications: 'Publications Section Copy',
  achievements: 'Achievements Section Copy',
  workshops: 'Workshops Section Copy',
  contact: 'Contact Details & Copy',
  footer: 'Footer Text',
};

export function SiteContentEditor({ onChanged, onUnauthorized }: SiteContentEditorProps) {
  const [items, setItems] = useState<SiteContentItem[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadContent = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.listSiteContent();
      setItems(res.items);
      const initial: Record<string, string> = {};
      for (const it of res.items) {
        initial[it.contentKey] = it.contentValue;
      }
      setDrafts(initial);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Unable to load website text.');
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized]);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  const handleSaveItem = async (item: SiteContentItem) => {
    if (savingKey) return;
    setSavingKey(item.contentKey);
    setNotice(null);
    setError(null);
    try {
      const res = await adminApi.updateSiteContent(
        item.contentKey,
        drafts[item.contentKey] ?? ''
      );
      setItems((prev) =>
        prev.map((p) => (p.contentKey === res.item.contentKey ? res.item : p))
      );
      setNotice(`Saved "${item.label}".`);
      onChanged();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(err instanceof Error ? err.message : 'Unable to save field.');
    } finally {
      setSavingKey(null);
    }
  };

  if (loading) {
    return (
      <div className="editorial-card p-8 text-center text-sm text-text/72">
        Loading editable website copy...
      </div>
    );
  }

  const groups = Array.from(new Set(items.map((i) => i.sectionGroup)));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
          Website Copy &amp; Metadata · {items.length} Fields
        </p>
        <h2 className="mt-0.5 font-serif-editorial text-3xl text-text">
          Edit Website Text
        </h2>
        <p className="mt-1 text-xs text-text/72">
          Update headings, biography paragraphs, Ph.D. metadata, contact details, and footer copy without touching source code.
        </p>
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

      {groups.map((grp) => {
        const groupItems = items.filter((i) => i.sectionGroup === grp);
        return (
          <section key={grp} className="editorial-surface-icy space-y-4 p-5 sm:p-6">
            <h3 className="font-serif-editorial text-2xl text-text">
              {GROUP_LABELS[grp] || grp}
            </h3>

            <div className="space-y-4">
              {groupItems.map((item) => {
                const currentVal = drafts[item.contentKey] ?? '';
                const isDirty = currentVal !== item.contentValue;
                const isSaving = savingKey === item.contentKey;
                return (
                  <div
                    key={item.contentKey}
                    className="rounded-lg border border-border bg-white p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`sc-${item.contentKey}`}
                        className="text-xs font-semibold text-text"
                      >
                        {item.label}
                      </label>
                      <span className="text-[10px] font-medium text-text/72">
                        {item.contentKey}
                      </span>
                    </div>

                    {item.contentType === 'textarea' ? (
                      <textarea
                        id={`sc-${item.contentKey}`}
                        rows={3}
                        value={currentVal}
                        onChange={(e) =>
                          setDrafts((prev) => ({ ...prev, [item.contentKey]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                      />
                    ) : (
                      <input
                        id={`sc-${item.contentKey}`}
                        type="text"
                        value={currentVal}
                        onChange={(e) =>
                          setDrafts((prev) => ({ ...prev, [item.contentKey]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                      />
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-text/72">
                        {isDirty ? 'Unsaved edits' : 'Saved'}
                      </span>
                      <div className="flex gap-2">
                        {isDirty && (
                          <button
                            type="button"
                            onClick={() =>
                              setDrafts((prev) => ({
                                ...prev,
                                [item.contentKey]: item.contentValue,
                              }))
                            }
                            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text/72 hover:text-primary-dark"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={!isDirty || isSaving}
                          onClick={() => handleSaveItem(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-dark px-4 py-1.5 text-xs font-semibold text-text disabled:opacity-45"
                        >
                          <Save className="h-3.5 w-3.5" />
                          <span>{isSaving ? 'Saving...' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
