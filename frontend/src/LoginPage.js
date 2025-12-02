// ✅ Final merged login page using new modern styles with EMS logic retained
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: formData.email, password: formData.password }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('username', data.username || formData.email);
        localStorage.setItem('authExpiry', Date.now() + 1000 * 60 * 60 * 24);
        navigate('/Front1', { replace: true });
      } else {
        setError(data.message || 'Login failed.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      fontFamily: 'Inter, sans-serif',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
    },
    mainCard: {
      display: 'flex',
      width: '100%',
      maxWidth: '900px',
      height: '550px',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.15)',
      backgroundColor: '#fff',
    },
    leftPanel: {
      flex: 1,
      backgroundColor: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      position: 'relative',
    },
    logoContainer: {
      position: 'absolute',
      top: '40px',
      left: '40px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    logoIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#8A2BE2',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 'bold',
      fontSize: '1.2rem',
    },
    logoText: {
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#333',
    },
    loginFormBox: {
      width: '100%',
      maxWidth: '300px',
    },
    inputGroup: {
      marginBottom: '1rem',
      position: 'relative',
    },
    inputField: {
      width: '100%',
      padding: '0.75rem 1rem 0.75rem 2.5rem',
      border: '1px solid #ddd',
      borderRadius: '5px',
      backgroundColor: '#fefefe',
      fontSize: '1rem',
      color: '#333',
    },
    inputIcon: {
      position: 'absolute',
      left: '0.8rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#888',
    },
    passwordToggle: {
      position: 'absolute',
      right: '0.8rem',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#888',
    },
    loginButton: {
      width: '100%',
      padding: '0.8rem',
      backgroundColor: '#8A2BE2',
      border: 'none',
      borderRadius: '5px',
      color: '#fff',
      fontSize: '1.1rem',
      fontWeight: '700',
      marginTop: '1.5rem',
      cursor: 'pointer',
    },
    errorText: {
      color: '#e53935',
      marginTop: 8,
      fontSize: '0.9rem',
    },
    rightPanel: {
      flex: 1,
      backgroundColor: '#8A2BE2',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    illustration: {
      width: '100%',
      maxWidth: '400px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.mainCard}>
        <div style={styles.leftPanel}>
          <div style={styles.logoContainer}>
            <div style={styles.logoIcon}>⚡</div>
            <span style={styles.logoText}>EMS Login</span>
          </div>
          <div style={styles.loginFormBox}>
            <form onSubmit={handleLogin}>
              <div style={styles.inputGroup}>
                <Mail size={20} style={styles.inputIcon} />
                <input
                  type="text"
                  name="email"
                  placeholder="Enter your username"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.inputField}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <Lock size={20} style={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleInputChange}
                  style={styles.inputField}
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  style={styles.passwordToggle}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {error && <div style={styles.errorText}>⚠️ {error}</div>}
              <motion.button
                type="submit"
                disabled={isLoading}
                style={styles.loginButton}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </motion.button>
            </form>
          </div>
        </div>
        <div style={styles.rightPanel}>
          <img
            src="https://i.pinimg.com/736x/61/7c/e2/617ce20b95c238bd8afca6b8ce8cb2bd.jpg"
            alt="Illustration"
            style={styles.illustration}
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
