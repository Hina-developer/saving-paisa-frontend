import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Settings, Users, DollarSign, Eye, CheckCircle, XCircle, AlertCircle, Plus } from 'lucide-react';

interface DepositRequest {
  id: string;
  userId: string;
  username: string;
  amount: number;
  transactionId: string;
  screenshot: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

interface WithdrawRequest {
  id: number;
  userId: string;
  username: string;
  amount: number;
  method: string;
  accountNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

interface AdData {
  id: number;
  title: string;
  duration: number;
  reward: number;
  active: boolean;
}

const dummyWithdrawals: WithdrawRequest[] = [
  { id: 1, userId: '2', username: 'user1', amount: 500, method: 'JazzCash', accountNumber: '03XX-1234567', status: 'pending', date: '2024-01-20' },
];

const dummyAds: AdData[] = [
  { id: 1, title: 'Mobile App Advertisement', duration: 30, reward: 2, active: true },
  { id: 2, title: 'E-commerce Product', duration: 30, reward: 2, active: true },
  { id: 3, title: 'Online Service', duration: 30, reward: 2, active: false },
];

const Admin: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'deposits' | 'withdrawals' | 'ads' | 'stats'>('deposits');
  const [deposits, setDeposits] = useState<DepositRequest[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawRequest[]>(dummyWithdrawals);
  const [ads, setAds] = useState<AdData[]>(dummyAds);
  const [showAddAd, setShowAddAd] = useState(false);
  const [newAd, setNewAd] = useState({ title: '', duration: 30, reward: 2 });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeposits = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/investments/pending', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'Failed to fetch deposits');
        }
        const data = await response.json();
        setDeposits(data);
      } catch (err) {
        console.error('Fetch deposits error:', err);
        setError('Failed to load deposits: ' + err.message);
      }
    };

    if (activeTab === 'deposits') fetchDeposits();
  }, [activeTab]);

  if (!user || !user.isAdmin) {
    navigate('/dashboard');
    return null;
  }

  const handleApproveDeposit = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      console.log('Generating token for investment:', id);
      const response = await fetch('http://localhost:5000/api/investments/generate-token', {
        method: 'POST',
        headers: { 
          Authorization: `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ investmentId: id }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to generate token');
      }
      
      const { token: approvalToken } = await response.json();
      console.log('Approval token generated:', approvalToken);

      const approveResponse = await fetch(`http://localhost:5000/api/investments/approve?token=${encodeURIComponent(approvalToken)}`);
      
      if (!approveResponse.ok) {
        const data = await approveResponse.json();
        throw new Error(data.message || 'Failed to approve deposit');
      }
      
      setDeposits(deposits.map((d) => (d.id === id ? { ...d, status: 'approved' } : d)));
      setSuccess('Deposit approved successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Approve deposit error:', err);
      setError('Failed to approve deposit: ' + err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleRejectDeposit = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      console.log('Generating token for investment:', id);
      const response = await fetch('http://localhost:5000/api/investments/generate-token', {
        method: 'POST',
        headers: { 
          Authorization: `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ investmentId: id }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to generate token');
      }
      
      const { token: rejectionToken } = await response.json();
      console.log('Rejection token generated:', rejectionToken);

      const rejectResponse = await fetch(`http://localhost:5000/api/investments/reject?token=${encodeURIComponent(rejectionToken)}`);
      
      if (!rejectResponse.ok) {
        const data = await rejectResponse.json();
        throw new Error(data.message || 'Failed to reject deposit');
      }
      
      setDeposits(deposits.map((d) => (d.id === id ? { ...d, status: 'rejected' } : d)));
      setSuccess('Deposit rejected successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Reject deposit error:', err);
      setError('Failed to reject deposit: ' + err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleApproveWithdrawal = (id: number) => {
    setWithdrawals(withdrawals.map((w) => (w.id === id ? { ...w, status: 'approved' } : w)));
    setSuccess('Withdrawal approved successfully!');
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleRejectWithdrawal = (id: number) => {
    setWithdrawals(withdrawals.map((w) => (w.id === id ? { ...w, status: 'rejected' } : w)));
    setSuccess('Withdrawal rejected successfully!');
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleToggleAd = (id: number) => {
    setAds(ads.map((ad) => (ad.id === id ? { ...ad, active: !ad.active } : ad)));
    setSuccess('Ad status updated successfully!');
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    const ad: AdData = { id: ads.length + 1, ...newAd, active: true };
    setAds([...ads, ad]);
    setNewAd({ title: '', duration: 30, reward: 2 });
    setShowAddAd(false);
    setSuccess('New ad created successfully!');
    setTimeout(() => setSuccess(null), 3000);
  };

  const stats = {
    totalUsers: 150,
    totalDeposits: 45000,
    totalWithdrawals: 12000,
    pendingDeposits: deposits.filter((d) => d.status === 'pending').length,
    pendingWithdrawals: withdrawals.filter((w) => w.status === 'pending').length,
    activeAds: ads.filter((ad) => ad.active).length,
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <Settings size={28} style={{ color: '#667eea' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', margin: 0 }}>Admin Panel</h2>
        </div>
        <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>Manage users, deposits, withdrawals, and advertisements</p>
      </div>

      {error && (
        <div style={{ background: '#fee2e2', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', color: '#b91c1c', border: '1px solid #fecaca' }}>
          {error}
        </div>
      )}

      {success && (
        <div style={{ background: '#d1fae5', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', color: '#065f46', border: '1px solid #a7f3d0' }}>
          {success}
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '12px', padding: '0.5rem', marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        {[
          { id: 'stats', label: 'Statistics', icon: Users }, 
          { id: 'deposits', label: 'Deposits', icon: DollarSign }, 
          { id: 'withdrawals', label: 'Withdrawals', icon: DollarSign }, 
          { id: 'ads', label: 'Ads', icon: Eye }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                color: activeTab === tab.id ? 'white' : '#666',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease',
              }}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'stats' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <Users size={32} style={{ marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{stats.totalUsers}</div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Total Users</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <DollarSign size={32} style={{ marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{stats.totalDeposits.toLocaleString()}</div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Total Deposits (PKR)</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <DollarSign size={32} style={{ marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{stats.totalWithdrawals.toLocaleString()}</div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Total Withdrawals (PKR)</div>
          </div>
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <AlertCircle size={32} style={{ color: '#ef4444', marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#333' }}>{stats.pendingDeposits}</div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Pending Deposits</div>
          </div>
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <AlertCircle size={32} style={{ color: '#ef4444', marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#333' }}>{stats.pendingWithdrawals}</div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Pending Withdrawals</div>
          </div>
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <Eye size={32} style={{ color: '#667eea', marginBottom: '0.75rem' }} />
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem', color: '#333' }}>{stats.activeAds}</div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Active Ads</div>
          </div>
        </div>
      )}

      {activeTab === 'deposits' && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', marginBottom: '1.5rem' }}>Deposit Requests ({deposits.length})</h3>
          {deposits.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {deposits.map((deposit) => (
                <div key={deposit.id} style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.1rem', color: '#333' }}>{deposit.username}</p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>Amount: <strong>{deposit.amount.toLocaleString()} PKR</strong></p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.85rem' }}>Transaction ID: {deposit.transactionId}</p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#999', fontSize: '0.8rem' }}>Date: {new Date(deposit.date).toLocaleDateString()}</p>
                      <a 
                        href={`http://localhost:5000/${deposit.screenshot}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ 
                          color: '#667eea', 
                          textDecoration: 'underline', 
                          fontSize: '0.85rem',
                          display: 'inline-block',
                          marginTop: '0.5rem'
                        }}
                      >
                        View Screenshot
                      </a>
                    </div>
                    <span style={{
                      padding: '0.375rem 0.75rem',
                      background: deposit.status === 'approved' ? '#d1fae5' : deposit.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                      color: deposit.status === 'approved' ? '#10b981' : deposit.status === 'rejected' ? '#ef4444' : '#f59e0b',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      textTransform: 'capitalize',
                      whiteSpace: 'nowrap',
                      marginLeft: '1rem'
                    }}>
                      {deposit.status}
                    </span>
                  </div>
                  {deposit.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <button 
                        onClick={() => handleApproveDeposit(deposit.id)} 
                        style={{ 
                          flex: 1, 
                          background: '#10b981', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.75rem', 
                          borderRadius: '8px', 
                          fontWeight: '600', 
                          cursor: 'pointer', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '0.5rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#059669'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#10b981'}
                      >
                        <CheckCircle size={18} />Approve
                      </button>
                      <button 
                        onClick={() => handleRejectDeposit(deposit.id)} 
                        style={{ 
                          flex: 1, 
                          background: '#ef4444', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.75rem', 
                          borderRadius: '8px', 
                          fontWeight: '600', 
                          cursor: 'pointer', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '0.5rem',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#dc2626'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#ef4444'}
                      >
                        <XCircle size={18} />Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>No pending deposit requests</p>
          )}
        </div>
      )}

      {activeTab === 'withdrawals' && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', marginBottom: '1.5rem' }}>Withdrawal Requests</h3>
          {withdrawals.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {withdrawals.map((withdrawal) => (
                <div key={withdrawal.id} style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.1rem', color: '#333' }}>{withdrawal.username}</p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>Amount: <strong>{withdrawal.amount.toLocaleString()} PKR</strong></p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.85rem' }}>Method: {withdrawal.method} - {withdrawal.accountNumber}</p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#999', fontSize: '0.8rem' }}>Date: {new Date(withdrawal.date).toLocaleDateString()}</p>
                    </div>
                    <span style={{
                      padding: '0.375rem 0.75rem',
                      background: withdrawal.status === 'approved' ? '#d1fae5' : withdrawal.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                      color: withdrawal.status === 'approved' ? '#10b981' : withdrawal.status === 'rejected' ? '#ef4444' : '#f59e0b',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      textTransform: 'capitalize',
                    }}>
                      {withdrawal.status}
                    </span>
                  </div>
                  {withdrawal.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <button 
                        onClick={() => handleApproveWithdrawal(withdrawal.id)} 
                        style={{ 
                          flex: 1, 
                          background: '#10b981', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.75rem', 
                          borderRadius: '8px', 
                          fontWeight: '600', 
                          cursor: 'pointer', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '0.5rem' 
                        }}
                      >
                        <CheckCircle size={18} />Approve
                      </button>
                      <button 
                        onClick={() => handleRejectWithdrawal(withdrawal.id)} 
                        style={{ 
                          flex: 1, 
                          background: '#ef4444', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.75rem', 
                          borderRadius: '8px', 
                          fontWeight: '600', 
                          cursor: 'pointer', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '0.5rem' 
                        }}
                      >
                        <XCircle size={18} />Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>No withdrawal requests</p>
          )}
        </div>
      )}

      {activeTab === 'ads' && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', margin: 0 }}>Manage Advertisements</h3>
            <button 
              onClick={() => setShowAddAd(!showAddAd)} 
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                color: 'white', 
                border: 'none', 
                padding: '0.75rem 1rem', 
                borderRadius: '8px', 
                fontWeight: '600', 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem' 
              }}
            >
              <Plus size={18} />Add New Ad
            </button>
          </div>
          {showAddAd && (
            <form onSubmit={handleAddAd} style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '8px', marginBottom: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Ad Title</label>
                <input 
                  type="text" 
                  value={newAd.title} 
                  onChange={(e) => setNewAd({ ...newAd, title: e.target.value })} 
                  required 
                  style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }} 
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Duration (seconds)</label>
                  <input 
                    type="number" 
                    value={newAd.duration} 
                    onChange={(e) => setNewAd({ ...newAd, duration: Number(e.target.value) })} 
                    required 
                    style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Reward (PKR)</label>
                  <input 
                    type="number" 
                    value={newAd.reward} 
                    onChange={(e) => setNewAd({ ...newAd, reward: Number(e.target.value) })} 
                    required 
                    style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }} 
                  />
                </div>
              </div>
              <button 
                type="submit" 
                style={{ 
                  background: '#10b981', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '8px', 
                  fontWeight: '600', 
                  cursor: 'pointer' 
                }}
              >
                Create Ad
              </button>
            </form>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {ads.map((ad) => (
              <div key={ad.id} style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.1rem', color: '#333' }}>{ad.title}</p>
                  <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.9rem' }}>Duration: {ad.duration}s | Reward: {ad.reward} PKR</p>
                </div>
                <button 
                  onClick={() => handleToggleAd(ad.id)} 
                  style={{ 
                    padding: '0.5rem 1rem', 
                    background: ad.active ? '#10b981' : '#ef4444', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px', 
                    fontWeight: '600', 
                    cursor: 'pointer' 
                  }}
                >
                  {ad.active ? 'Active' : 'Inactive'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;