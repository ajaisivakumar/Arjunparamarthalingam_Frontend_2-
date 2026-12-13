import { useState, type FormEvent } from 'react';
import { Image as ImageIcon, Plus, Trash2, X } from 'lucide-react';
import type { SectionFormConfig } from '../data/sectionSchemas';
import type { PortfolioRecord, WorkshopOrganizedSubProgram } from '../data/types';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';
import { AssetPickerModal } from './AssetPickerModal';

interface RecordFormModalProps {
  config: SectionFormConfig;
  initialRecord?: PortfolioRecord | null;
  defaultDisplayOrder: number;
  onSave: (payload: {
    title: string;
    data: Record<string, unknown>;
    imagePath: string | null;
    displayOrder: number;
  }) => Promise<void>;
  onClose: () => void;
}

export function RecordFormModal({
  config,
  initialRecord,
  defaultDisplayOrder,
  onSave,
  onClose,
}: RecordFormModalProps) {
  const [formData, setFormData] = useState<Record<string, unknown>>(() => {
    const base: Record<string, unknown> = initialRecord?.data ? { ...initialRecord.data } : {};
    for (const field of config.fields) {
      if (base[field.key] === undefined) {
        if (field.type === 'select' && field.options?.length) {
          base[field.key] = field.options[0].value;
        } else if (field.type === 'string-list') {
          base[field.key] = [];
        } else if (field.type === 'subprograms') {
          base[field.key] = [];
        } else {
          base[field.key] = '';
        }
      }
    }
    return base;
  });

  const [imagePath, setImagePath] = useState<string | null>(initialRecord?.imagePath || null);
  const [displayOrder, setDisplayOrder] = useState<number>(
    initialRecord?.displayOrder ?? defaultDisplayOrder
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = (key: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    // Basic required validation
    for (const field of config.fields) {
      if (field.required) {
        const val = formData[field.key];
        if (val === undefined || val === null || String(val).trim() === '') {
          setError(`${field.label} is required.`);
          return;
        }
      }
    }

    const cleaned: Record<string, unknown> = { ...formData };
    for (const field of config.fields) {
      if (field.type === 'number') {
        const raw = cleaned[field.key];
        cleaned[field.key] = raw === '' || raw === null || raw === undefined ? null : Number(raw);
      }
    }

    const titleRaw = cleaned[config.titleField];
    const derivedTitle =
      typeof titleRaw === 'string' && titleRaw.trim()
        ? titleRaw.trim()
        : initialRecord?.title || config.shortLabel;

    setSubmitting(true);
    try {
      await onSave({
        title: derivedTitle,
        data: cleaned,
        imagePath,
        displayOrder: Number.isFinite(displayOrder) ? displayOrder : defaultDisplayOrder,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save record.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initialRecord ? `Edit ${config.shortLabel}` : `Add ${config.shortLabel}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/40 p-3 sm:p-4"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72">
              {config.label}
            </p>
            <h3 className="font-serif-editorial text-2xl text-text">
              {initialRecord ? 'Edit Record' : 'Add New Record'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text hover:bg-primary-hover/18"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto p-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border-2 border-primary bg-light-blue px-4 py-2.5 text-xs font-semibold text-text"
            >
              {error}
            </div>
          )}

          {config.fields.map((field) => {
            const val = formData[field.key];

            if (field.type === 'textarea') {
              return (
                <div key={field.key} className="space-y-1">
                  <label className="block text-xs font-semibold text-text">
                    {field.label} {field.required && <span className="text-text/72">*</span>}
                  </label>
                  <textarea
                    rows={3}
                    required={field.required}
                    value={String(val ?? '')}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                  />
                </div>
              );
            }

            if (field.type === 'select') {
              return (
                <div key={field.key} className="space-y-1">
                  <label className="block text-xs font-semibold text-text">
                    {field.label} {field.required && <span className="text-text/72">*</span>}
                  </label>
                  <select
                    required={field.required}
                    value={String(val ?? '')}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            }

            if (field.type === 'string-list') {
              const list = Array.isArray(val) ? (val as string[]) : [];
              return (
                <div key={field.key} className="space-y-1">
                  <label className="block text-xs font-semibold text-text">
                    {field.label}
                  </label>
                  <textarea
                    rows={3}
                    value={list.join('\n')}
                    onChange={(e) =>
                      updateField(
                        field.key,
                        e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean)
                      )
                    }
                    placeholder="Enter one item per line"
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                  />
                </div>
              );
            }

            if (field.type === 'subprograms') {
              const subs = Array.isArray(val) ? (val as WorkshopOrganizedSubProgram[]) : [];
              return (
                <div key={field.key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-text">
                      {field.label}
                    </label>
                    <button
                      type="button"
                      onClick={() => updateField(field.key, [...subs, { title: '', date: '' }])}
                      className="inline-flex items-center gap-1 rounded border border-border px-2.5 py-1 text-[11px] font-semibold text-text hover:bg-primary-hover/16"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Sub-program</span>
                    </button>
                  </div>
                  {subs.map((sp, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Sub-program title"
                        value={sp.title}
                        onChange={(e) => {
                          const next = [...subs];
                          next[i] = { ...next[i], title: e.target.value };
                          updateField(field.key, next);
                        }}
                        className="flex-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-text"
                      />
                      <input
                        type="text"
                        placeholder="Date"
                        value={sp.date}
                        onChange={(e) => {
                          const next = [...subs];
                          next[i] = { ...next[i], date: e.target.value };
                          updateField(field.key, next);
                        }}
                        className="w-36 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-text"
                      />
                      <button
                        type="button"
                        onClick={() => updateField(field.key, subs.filter((_, idx) => idx !== i))}
                        aria-label="Remove sub-program"
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-text/72 hover:text-primary-dark"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              );
            }

            return (
              <div key={field.key} className="space-y-1">
                <label className="block text-xs font-semibold text-text">
                  {field.label} {field.required && <span className="text-text/72">*</span>}
                </label>
                <input
                  type={field.type === 'number' ? 'number' : field.type === 'url' ? 'url' : 'text'}
                  required={field.required}
                  value={val === null || val === undefined ? '' : String(val)}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
                />
              </div>
            );
          })}

          {/* Display Order & Image Asset Selector */}
          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-text">
                Display Order
              </label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-text">
                Associated Image (Optional)
              </label>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-primary bg-light-blue px-3 py-2 text-xs font-semibold text-text hover:bg-primary-hover/22"
              >
                <ImageIcon className="h-4 w-4" />
                <span>{imagePath ? 'Change Image Asset' : 'Select Image Asset'}</span>
              </button>
            </div>
          </div>

          {imagePath && (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-light-blue p-3">
              <img
                src={imagePath}
                alt="Selected preview"
                onError={(event) => hideFailedImage(event.currentTarget)}
                onLoad={(event) => showLoadedImage(event.currentTarget)}
                className="h-16 w-20 rounded border border-border bg-white object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-text">{imagePath}</p>
                <button
                  type="button"
                  onClick={() => setImagePath(null)}
                  className="mt-1 text-[11px] font-semibold text-text/72 hover:text-primary-dark hover:underline"
                >
                  Remove image
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="min-h-[42px] rounded-full border border-border px-5 py-2 text-xs font-semibold text-text hover:bg-primary-hover/16"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[42px] rounded-full bg-primary-dark px-6 py-2 text-xs font-semibold text-text transition hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? 'Saving...' : initialRecord ? 'Save Changes' : 'Create Record'}
            </button>
          </div>
        </form>
      </div>

      {pickerOpen && (
        <AssetPickerModal
          selectedPath={imagePath}
          defaultCategory={config.defaultAssetCategory}
          onSelect={setImagePath}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}
