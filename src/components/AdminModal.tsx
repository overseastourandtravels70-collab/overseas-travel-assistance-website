import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';

interface AdminProfile {
  email: string;
  updatedAt: string;
  envManaged: boolean;
}

interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  attribution: {
    source?: string;
    medium?: string;
    device?: string;
  } | null;
  receivedAt: string;
}

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose }) => {
  // Memory-only admin session state (never persisted in localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);

  const [checkingStatus, setCheckingStatus] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [envManaged, setEnvManaged] = useState(false);

  // Setup / Login form state
  const [email, setEmail] = useState('overseastourandtravels70@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Authenticated Dashboard state
  const [activeTab, setActiveTab] = useState<'password' | 'inquiries'>('password');

  // Edit Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [adminEmailEdit, setAdminEmailEdit] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState('');
  const [downloadingZip, setDownloadingZip] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const loadStatus = useCallback(async () => {
    setCheckingStatus(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/status', { cache: 'no-store' });
      const data = await res.json();
      setConfigured(Boolean(data.configured));
      setEnvManaged(Boolean(data.envManaged));
    } catch {
      setAuthError('Unable to reach server authentication service.');
    } finally {
      setCheckingStatus(false);
    }
  }, []);

  const loadInquiries = useCallback(
    async (authToken: string) => {
      setInquiriesLoading(true);
      setInquiriesError('');
      try {
        const res = await fetch('/api/admin/inquiries', {
          headers: { Authorization: `Bearer ${authToken}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          setToken(null);
          setAdmin(null);
          setAuthError('Your admin session expired. Please sign in again.');
          return;
        }
        const data = await res.json();
        if (!res.ok) {
          setInquiriesError(data.error || 'Could not load inquiries.');
          return;
        }
        setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      } catch {
        setInquiriesError('Network error while loading inquiries.');
      } finally {
        setInquiriesLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!isOpen) return;
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!token) {
      loadStatus();
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [isOpen, onClose, token, loadStatus]);

  useEffect(() => {
    if (isOpen && token && activeTab === 'inquiries') {
      loadInquiries(token);
    }
  }, [isOpen, token, activeTab, loadInquiries]);

  if (!isOpen) return null;

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Setup failed.');
        if (res.status === 409) {
          setConfigured(true);
        }
        return;
      }
      setToken(data.token);
      setAdmin(data.admin);
      setAdminEmailEdit(data.admin?.email || email);
      setConfigured(true);
      setPassword('');
      setConfirmPassword('');
      setPasswordSuccess('Admin account created and signed in.');
    } catch {
      setAuthError('Network error while creating admin credentials.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Sign in failed.');
        return;
      }
      setToken(data.token);
      setAdmin(data.admin);
      setAdminEmailEdit(data.admin?.email || email);
      setPassword('');
      setPasswordError('');
      setPasswordSuccess('');
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword: confirmNewPassword,
          newEmail:
            adminEmailEdit.trim() && adminEmailEdit.trim() !== admin?.email
              ? adminEmailEdit.trim()
              : undefined,
        }),
      });
      const data = await res.json();
      if (res.status === 401 && !data.error?.toLowerCase().includes('current password')) {
        setToken(null);
        setAdmin(null);
        setAuthError('Your admin session expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        setPasswordError(data.error || 'Failed to update password.');
        return;
      }
      if (data.token) {
        setToken(data.token);
      }
      if (data.admin) {
        setAdmin(data.admin);
        setAdminEmailEdit(data.admin.email);
      }
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPasswordSuccess(data.message || 'Admin password updated successfully.');
    } catch {
      setPasswordError('Network error while updating password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      setInquiriesError('Failed to remove inquiry record.');
    }
  };

  const handleSignOut = () => {
    setToken(null);
    setAdmin(null);
    setPassword('');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setPasswordError('');
    setPasswordSuccess('');
    setInquiries([]);
  };

  const handleDownloadDeployZip = async () => {
    if (!token) return;
    setDownloadingZip(true);
    setPasswordError('');
    try {
      const res = await fetch('/api/admin/download-deploy-zip', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setPasswordError(data.error || 'Could not download deployment archive.');
        return;
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'overseas-travel-hostinger-webapp.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setPasswordError('Network error while downloading deployment ZIP.');
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${
          token && activeTab === 'inquiries' ? 'max-w-3xl' : 'max-w-lg'
        } bg-[#070B14] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 text-white transition-[max-width] duration-200`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-lg bg-slate-900 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close admin portal"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="mb-6 pr-12">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-[0.16em] inline-flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Operations Portal</span>
          </span>
          <h2 id="admin-modal-title" className="text-2xl font-bold font-display">
            {token
              ? 'Admin Operations & Security'
              : checkingStatus
                ? 'Checking Portal Status...'
                : configured
                  ? 'Admin Login'
                  : 'Create Admin Login'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {token
              ? `Signed in as ${admin?.email}`
              : configured
                ? 'Sign in with your administrator email and password.'
                : 'Claim this operations portal by setting your initial administrator email and password.'}
          </p>
        </div>

        {checkingStatus && !token ? (
          <div className="py-10 text-center text-xs text-slate-300">
            Verifying administrator setup...
          </div>
        ) : !token ? (
          configured ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs"
                >
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                >
                  Admin Email
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-login-password"
                    type={showAuthPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAuthPassword((v) => !v)}
                    aria-label={showAuthPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-md text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    {showAuthPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {envManaged && (
                <p className="text-[11px] text-amber-200/90 leading-relaxed">
                  Environment override is active via <code>ADMIN_PASSWORD</code> in server secrets.
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>{authLoading ? 'Signing In...' : 'Sign In to Admin Portal'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleSetup} className="space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs"
                >
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-setup-email"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-setup-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-setup-password"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                >
                  Create Password (8+ characters)
                </label>
                <div className="relative">
                  <input
                    id="admin-setup-password"
                    type={showAuthPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Choose a strong password"
                    className="w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAuthPassword((v) => !v)}
                    aria-label={showAuthPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-md text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    {showAuthPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-setup-confirm"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-setup-confirm"
                  type={showAuthPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your password"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{authLoading ? 'Creating Account...' : 'Save Admin Login & Continue'}</span>
              </button>
            </form>
          )
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div role="tablist" aria-label="Admin Portal Sections" className="flex gap-2">
                <button
                  id="tab-admin-password"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'password'}
                  aria-controls="panel-admin-password"
                  onClick={() => setActiveTab('password')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    activeTab === 'password'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit Password</span>
                </button>
                <button
                  id="tab-admin-inquiries"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'inquiries'}
                  aria-controls="panel-admin-inquiries"
                  onClick={() => setActiveTab('inquiries')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    activeTab === 'inquiries'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lead Inquiries</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadDeployZip}
                  disabled={downloadingZip}
                  className="px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{downloadingZip ? 'Preparing...' : 'Hostinger ZIP'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {activeTab === 'password' ? (
              <div
                id="panel-admin-password"
                role="tabpanel"
                aria-labelledby="tab-admin-password"
              >
                {admin?.envManaged ? (
                  <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-500/30 text-amber-200 text-xs leading-relaxed space-y-2">
                    <p className="font-semibold text-white">
                      Managed by Environment Secret (ADMIN_PASSWORD)
                    </p>
                    <p>
                      To edit your password from this dashboard, remove the{' '}
                      <code>ADMIN_PASSWORD</code> environment secret in Settings, or update its
                      value directly in your server environment configuration.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleChangePassword} className="space-y-4">
                    {passwordError && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs"
                      >
                        {passwordError}
                      </div>
                    )}
                    {passwordSuccess && (
                      <div
                        role="status"
                        className="p-3 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs inline-flex items-center gap-2 w-full"
                      >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                        <span>{passwordSuccess}</span>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="admin-edit-email"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                      >
                        Admin Login Email
                      </label>
                      <input
                        id="admin-edit-email"
                        type="email"
                        required
                        value={adminEmailEdit}
                        onChange={(e) => setAdminEmailEdit(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="admin-current-password"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                      >
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          id="admin-current-password"
                          type={showCurrentPassword ? 'text' : 'password'}
                          required
                          autoComplete="current-password"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword((v) => !v)}
                          aria-label={
                            showCurrentPassword ? 'Hide current password' : 'Show current password'
                          }
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-md text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          {showCurrentPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="admin-new-password"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                      >
                        New Password (8+ characters)
                      </label>
                      <div className="relative">
                        <input
                          id="admin-new-password"
                          type={showNewPassword ? 'text' : 'password'}
                          required
                          minLength={8}
                          autoComplete="new-password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className="w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword((v) => !v)}
                          aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-md text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          {showNewPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="admin-confirm-new-password"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1"
                      >
                        Confirm New Password
                      </label>
                      <input
                        id="admin-confirm-new-password"
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={passwordLoading}
                      className="w-full py-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <KeyRound className="w-4 h-4" aria-hidden="true" />
                      <span>{passwordLoading ? 'Updating...' : 'Save New Password'}</span>
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div
                id="panel-admin-inquiries"
                role="tabpanel"
                aria-labelledby="tab-admin-inquiries"
                className="space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-300">
                    Recent expedition inquiries &amp; traffic attribution ({inquiries.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => token && loadInquiries(token)}
                    disabled={inquiriesLoading}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{inquiriesLoading ? 'Refreshing...' : 'Refresh'}</span>
                  </button>
                </div>

                {inquiriesError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs"
                  >
                    {inquiriesError}
                  </div>
                )}

                {inquiries.length === 0 ? (
                  <div className="py-8 px-4 rounded-xl bg-slate-900/60 border border-white/10 text-center text-xs text-slate-300">
                    No website inquiries have been logged yet. Submissions from the Contact Desk or Inquiry Modal appear here automatically.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/70 max-h-[340px]">
                    <table className="w-full text-left border-collapse text-xs">
                      <caption className="sr-only">
                        Submitted customer expedition inquiries and attribution sources
                      </caption>
                      <thead className="bg-slate-900 text-slate-300 text-[10px] uppercase tracking-wider sticky top-0">
                        <tr>
                          <th scope="col" className="px-3 py-2.5 font-bold">
                            Traveler
                          </th>
                          <th scope="col" className="px-3 py-2.5 font-bold">
                            Package
                          </th>
                          <th scope="col" className="px-3 py-2.5 font-bold">
                            Source
                          </th>
                          <th scope="col" className="px-3 py-2.5 font-bold">
                            Date
                          </th>
                          <th scope="col" className="px-3 py-2.5 font-bold text-right">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {inquiries.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-900/60">
                            <td className="px-3 py-2.5 align-top">
                              <span className="font-semibold text-white block">{item.name}</span>
                              <span className="text-emerald-300 tabular-nums block">
                                {item.phone}
                              </span>
                              {item.email && (
                                <span className="text-slate-300 block">{item.email}</span>
                              )}
                            </td>
                            <td className="px-3 py-2.5 align-top text-slate-200">
                              <span className="font-medium block">{item.service}</span>
                              {item.notes && (
                                <span className="text-slate-400 text-[11px] block mt-0.5 line-clamp-2">
                                  {item.notes}
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2.5 align-top text-slate-300">
                              <span className="block">
                                {item.attribution?.source || 'Direct'}
                              </span>
                              <span className="text-slate-400 text-[11px] block">
                                {item.attribution?.device || 'Desktop'}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 align-top text-slate-300 tabular-nums whitespace-nowrap">
                              {new Date(item.receivedAt).toLocaleDateString()}
                            </td>
                            <td className="px-3 py-2.5 align-top text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(item.id)}
                                aria-label={`Delete inquiry from ${item.name}`}
                                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-slate-300 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
