import { useState } from 'react';
import { Check, Image as ImageIcon, X } from 'lucide-react';
import { ASSET_LIBRARY } from '../data/assetLibrary';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

interface AssetPickerModalProps {
  selectedPath: string | null;
  defaultCategory?: string;
  onSelect: (path: string | null) => void;
  onClose: () => void;
}

const CATEGORIES = [
  { key: 'all', label: 'All Supplied Assets' },
  { key: 'overview', label: 'Overview' },
  { key: 'about', label: 'About' },
  { key: 'qualifications', label: 'Qualifications' },
  { key: 'research', label: 'Research' },
  { key: 'achievements', label: 'Achievements' },
  { key: 'workshops', label: 'Workshops' },
  { key: 'publications', label: 'Publications' },
  { key: 'responsibilities', label: 'Responsibilities' },
  { key: 'other', label: 'Other Gallery' },
];

export function AssetPickerModal({
  selectedPath,
  defaultCategory = 'all',
  onSelect,
  onClose,
}: AssetPickerModalProps) {
  const [category, setCategory] = useState(defaultCategory || 'all');

  const items =
    category === 'all'
      ? ASSET_LIBRARY
      : ASSET_LIBRARY.filter((a) => a.sectionCategory === category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Select Portfolio Image Asset"
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/40 p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="font-serif-editorial text-2xl text-text">
              Portfolio Image Library
            </h3>
            <p className="text-xs text-text/72">
              Select from supplied portfolio assets (direct binary file uploads are disabled in this version).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close asset picker"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text hover:bg-primary-hover/18"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-border bg-light-blue px-5 py-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                category === cat.key
                  ? 'border-primary bg-primary-dark text-text'
                  : 'border-border bg-white text-text hover:bg-primary-hover/18'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4">
          {items.map((asset) => {
            const isSelected = selectedPath === asset.path;
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => {
                  onSelect(asset.path);
                  onClose();
                }}
                className={`group relative flex flex-col overflow-hidden rounded-lg border text-left transition ${
                  isSelected
                    ? 'border-primary ring-2 ring-accent'
                    : 'border-border hover:border-accent'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-blue">
                  <img
                    src={asset.path}
                    alt={asset.label}
                    loading="lazy"
                    onError={(event) => hideFailedImage(event.currentTarget)}
                    onLoad={(event) => showLoadedImage(event.currentTarget)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-2">
                  <p className="line-clamp-2 text-[11px] font-medium text-text">
                    {asset.label}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-text/72">
                    {asset.sourceFolder}
                  </p>
                </div>
                {isSelected && (
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-dark text-text">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
          <button
            type="button"
            onClick={() => {
              onSelect(null);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-xs font-semibold text-text/72 hover:text-primary-dark"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Remove Selected Image</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-primary-dark px-4 py-2 text-xs font-semibold text-text"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
