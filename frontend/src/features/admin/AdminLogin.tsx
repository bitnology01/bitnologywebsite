import { useState, type FormEvent } from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { api, setTokens } from '@/lib/api';
import { useToast } from '@/components/ui/Toast';

interface AdminLoginProps {
  onSuccess: (user: { id: number; email: string; name: string; role: string }) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const { toast } = useToast();
  const [email, setEmail] = useState('admin@bitnologysolutions.com');
  const [password, setPassword] = useState('Bitnology@2026');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.login(email, password);
      setTokens(res.access_token, res.refresh_token);
      toast(`Welcome back, ${res.user.name}`, 'success');
      onSuccess(res.user);
    } catch {
      setError('Invalid credentials or backend offline. Start FastAPI on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-0)] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo height={30} />
          <Badge variant="accent">
            <Lock size={12} /> Admin
          </Badge>
        </div>

        <div>
          <h1 className="text-2xl font-display font-bold text-[var(--text-0)]">
            Sign in to Admin Console
          </h1>
          <p className="text-sm text-[var(--text-2)] mt-1">
            Role-based JWT authentication (Admin, Editor, Viewer).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono-label text-[var(--text-1)] mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-2.5 text-sm text-[var(--text-0)]"
            />
          </div>

          <div>
            <label className="block text-xs font-mono-label text-[var(--text-1)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-4 py-2.5 text-sm text-[var(--text-0)]"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
            <ArrowRight size={16} />
          </Button>
        </form>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] p-3.5 text-xs font-mono-label text-[var(--text-2)] space-y-1">
          <div>Seeded Admin: admin@bitnologysolutions.com / Bitnology@2026</div>
          <div>Editor: editor@bitnologysolutions.com / Editor@2026</div>
        </div>
      </div>
    </div>
  );
}
