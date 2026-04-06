import React, { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Moon, Sun, Bus, Shield, School, BookOpen, Users, ClipboardList, Banknote, Briefcase, Library, Home, UserCheck, GraduationCap, Baby, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RoleType, ALL_ROLES } from '../data/roleData';
const heroImage = { src: '/assets/d5938bb0d959d19892c552854b39cba62965f586.png' };

const ROLE_ICONS: Record<string, typeof Bus> = {
  'Super Admin':    Shield,
  'College Admin':  School,
  'HOD':            BookOpen,
  'Faculty & Staff':Users,
  'Exam Cell':      ClipboardList,
  'Finance':        Banknote,
  'Placement Cell': Briefcase,
  'Librarian':      Library,
  'Warden':         Home,
  'Driver':         Bus,
  'Student':        GraduationCap,
  'Parent':         Baby,
};

const ROLE_COLORS: Record<string, string> = {
  'Super Admin':    '#7C3AED',
  'College Admin':  '#0891B2',
  'HOD':            '#059669',
  'Faculty & Staff':'#D97706',
  'Exam Cell':      '#DC2626',
  'Finance':        '#1D4ED8',
  'Placement Cell': '#7C3AED',
  'Librarian':      '#0F766E',
  'Warden':         '#B45309',
  'Driver':         '#F54E02',
  'Student':        '#0891B2',
  'Parent':         '#059669',
};

