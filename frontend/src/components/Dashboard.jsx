import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ user }) {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    (async () => {
      try {
        const { data } = await axios.get('/auth/dashboard');
        setMessage(data.message);
      } catch {
        setMessage('');
      }
    })();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Logged in as: <strong>{user.email}</strong></p>
      <p>{message}</p>
    </div>
  );
}
