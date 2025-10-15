import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      loginWithToken(token);
      navigate('/products');
    } else {
      navigate('/login');
    }
  }, [location, loginWithToken, navigate]);

  return (
    <div className="loading">
      <p>Completing login...</p>
    </div>
  );
};

export default OAuthCallback;

