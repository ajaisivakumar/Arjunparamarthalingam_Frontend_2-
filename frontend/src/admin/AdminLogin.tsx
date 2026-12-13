import { useState, type FormEvent } from 'react';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminApi } from '../services/api';

interface AdminLoginProps {
  onSuccess: (adminId: string) => void;
  sessionNotice?: string | null;
}

export function AdminLogin({ onSuccess, sessionNotice }: AdminLoginProps) {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(sessionNotice || null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await adminApi.login(adminId.trim(), password);
      onSuccess(res.admin.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-white p-7 shadow-sm sm:p-9">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-dark text-text">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72">
            Private Portfolio CMS
          </p>
          <h1 className="font-serif-editorial text-3xl text-text">
            Administrator Sign In
          </h1>
          <p className="text-xs text-text/72">
            Dr. P. Arjun Academic Portfolio Management System
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border-2 border-primary bg-light-blue px-4 py-2.5 text-xs font-semibold text-text"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-id" className="block text-xs font-semibold text-text">
              Admin ID
            </label>
            <input
              id="admin-id"
              type="text"
              required
              autoComplete="username"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              placeholder="Enter Admin ID"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-text"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-text">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-text"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] w-full rounded-full bg-primary-dark px-5 py-2.5 text-sm font-semibold text-text transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? 'Verifying Credentials...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div className="border-t border-border pt-4 text-center">
          <Link to="/" className="text-xs font-semibold text-text/72 hover:text-primary-dark">
            ← Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
