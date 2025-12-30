import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import { DollarSign, Upload, CheckCircle, X } from 'lucide-react';

interface Plan {
  amount: number;
  dailyReturn: number;
  totalReturn: number;
  duration: number;
}

const plans: Plan[] = [
  { amount: 500, dailyReturn: 10, totalReturn: 400, duration: 30 },
  { amount: 1000, dailyReturn: 25, totalReturn: 750, duration: 30 },
  { amount: 2000, dailyReturn: 55, totalReturn: 1750, duration: 30 },
  { amount: 5000, dailyReturn: 120, totalReturn: 4800, duration: 40 },
  { amount: 10000, dailyReturn: 230, totalReturn: 9200, duration: 40 },
  { amount: 20000, dailyReturn: 380, totalReturn: 19000, duration: 50 },
];

const Deposit: React.FC = () => {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [transactionId, setTransactionId] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshot(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!screenshot) {
      setError('Please upload a screenshot');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must be logged in to submit');
      return;
    }

    const formData = new FormData();
    formData.append('transactionId', transactionId);
    formData.append('amount', selectedPlan?.amount?.toString() || '');
    formData.append('screenshot', screenshot);

    try {
      const res = await fetch('http://localhost:5000/api/investments/submit', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const contentType = res.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const data = await res.json();
          setError(data.message || `Error: ${res.status} ${res.statusText}`);
        } else {
          setError(`Error: ${res.status} ${res.statusText} - Invalid response from server`);
        }
        return;
      }

      const data = await res.json();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        closeModal();
      }, 2500);
    } catch (err) {
      console.error('Error:', err);
      setError('Server error during submission');
    }
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setTransactionId('');
    setScreenshot(null);
    setError(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedPlan) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlan]);

  return (
    <Layout>
      <div style={{ paddingBottom: '80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <DollarSign size={28} style={{ color: '#667eea' }} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', margin: 0 }}>Investment Plans</h2>
            </div>
            <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>Choose a plan and start earning daily returns</p>
          </div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '300px', textAlign: 'center', minWidth: '280px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', marginBottom: '1rem' }}>Contact Us</h3>
            <p style={{ color: '#008000', fontSize: '1rem', marginBottom: '0.5rem' }}>
              <a href="https://wa.me/923274000309" style={{ color: '#008000', textDecoration: 'none' }} aria-label="Contact SavingPaisa support on WhatsApp">
                WhatsApp: <strong>0327-4000309</strong>
              </a>
            </p>
            <p style={{ color: '#008000', fontSize: '0.9rem', lineHeight: '1.4' }}>
              If you encounter any issues with SavingPaisa, such as unapproved withdrawals, missing ads, or any other problems, please contact our manager, Harry, via WhatsApp.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {plans.map((plan, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlan(plan)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedPlan(plan)}
              style={{
                background: selectedPlan?.amount === plan.amount ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                color: selectedPlan?.amount === plan.amount ? 'white' : '#333',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: selectedPlan?.amount === plan.amount ? '0 8px 25px rgba(102,126,234,0.4)' : '0 4px 15px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                border: selectedPlan?.amount === plan.amount ? '2px solid white' : '2px solid transparent',
                transform: selectedPlan?.amount === plan.amount ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{plan.amount.toLocaleString()} PKR</div>
              <div style={{ fontSize: '0.9rem', marginBottom: '1rem', opacity: 0.9 }}>Investment Amount</div>
              <div style={{ padding: '0.75rem', background: selectedPlan?.amount === plan.amount ? 'rgba(255,255,255,0.2)' : '#f3f4f6', borderRadius: '8px', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '0.25rem' }}>Daily Return</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{plan.dailyReturn} PKR</div>
              </div>
              <div style={{ padding: '0.75rem', background: selectedPlan?.amount === plan.amount ? 'rgba(255,255,255,0.2)' : '#f3f4f6', borderRadius: '8px', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '0.25rem' }}>Total Return</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{plan.totalReturn.toLocaleString()} PKR</div>
              </div>
              <div style={{ fontSize: '0.85rem', textAlign: 'center', marginTop: '1rem', opacity: 0.9 }}>Duration: {plan.duration} days</div>
            </div>
          ))}
        </div>

        {selectedPlan && !submitted && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={closeModal}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', maxWidth: '500px', width: '90%', maxHeight: '80vh', overflowY: 'auto', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
              <button onClick={closeModal} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Close modal"><X size={24} style={{ color: '#333' }} /></button>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#333', marginBottom: '1rem' }}>Submit Payment Proof</h3>
              <div style={{ background: '#fef3c7', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #f59e0b' }}>
                <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#92400e' }}>Payment Instructions:</p>
                <p style={{ margin: '0 0 0.5rem 0', color: '#92400e', fontSize: '0.9rem' }}>1. Send {selectedPlan.amount} PKR to our JazzCash/EasyPaisa</p>
                <p style={{ margin: '0 0 0.5rem 0', color: '#92400e', fontSize: '0.9rem' }}>2. Account: <strong>03274000309</strong></p>
                <p style={{ margin: '0 0 0.5rem 0', color: '#92400e', fontSize: '0.9rem' }}>3. Account Name: <strong>Taiba</strong></p>
                <p style={{ margin: 0, color: '#92400e', fontSize: '0.9rem' }}>4. Upload screenshot and transaction ID below</p>
              </div>
              {error && <div style={{ background: '#fee2e2', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', color: '#b91c1c' }}>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Transaction ID</label>
                  <input type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} placeholder="Enter transaction ID" required style={{ width: '100%', padding: '0.75rem', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Upload Payment Screenshot</label>
                  <div style={{ border: '2px dashed #e5e7eb', borderRadius: '8px', padding: '2rem', textAlign: 'center', cursor: 'pointer', background: '#f9fafb' }}>
                    <input type="file" accept="image/*" onChange={handleFileChange} required style={{ display: 'none' }} id="screenshot-upload" />
                    <label htmlFor="screenshot-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                      <Upload size={32} style={{ color: '#667eea' }} />
                      <span style={{ color: '#666' }}>{screenshot ? screenshot.name : 'Click to upload screenshot'}</span>
                    </label>
                  </div>
                </div>
                <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}><DollarSign size={20} />Submit for Approval</button>
              </form>
            </div>
          </div>
        )}

        {submitted && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '3rem 2rem', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <CheckCircle size={64} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>Submission Successful!</h3>
            <p style={{ color: '#666', fontSize: '1rem' }}>Your deposit request has been submitted for admin approval. You will be notified once approved.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Deposit;