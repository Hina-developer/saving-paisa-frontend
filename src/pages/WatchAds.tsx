import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import { Eye, Play, CheckCircle, Clock } from 'lucide-react';

// Video import
import TaibaVideo from '../videos/taiba.mp4';

interface Ad {
  id: number;
  title: string;
  duration: number;
  reward: number;
  image: string;
}

const dummyAds: Ad[] = [
  { id: 1, title: 'Mobile App Advertisement', duration: 30, reward: 2, image: 'https://via.placeholder.com/300x200/667eea/ffffff?text=Ad+1' },
  { id: 2, title: 'E-commerce Product', duration: 30, reward: 2, image: 'https://via.placeholder.com/300x200/764ba2/ffffff?text=Ad+2' },
  { id: 3, title: 'Online Service', duration: 30, reward: 2, image: 'https://via.placeholder.com/300x200/10b981/ffffff?text=Ad+3' },
  { id: 4, title: 'Gaming Platform', duration: 30, reward: 2, image: 'https://via.placeholder.com/300x200/f59e0b/ffffff?text=Ad+4' },
  { id: 5, title: 'Educational Course', duration: 30, reward: 2, image: 'https://via.placeholder.com/300x200/ef4444/ffffff?text=Ad+5' },
];

const WatchAds: React.FC = () => {
  const { user, updateBalance } = useAuth();
  const [watchingAd, setWatchingAd] = useState<Ad | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [watchedAds, setWatchedAds] = useState<number[]>([]);
  const [todayEarnings, setTodayEarnings] = useState(0);

  useEffect(() => {
    const savedWatchedAds = localStorage.getItem(`watchedAds_${user?.id}`);
    const savedDate = localStorage.getItem(`watchedAdsDate_${user?.id}`);
    const today = new Date().toDateString();

    if (savedDate === today && savedWatchedAds) {
      setWatchedAds(JSON.parse(savedWatchedAds));
    } else {
      localStorage.setItem(`watchedAdsDate_${user?.id}`, today);
      localStorage.removeItem(`watchedAds_${user?.id}`);
      setWatchedAds([]);
    }
  }, [user?.id]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && watchingAd) {
      updateBalance(watchingAd.reward);
      setWatchedAds(prev => [...prev, watchingAd.id]);
      setTodayEarnings(prev => prev + watchingAd.reward);
      localStorage.setItem(`watchedAds_${user?.id}`, JSON.stringify([...watchedAds, watchingAd.id]));

      setTimeout(() => {
        setWatchingAd(null);
      }, 2000);
    }
  }, [countdown, watchingAd, watchedAds, updateBalance, user?.id]);

  const handleWatchAd = (ad: Ad) => {
    setWatchingAd(ad);
    setCountdown(ad.duration);
  };

  if (!user) return null;

  const availableAds = dummyAds.filter(ad => !watchedAds.includes(ad.id));
  const maxDailyAds = 5;
  const remainingAds = maxDailyAds - watchedAds.length;

  return (
    <Layout>
      <div style={{ paddingBottom: '80px' }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '1.5rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Eye size={28} style={{ color: '#667eea' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', margin: 0 }}>
              Watch Ads & Earn
            </h2>
          </div>
          <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>
            Watch advertisements and earn rewards daily
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              {todayEarnings}
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Today's Earnings (PKR)</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              {watchedAds.length}
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Ads Watched Today</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
              {remainingAds}
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Ads Remaining</div>
          </div>
        </div>

        {/* === VIDEO PLAYER (Only after click) === */}
        {watchingAd && countdown > 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            marginBottom: '1.5rem',
          }}>
            {/* VIDEO */}
            <div style={{
              width: '100%',
              maxWidth: '500px',
              margin: '0 auto 1.5rem',
              aspectRatio: '16/9',
              background: '#000',
              borderRadius: '12px',
              overflow: 'hidden',
            }}>
              <video
                src={TaibaVideo}
                autoPlay
                muted
                playsInline
                loop
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', marginBottom: '1rem' }}>
              {watchingAd.title}
            </h3>

            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <Clock size={32} />
              <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{countdown}</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>seconds remaining</div>
            </div>

            <p style={{ marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              Please wait while the ad is playing...
            </p>
          </div>
        ) : watchingAd && countdown === 0 ? (
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            marginBottom: '1.5rem',
          }}>
            <CheckCircle size={64} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
              Congratulations!
            </h3>
            <p style={{ color: '#666', fontSize: '1rem', marginBottom: '0.5rem' }}>
              You earned <strong style={{ color: '#10b981' }}>{watchingAd.reward} PKR</strong>
            </p>
            <p style={{ color: '#999', fontSize: '0.9rem' }}>
              Amount added to your balance
            </p>
          </div>
        ) : null}

        {/* === AD LIST (Image Only) === */}
        {availableAds.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}>
            {availableAds.map((ad) => (
              <div
                key={ad.id}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                }}
              >
                {/* Image */}
                <div style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  background: '#f3f4f6',
                  overflow: 'hidden',
                }}>
                  <img
                    src={ad.image}
                    alt={ad.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Details */}
                <div style={{ padding: '1.25rem' }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: '0.75rem',
                  }}>
                    {ad.title}
                  </h3>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    color: '#666',
                    fontSize: '0.9rem',
                  }}>
                    <span>Duration: {ad.duration}s</span>
                    <span style={{ color: '#10b981', fontWeight: '600' }}>
                      +{ad.reward} PKR
                    </span>
                  </div>

                  {/* Watch Now Button */}
                  <button
                    onClick={() => handleWatchAd(ad)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <Play size={18} />
                    Watch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}>
            <CheckCircle size={64} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' }}>
              All Done for Today!
            </h3>
            <p style={{ color: '#666', fontSize: '1rem' }}>
              You've watched all 5 ads. Come back tomorrow!
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default WatchAds;