export const Login = React.memo(function Login() {
  const { isDark, toggleTheme, login } = useApp();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const visibleRoles = showAllRoles ? ALL_ROLES : ALL_ROLES.slice(0, 6);

  const bg = isDark ? '#111010' : '#F5F4F2';
  const cardBg = isDark ? '#1C1B1A' : '#FFFFFF';
  const border = isDark ? '#2E2C2A' : '#E8E4DE';
  const textPrimary = isDark ? '#F0EDE8' : '#141210';
  const textSecondary = isDark ? '#9E988E' : '#6B6560';
  const inputBg = isDark ? '#242220' : '#F5F4F2';

  // Memoize large role grid so typing in inputs avoids extra mapping work.
  const roleButtons = useMemo(() => (
    visibleRoles.map(role => {
      const Icon = ROLE_ICONS[role];
      return (
      <button
        key={role}
        onClick={() => setSelectedRole(role)}
        style={{
          padding: '12px 8px',
          borderRadius: 12,
          border: selectedRole === role ? '2px solid #F54E02' : `1px solid ${border}`,
          background: selectedRole === role
            ? (isDark ? 'rgba(245,78,2,0.1)' : '#FFF1EC')
            : (isDark ? '#242220' : '#F8F7F5'),
          cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          transition: 'all 0.15s ease',
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: selectedRole === role ? `${ROLE_COLORS[role]}20` : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.15s',
        }}>
          <Icon size={18} color={selectedRole === role ? ROLE_COLORS[role] : (isDark ? 'rgba(255,255,255,0.4)' : '#6B6560')} strokeWidth={1.8} />
        </div>
        <span style={{
          fontSize: 11, fontWeight: selectedRole === role ? 600 : 400,
          color: selectedRole === role ? (isDark ? '#F0EDE8' : '#141210') : textSecondary,
          textAlign: 'center', lineHeight: 1.3,
        }}>
          {role}
        </span>
      </button>
      );
    })
  ), [visibleRoles, selectedRole, border, isDark, textSecondary]);

  // Right side hero is static; memoize to prevent re-render on form keystrokes.
  const rightPanel = useMemo(() => (
    <div style={{
      flex: '0 0 42%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Full-cover background image */}
      <img
        src={heroImage.src}
        alt="S-Campus platform"
        loading="lazy"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
        }}
      />

      {/* Gradient overlay — dark at top for text, fades out toward character */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(
          175deg,
          rgba(6, 3, 1, 0.94) 0%,
          rgba(6, 3, 1, 0.88) 28%,
          rgba(6, 3, 1, 0.65) 52%,
          rgba(6, 3, 1, 0.22) 72%,
          rgba(0, 0, 0, 0) 100%
        )`,
      }} />

      {/* Content — positioned over the overlay */}
      <div style={{
        position: 'relative', zIndex: 2,
        padding: '44px 40px 0',
        height: '100%',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Platform badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(245,78,2,0.18)',
          border: '1px solid rgba(245,78,2,0.4)',
          borderRadius: 999, padding: '5px 14px',
          marginBottom: 22, alignSelf: 'flex-start',
        }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#F54E02' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#F54E02', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Inter',sans-serif" }}>
            Sharda Company · S-Campus v2.0
          </span>
        </div>

        {/* Headline */}
        <div style={{
          fontSize: 30, fontWeight: 700, color: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '-0.025em', lineHeight: 1.25,
          marginBottom: 12,
        }}>
          Smart campus<br />transport,<br />
          <span style={{ color: '#F54E02' }}>reimagined.</span>
        </div>

        {/* Sub */}
        <div style={{
          fontSize: 14, color: 'rgba(255,255,255,0.68)',
          lineHeight: 1.65, marginBottom: 24, maxWidth: 300,
          fontFamily: "'Inter',sans-serif",
        }}>
          GPS tracking, QR boarding, fee collection — every role covered in one unified platform.
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 26 }}>
          {[
            { val: '12', lbl: 'Roles' },
            { val: '48', lbl: 'Buses' },
            { val: '12K+', lbl: 'Students' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.09)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 10, padding: '10px 16px',
              backdropFilter: 'blur(8px)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Feature highlights */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 12px' }}>
          {[
            'Live GPS Fleet Tracking',
            'QR Bus Pass & Boarding',
            'Real-Time Parent Alerts',
            'Automated Fee Collection',
            'Role-Based Dashboards',
            'Multi-Campus Support',
          ].map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%',
                background: 'rgba(245,78,2,0.25)',
                border: '1px solid rgba(245,78,2,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Check size={10} color="#F54E02" strokeWidth={3} />
              </div>
              <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.80)', fontFamily: "'Inter',sans-serif", lineHeight: 1.3 }}>
                {feat}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ), []);

  const handleSignIn = async () => {
    if (!selectedRole) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    login(selectedRole);
    router.push('/dashboard');
    setLoading(false);
  };

  if (!isMounted) return null;

  return (
    <div suppressHydrationWarning style={{ display: 'flex', height: '100vh', background: bg, fontFamily: "'Inter', sans-serif" }}>
      {/* LEFT PANEL */}
      <div style={{
        flex: '0 0 58%', display: 'flex', flexDirection: 'column',
        padding: '40px 56px', overflowY: 'auto',
        scrollbarWidth: 'none',
      }}>
        {/* Header Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ 
              width: 12, 
              height: 12, 
              borderRadius: '50%', 
              background: '#F54E02',
              flexShrink: 0,
            }} />
            <span style={{ 
              fontSize: 18, 
              fontWeight: 700, 
              color: textPrimary, 
              fontFamily: "'DM Sans', sans-serif", 
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}>
              S-Campus
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              width: 40, 
              height: 40, 
              borderRadius: 10,
              background: inputBg, 
              border: `1px solid ${border}`,
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer', 
              color: isDark ? '#F54E02' : textSecondary,
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(245, 78, 2, 0.1)' : 'rgba(0, 0, 0, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = inputBg;
            }}
          >
            {isDark ? <Moon size={18} strokeWidth={1.5} /> : <Sun size={18} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Form Container */}
        <div style={{ maxWidth: 480, width: '100%', margin: '0 auto', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Eyebrow */}
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#F54E02',
            textTransform: 'uppercase', marginBottom: 10,
          }}>
            Welcome Back
          </div>

          {/* Heading */}
          <div style={{
            fontSize: 28, fontWeight: 600, color: textPrimary,
            fontFamily: "'DM Sans', sans-serif", letterSpacing: '-0.02em', marginBottom: 6,
          }}>
            Sign in to S-Campus
          </div>
          <div style={{ fontSize: 14.5, color: textSecondary, marginBottom: 28 }}>
            Choose your role to access your dashboard.
          </div>

          {/* Role Selector */}
          <div style={{ marginBottom: 6 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: textPrimary, marginBottom: 10 }}>
              Select Your Role
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
            }}>
              {roleButtons}
            </div>

            <button
              onClick={() => setShowAllRoles(v => !v)}
              style={{
                marginTop: 10, fontSize: 13, color: '#F54E02',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              {showAllRoles ? 'Show fewer roles ↑' : `View all ${ALL_ROLES.length} roles ↓`}
            </button>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: border, margin: '16px 0' }} />

          {/* Email Input */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: textPrimary, display: 'block', marginBottom: 6 }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder={selectedRole ? `${selectedRole.toLowerCase().replace(/ /g, '.')}@scampus.edu` : 'Enter your email'}
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                width: '100%', height: 46, borderRadius: 10,
                border: `1px solid ${border}`, background: inputBg,
                padding: '0 14px', fontSize: 14, color: textPrimary,
                outline: 'none', fontFamily: "'Inter', sans-serif",
                boxSizing: 'border-box',
              }}
              onFocus={e => { e.target.style.borderColor = '#F54E02'; }}
              onBlur={e => { e.target.style.borderColor = border; }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: 8 }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: textPrimary }}>Password</label>
              <button style={{
                fontSize: 13, color: '#F54E02', background: 'none', border: 'none', cursor: 'pointer',
              }}>
                Forgot password?
              </button>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSignIn()}
                style={{
                  width: '100%', height: 46, borderRadius: 10,
                  border: `1px solid ${border}`, background: inputBg,
                  padding: '0 40px 0 14px', fontSize: 14, color: textPrimary,
                  outline: 'none', fontFamily: "'Inter', sans-serif",
                  boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.borderColor = '#F54E02'; }}
                onBlur={e => { e.target.style.borderColor = border; }}
              />
              <button
                onClick={() => setShowPass(v => !v)}
                style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: textSecondary,
                  display: 'flex', alignItems: 'center',
                }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSignIn}
            disabled={!selectedRole || loading}
            style={{
              width: '100%', height: 46, borderRadius: 10,
              background: selectedRole ? '#F54E02' : (isDark ? '#2A2826' : '#E8E4DE'),
              color: selectedRole ? '#FFFFFF' : textSecondary,
              fontSize: 15, fontWeight: 600, cursor: selectedRole ? 'pointer' : 'not-allowed',
              border: 'none', fontFamily: "'Inter', sans-serif",
              marginTop: 16, transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
            onMouseEnter={e => { if (selectedRole) (e.currentTarget as HTMLElement).style.background = '#D94200'; }}
            onMouseLeave={e => { if (selectedRole) (e.currentTarget as HTMLElement).style.background = '#F54E02'; }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: '#fff', borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                  display: 'inline-block',
                }} />
                Signing in...
              </span>
            ) : (
              `Sign in${selectedRole ? ` as ${selectedRole}` : ''}`
            )}
          </button>

          {/* Demo note */}
          <div style={{
            marginTop: 16, padding: '10px 14px', borderRadius: 10,
            background: isDark ? 'rgba(245,78,2,0.08)' : '#FFF8F5',
            border: `1px solid rgba(245,78,2,0.2)`,
            fontSize: 12, color: textSecondary, textAlign: 'center',
          }}>
            🎯 Demo mode — select any role and click Sign In to explore
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Hero Image + Highlights */}
      {rightPanel}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
});