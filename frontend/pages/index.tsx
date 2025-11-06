// frontend/pages/index.tsx
import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const callBackendAPI = async () => {
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';
      const response = await fetch(`${backendUrl}/api/hello`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch from backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '2rem',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h1>Fullstack App Test</h1>
      
      <button 
        onClick={callBackendAPI}
        disabled={loading}
        style={{
          backgroundColor: loading ? '#ccc' : '#007bff',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer',
          margin: '20px 0'
        }}
      >
        {loading ? 'Loading...' : 'Call Backend API'}
      </button>
      
      {message && (
        <div style={{
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          color: '#155724',
          padding: '12px',
          borderRadius: '4px',
          marginTop: '20px'
        }}>
          <strong>Response from Backend:</strong> {message}
        </div>
      )}
      
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          color: '#721c24',
          padding: '12px',
          borderRadius: '4px',
          marginTop: '20px'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      <div style={{ marginTop: '40px', fontSize: '14px', color: '#666' }}>
        <p>Backend URL: {process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080'}</p>
      </div>
    </div>
  );
}