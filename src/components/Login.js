import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';
import { motion } from 'framer-motion';
import './Login.css';

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        role
      }
    }
  }
`;

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [login, { loading }] = useMutation(LOGIN_MUTATION, {
    onCompleted: (data) => {
      onLogin(data.login.token, data.login.user.role);
    },
    onError: (error) => {
      setError(error.message);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    login({ variables: { email, password } });
  };

  const demoCredentials = [
    { role: 'Admin', email: 'admin@tms.com', password: 'admin123' },
    { role: 'Employee', email: 'employee@tms.com', password: 'employee123' }
  ];

  const fillDemo = (creds) => {
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="grid-overlay"></div>
        <div className="glow-orb glow-orb-1"></div>
        <div className="glow-orb glow-orb-2"></div>
      </div>
      
      <motion.div 
        className="login-box"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div 
          className="login-header"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" width="60" height="60">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00d9ff" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <path 
                  d="M20 50 L40 30 L60 50 L40 70 Z M60 50 L80 30 L80 70 Z" 
                  fill="url(#logoGradient)"
                  stroke="url(#logoGradient)"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <h1 className="logo-text">NEXUS<span className="logo-subtitle">TMS</span></h1>
          </div>
          <p className="tagline">Transportation Command Center</p>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit} 
          className="login-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {error && (
            <motion.div 
              className="error-message"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
              </svg>
              {error}
            </motion.div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-login" disabled={loading}>
            {loading ? (
              <>
                <span className="loading"></span>
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Access System</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" />
                </svg>
              </>
            )}
          </button>
        </motion.form>

        <motion.div 
          className="demo-credentials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="divider">
            <span>Demo Credentials</span>
          </div>
          <div className="demo-buttons">
            {demoCredentials.map((creds, index) => (
              <button
                key={index}
                type="button"
                className="btn-demo"
                onClick={() => fillDemo(creds)}
              >
                <div className="demo-role">{creds.role}</div>
                <div className="demo-email">{creds.email}</div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="login-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p>Secured by End-to-End Encryption</p>
        </motion.div>
      </motion.div>

      <div className="corner-decoration corner-top-left"></div>
      <div className="corner-decoration corner-top-right"></div>
      <div className="corner-decoration corner-bottom-left"></div>
      <div className="corner-decoration corner-bottom-right"></div>
    </div>
  );
}

export default Login;
