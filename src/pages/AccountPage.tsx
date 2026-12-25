import { useState } from 'react';
import { Eye, EyeOff, LogOut, MapPin, Package, Plus, Trash2, User } from 'lucide-react';
import { PAKISTAN_CITIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/commerce';

export function AccountPage() {
  const {
    user,
    signIn,
    signUp,
    signOut,
    updateProfile,
    addAddress,
    deleteAddress,
    orders,
    navigate,
  } = useStore();

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [authError, setAuthError] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  const [editName, setEditName] = useState(user?.fullName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrLine, setAddrLine] = useState('');
  const [addrCity, setAddrCity] = useState('Lahore');
  const [addrError, setAddrError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPass) {
      setAuthError('Please enter both your email and password.');
      return;
    }
    const res = signIn(loginEmail, loginPass);
    if (!res.ok) setAuthError(res.error || 'Could not sign in.');
    else setAuthError('');
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (regName.trim().length < 2) {
      setAuthError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    if (regPass.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }
    const res = signUp({
      fullName: regName,
      email: regEmail,
      phone: regPhone,
      password: regPass,
    });
    if (!res.ok) setAuthError(res.error || 'Could not create account.');
    else {
      setAuthError('');
      setEditName(regName.trim());
      setEditPhone(regPhone.trim());
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (addrLine.trim().length < 8) {
      setAddrError('Enter a complete street address.');
      return;
    }
    setAddrError('');
    addAddress({
      label: addrLabel.trim() || 'Home',
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      address: addrLine.trim(),
      city: addrCity,
    });
    setAddrLine('');
  };

  if (!user) {
    return (
      <div className="fm-page-enter mx-auto max-w-lg px-4 py-10 sm:px-6">
        <div className="fm-card p-6 sm:p-8">
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-mint-800">
              <User className="h-6 w-6" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold text-ink">
              {authTab === 'login' ? 'Sign In to Family Mart' : 'Create Your Account'}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Save delivery addresses and review past orders anytime
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-full bg-mint-50 p-1">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setAuthError('');
              }}
              className={`h-9 rounded-full text-xs font-semibold transition-colors ${
                authTab === 'login' ? 'bg-white text-ink shadow-sm' : 'text-ink-muted'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('signup');
                setAuthError('');
              }}
              className={`h-9 rounded-full text-xs font-semibold transition-colors ${
                authTab === 'signup' ? 'bg-white text-ink shadow-sm' : 'text-ink-muted'
              }`}
            >
              Sign Up
            </button>
          </div>

          {authError && (
            <p className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {authError}
            </p>
          )}

          {authTab === 'login' ? (
            <form onSubmit={handleLogin} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="acc-login-email" className="block text-xs font-semibold text-ink">
                  Email Address
                </label>
                <input
                  id="acc-login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-login-pass" className="block text-xs font-semibold text-ink">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="acc-login-pass"
                    type={showLoginPass ? 'text' : 'password'}
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-xl border border-mint-200 pl-4 pr-11 text-sm focus:border-mint-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPass((v) => !v)}
                    aria-label={showLoginPass ? 'Hide password' : 'Show password'}
                    aria-pressed={showLoginPass}
                    className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-mint-50 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500"
                  >
                    {showLoginPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="h-11 w-full rounded-full bg-ink text-sm font-semibold text-white hover:bg-mint-800"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="acc-reg-name" className="block text-xs font-semibold text-ink">
                  Full Name
                </label>
                <input
                  id="acc-reg-name"
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Usman Raza"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-reg-email" className="block text-xs font-semibold text-ink">
                  Email Address
                </label>
                <input
                  id="acc-reg-email"
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-reg-phone" className="block text-xs font-semibold text-ink">
                  Phone Number
                </label>
                <input
                  id="acc-reg-phone"
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="acc-reg-pass" className="block text-xs font-semibold text-ink">
                  Password (min. 6 characters)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="acc-reg-pass"
                    type={showRegPass ? 'text' : 'password'}
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="Create a password"
                    className="h-11 w-full rounded-xl border border-mint-200 pl-4 pr-11 text-sm focus:border-mint-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPass((v) => !v)}
                    aria-label={showRegPass ? 'Hide password' : 'Show password'}
                    aria-pressed={showRegPass}
                    className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-mint-50 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500"
                  >
                    {showRegPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="h-11 w-full rounded-full bg-ink text-sm font-semibold text-white hover:bg-mint-800"
              >
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fm-page-enter mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:py-8">
      <div className="fm-card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-600 font-display text-lg font-bold text-white">
            {user.fullName.charAt(0).toUpperCase()}
          </span>
          <div>
            <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">{user.fullName}</h1>
            <p className="text-xs text-ink-muted">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-mint-50 px-5 text-xs font-semibold text-ink hover:bg-rose-50 hover:text-rose-700"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Profile + Saved Addresses */}
        <div className="grid gap-6 md:grid-cols-2 lg:block lg:space-y-6 lg:col-span-5">
          <div className="fm-card p-5">
            <h2 className="font-display text-base font-bold text-ink">Profile Details</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile({ fullName: editName || user.fullName, phone: editPhone });
              }}
              className="mt-4 space-y-3"
            >
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold text-ink">
                  Full Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={editName || user.fullName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-mint-200 px-3.5 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-phone" className="block text-xs font-semibold text-ink">
                  Phone
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-mint-200 px-3.5 text-sm focus:border-mint-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 rounded-full bg-ink px-5 text-xs font-semibold text-white hover:bg-mint-800"
              >
                Save Changes
              </button>
            </form>
          </div>

          <div className="fm-card p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <MapPin className="h-4 w-4 text-mint-700" />
              Saved Addresses
            </h2>
            {user.addresses.length > 0 && (
              <div className="mt-3 space-y-2">
                {user.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="flex items-start justify-between gap-3 rounded-2xl bg-mint-50 p-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-ink">{addr.label} · {addr.city}</p>
                      <p className="mt-0.5 text-ink-muted">{addr.address}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteAddress(addr.id)}
                      aria-label={`Delete ${addr.label} address`}
                      className="text-ink-muted hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleAddAddress} className="mt-4 space-y-2.5 border-t border-mint-100 pt-4">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={addrLabel}
                  onChange={(e) => setAddrLabel(e.target.value)}
                  placeholder="Label (Home / Office)"
                  aria-label="Address label"
                  className="h-10 rounded-xl border border-mint-200 px-3 text-xs focus:border-mint-500 focus:outline-none"
                />
                <select
                  value={addrCity}
                  onChange={(e) => setAddrCity(e.target.value)}
                  aria-label="Address city"
                  className="h-10 rounded-xl border border-mint-200 px-3 text-xs focus:border-mint-500 focus:outline-none"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={addrLine}
                onChange={(e) => setAddrLine(e.target.value)}
                placeholder="Street, House #, Block"
                aria-label="Street address"
                className="h-10 w-full rounded-xl border border-mint-200 px-3 text-xs focus:border-mint-500 focus:outline-none"
              />
              {addrError && <p className="text-xs text-rose-600">{addrError}</p>}
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-mint-600 px-4 text-xs font-semibold text-white hover:bg-mint-700"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Address
              </button>
            </form>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-7">
          <div className="fm-card p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Package className="h-4 w-4 text-mint-700" />
              Order History
            </h2>
            <div className="mt-4 space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-mint-100 bg-mint-50/40 p-4"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{ord.id}</p>
                    <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                      {new Date(ord.createdAt).toLocaleDateString()} · {ord.items.length} items · {ord.status}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums text-sm font-bold text-ink">
                      {formatPKR(ord.total)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'track', orderId: ord.id })}
                      className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-white hover:bg-mint-800"
                    >
                      Track
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
