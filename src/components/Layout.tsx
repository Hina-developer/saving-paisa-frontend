// components/Layout.tsx
import React, { ReactNode, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, DollarSign, Eye, LogOut } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const [showApprovalPrompt, setShowApprovalPrompt] = useState(false);
  const [approvalMessage, setApprovalMessage] = useState('');
  const [investmentId, setInvestmentId] = useState<string | null>(null);

  // Poll investment status
  useEffect(() => {
    if (!user) return;

    const poll = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const res = await fetch('http://localhost:5000/api/investments/status', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) return;

        const data = await res.json();

        if (data.status === 'approved' && !data.isNotified) {
          setApprovalMessage(`Your ${data.amount} PKR investment is approved!`);
          setInvestmentId(data._id || null);
          setShowApprovalPrompt(true);
        }
      } catch (err) {
        // Silent fail - don't crash
      }
    };

    const interval = setInterval(poll, 8000);
    poll(); // Immediate check
    return () => clearInterval(interval);
  }, [user]);

  // Acknowledge
  const handleAcknowledge = async () => {
    if (!investmentId) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/investments/mark-notified', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ investmentId }),
      });

      if (res.ok) {
        setShowApprovalPrompt(false);
        await refreshUser(); // Enables Watch Ads
      }
    } catch (err) {
      console.error('Acknowledge failed');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Link to="/dashboard" style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textDecoration: 'none',
          }}>
            SavingPaisa
          </Link>
          {user && (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', color: '#333' }}>{user.username}</span>
              <button onClick={handleLogout} style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <LogOut size={18} /> Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', paddingBottom: '5rem' }}>
        {children}
      </div>

      {/* Bottom Nav */}
      {user && !user.isAdmin && (
        <nav style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'white',
          boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
          padding: '0.5rem 0',
        }}>
          <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-around',
          }}>
            <Link to="/dashboard" style={navStyle(isActive('/dashboard'))}>
              <Home size={24} />
              <span style={navText}>Dashboard</span>
            </Link>
            <Link to="/deposit" style={navStyle(isActive('/deposit'))}>
              <DollarSign size={24} />
              <span style={navText}>Deposit</span>
            </Link>
            <Link
              to="/watch-ads"
              style={{
                ...navStyle(isActive('/watch-ads')),
                opacity: user.hasActiveInvestment ? 1 : 0.5,
                pointerEvents: user.hasActiveInvestment ? 'auto' : 'none',
              }}
            >
              <Eye size={24} />
              <span style={navText}>Watch Ads</span>
            </Link>
          </div>
        </nav>
      )}

      {/* Approval Modal */}
      {showApprovalPrompt && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 3000,
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '16px',
            textAlign: 'center',
            maxWidth: '90%',
            width: '380px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
          }}>
            <h2 style={{
              color: '#667eea',
              fontSize: '1.4rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
            }}>
              Approval Notification
            </h2>
            <p style={{
              color: '#333',
              fontSize: '1.1rem',
              lineHeight: '1.6',
              marginBottom: '1.5rem',
            }}>
              {approvalMessage}
            </p>
            <button
              onClick={handleAcknowledge}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '0.8rem 2rem',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1.1rem',
                width: '100%',
                transition: 'all 0.2s',
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
              onMouseUp={e => e.currentTarget.style.transform = ''}
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const navStyle = (active: boolean) => ({
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  color: active ? '#667eea' : '#666',
  textDecoration: 'none',
  padding: '0.5rem',
});

const navText = { fontSize: '0.75rem', marginTop: '0.25rem' };

export default Layout;
