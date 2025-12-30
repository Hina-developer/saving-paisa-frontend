import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Wallet, TrendingUp, Eye, Users, Copy, CheckCircle, MessageCircle } from 'lucide-react';
import Layout from '../components/Layout';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [joinedGroup, setJoinedGroup] = useState(false);

  if (!user) return null;

  const referralLink = `${window.location.origin}/signup?ref=${user.referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoinGroup = () => {
    const groupLink = "https://chat.whatsapp.com/YOUR_WHATSAPP_GROUP_LINK"; // Apna link daalo
    window.open(groupLink, '_blank');
    setJoinedGroup(true);
    alert('Joined! Welcome to the support group!');
  };

  return (
    <Layout>
      <div style={{ paddingBottom: '80px' }}>
        {/* Welcome */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '1.5rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#333',
            marginBottom: '0.5rem',
          }}>
            Welcome back, {user.username}!
          </h2>
          <p style={{ color: '#666', fontSize: '0.95rem' }}>
            Track your earnings and manage your account
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(102,126,234,0.4)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Wallet size={28} />
              <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>Total Balance</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>
              {user.balance.toLocaleString()} PKR
            </p>
          </div>

          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Users size={28} style={{ color: '#10b981' }} />
              <span style={{ fontSize: '0.9rem', color: '#666' }}>Referral Earnings</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#10b981' }}>
              {user.referralEarnings.toLocaleString()} PKR
            </p>
          </div>

          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Eye size={28} style={{ color: '#f59e0b' }} />
              <span style={{ fontSize: '0.9rem', color: '#666' }}>Ad Earnings</span>
            </div>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, color: '#f59e0b' }}>
              {user.adEarnings.toLocaleString()} PKR
            </p>
          </div>
        </div>

        {/* === WHATSAPP GROUP BOX === */}
        {!joinedGroup && (
          <div style={{
            background: 'linear-gradient(135deg, #25D366, #128C7E)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '16px',
            textAlign: 'center',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 25px rgba(37,211,102,0.3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <MessageCircle size={28} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', margin: 0 }}>
                Join Our WhatsApp Group!
              </h3>
            </div>
            <p style={{ margin: '0 0 1.25rem', opacity: 0.9, fontSize: '0.95rem' }}>
              Get instant support, withdraw updates & daily tips
            </p>
            <button
              onClick={handleJoinGroup}
              style={{
                background: 'white',
                color: '#25D366',
                border: 'none',
                padding: '0.75rem 2rem',
                borderRadius: '50px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              }}
            >
              <MessageCircle size={20} />
              Join Now
            </button>

            {/* === SUPER BIG & BOLD NOTE === */}
            <div style={{
              marginTop: '1.25rem',
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '14px',
              fontSize: '1.05rem',
              lineHeight: '1.9',
              textAlign: 'left',
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.3)',
            }}>
              <strong style={{ fontSize: '1.15rem', color: '#ffffff' }}>Important Note:</strong> 
              <br />
              • All withdraw requests must be sent in the group.
              <br />
              • Admin will verify and process within 24 hours.
              <br />
              • <strong style={{ color: '#ff6b6b', fontSize: '1.08rem' }}>
                  Withdrawals are allowed from <u style={{ textDecorationThickness: '2px' }}>9:00 AM to 5:00 PM</u> on:
                  <br />
                  → Monday, Tuesday, Wednesday, Thursday, and Saturday.
                </strong>
              <br />
              • <strong style={{ color: '#ff6b6b', fontSize: '1.05rem' }}>
                  No withdrawals on Friday & Sunday.
                </strong>
            </div>
          </div>
        )}

        {/* Referral Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '1.5rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Users size={24} style={{ color: '#667eea' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', margin: 0 }}>
              Your Referral Link
            </h3>
          </div>

          <div style={{
            background: '#f3f4f6',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
          }}>
            <p style={{
              color: '#666',
              fontSize: '0.9rem',
              margin: '0 0 0.5rem 0',
              fontWeight: '500',
            }}>
              Referral Code: <strong style={{ color: '#667eea' }}>{user.referralCode}</strong>
            </p>
            <p style={{
              color: '#333',
              fontSize: '0.85rem',
              margin: 0,
              wordBreak: 'break-all',
            }}>
              {referralLink}
            </p>
          </div>

          <button
            onClick={handleCopyLink}
            style={{
              background: copied ? '#10b981' : '#667eea',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s',
            }}
          >
            {copied ? (
              <>
                <CheckCircle size={20} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={20} />
                Copy Link
              </>
            )}
          </button>

          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: '#fef3c7',
            borderRadius: '8px',
            border: '1px solid #f59e0b',
          }}>
            <p style={{
              color: '#92400e',
              fontSize: '0.9rem',
              margin: 0,
              lineHeight: '1.5',
            }}>
              <strong>Earn more!</strong> Share your referral link and earn bonus when someone signs up through your link.
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <TrendingUp size={24} style={{ color: '#667eea' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', margin: 0 }}>
              Recent Activity
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { type: 'Ad Watch', amount: '+2 PKR', date: '2 hours ago', color: '#f59e0b' },
              { type: 'Referral Bonus', amount: '+50 PKR', date: '5 hours ago', color: '#10b981' },
              { type: 'Ad Watch', amount: '+2 PKR', date: '1 day ago', color: '#f59e0b' },
              { type: 'Deposit Approved', amount: '+1000 PKR', date: '2 days ago', color: '#667eea' },
            ].map((activity, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${activity.color}`,
                }}
              >
                <div>
                  <p style={{ margin: 0, fontWeight: '600', color: '#333', fontSize: '0.95rem' }}>
                    {activity.type}
                  </p>
                  <p style={{ margin: '0.25rem 0 0 0', color: '#666', fontSize: '0.85rem' }}>
                    {activity.date}
                  </p>
                </div>
                <span style={{
                  fontWeight: 'bold',
                  color: activity.color,
                  fontSize: '1.1rem',
                }}>
                  {activity.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;