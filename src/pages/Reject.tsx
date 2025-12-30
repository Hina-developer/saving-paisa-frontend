import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Reject: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    console.log('Reject component mounted, token:', token);
    const handleReject = async () => {
      if (!token) {
        console.log('No token found in URL');
        alert('No token provided');
        navigate('/admin');
        return;
      }

      try {
        console.log('Sending request to reject with token:', token);
        const response = await fetch(`http://localhost:5000/api/investments/reject?token=${encodeURIComponent(token)}`);
        
        const data = await response.json();
        console.log('Response from server:', data);
        
        if (response.ok) {
          alert('Investment rejected successfully!');
          navigate('/admin');
        } else {
          alert(data.message || 'Failed to reject investment');
          navigate('/admin');
        }
      } catch (error) {
        console.error('Reject error:', error);
        alert('Server error during rejection');
        navigate('/admin');
      }
    };

    handleReject();
  }, [token, navigate]);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontSize: '20px',
      fontWeight: 'bold'
    }}>
      Processing rejection request...
    </div>
  );
};

export default Reject;