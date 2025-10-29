// components/AccountSwitch.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AccountSwitch = () => {
  const [selectedAccount, setSelectedAccount] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const accounts = [
    { id: 1, name: 'Personal Account', email: 'user.personal@gmail.com' },
    { id: 2, name: 'Work Account', email: 'user.work@company.com' },
    { id: 3, name: 'Other Account', email: 'user.other@gmail.com' }
  ];

  // Inline Styles
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: "'Roboto', 'Arial', sans-serif"
    },
    googleHeader: {
      width: '100%',
      padding: '20px',
      borderBottom: '1px solid #dadce0'
    },
    googleLogo: {
      fontSize: '22px',
      fontWeight: '500',
      color: '#5f6368'
    },
    card: {
      maxWidth: '448px',
      width: '100%',
      margin: '40px auto',
      padding: '48px 40px 36px',
      border: '1px solid #dadce0',
      borderRadius: '8px',
      textAlign: 'center'
    },
    title: {
      fontSize: '24px',
      fontWeight: '400',
      marginBottom: '8px',
      color: '#202124'
    },
    subtitle: {
      color: '#5f6368',
      marginBottom: '24px'
    },
    accountsList: {
      marginBottom: '24px'
    },
    accountItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px',
      border: '1px solid #dadce0',
      borderRadius: '16px',
      marginBottom: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    accountItemSelected: {
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px',
      border: '1px solid #1a73e8',
      borderRadius: '16px',
      marginBottom: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      backgroundColor: '#e8f0fe'
    },
    accountAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#1a73e8',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '500',
      marginRight: '16px'
    },
    accountInfo: {
      textAlign: 'left'
    },
    accountName: {
      fontWeight: '500',
      color: '#202124'
    },
    accountEmail: {
      color: '#5f6368',
      fontSize: '14px'
    },
    emailForm: {
      textAlign: 'left'
    },
    formGroup: {
      marginBottom: '24px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#5f6368',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      border: '1px solid #dadce0',
      borderRadius: '4px',
      fontSize: '16px',
      transition: 'border 0.2s'
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '12px'
    },
    primaryBtn: {
      backgroundColor: '#1a73e8',
      color: 'white',
      border: 'none',
      padding: '10px 24px',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    primaryBtnDisabled: {
      backgroundColor: '#dadce0',
      color: 'white',
      border: 'none',
      padding: '10px 24px',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'not-allowed'
    },
    secondaryBtn: {
      backgroundColor: 'transparent',
      color: '#1a73e8',
      border: '1px solid #dadce0',
      padding: '10px 24px',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    focus: {
      outline: 'none',
      borderColor: '#1a73e8'
    },
    hoverPrimary: {
      backgroundColor: '#1669d6'
    },
    hoverSecondary: {
      backgroundColor: '#f8f9fa'
    },
    hoverAccount: {
      backgroundColor: '#f8f9fa',
      borderColor: '#1a73e8'
    }
  };

  const handleAccountSelect = (account) => {
    setSelectedAccount(account.name);
    setEmail(account.email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedAccount && email) {
      navigate('/form', { state: { account: selectedAccount, email } });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.googleHeader}>
        <div style={styles.googleLogo}>
          <span>Google</span>
        </div>
      </div>
      
      <div style={styles.card}>
        <h2 style={styles.title}>Choose an account</h2>
        <p style={styles.subtitle}>to continue to Google Forms</p>
        
        <div style={styles.accountsList}>
          {accounts.map(account => (
            <div 
              key={account.id}
              style={selectedAccount === account.name ? styles.accountItemSelected : styles.accountItem}
              onClick={() => handleAccountSelect(account)}
              onMouseOver={(e) => {
                if (selectedAccount !== account.name) {
                  e.target.style.backgroundColor = styles.hoverAccount.backgroundColor;
                  e.target.style.borderColor = styles.hoverAccount.borderColor;
                }
              }}
              onMouseOut={(e) => {
                if (selectedAccount !== account.name) {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.borderColor = styles.accountItem.border;
                }
              }}
            >
              <div style={styles.accountAvatar}>
                {account.name.charAt(0)}
              </div>
              <div style={styles.accountInfo}>
                <div style={styles.accountName}>{account.name}</div>
                <div style={styles.accountEmail}>{account.email}</div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={styles.emailForm}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = styles.focus.borderColor}
              onBlur={(e) => e.target.style.borderColor = styles.input.border}
            />
          </div>
          
          <div style={styles.buttonGroup}>
            <button 
              type="button" 
              style={styles.secondaryBtn}
              onClick={() => window.location.reload()}
              onMouseOver={(e) => e.target.style.backgroundColor = styles.hoverSecondary.backgroundColor}
              onMouseOut={(e) => e.target.style.backgroundColor = styles.secondaryBtn.backgroundColor}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              style={!selectedAccount || !email ? styles.primaryBtnDisabled : styles.primaryBtn}
              disabled={!selectedAccount || !email}
              onMouseOver={(e) => {
                if (selectedAccount && email) {
                  e.target.style.backgroundColor = styles.hoverPrimary.backgroundColor;
                }
              }}
              onMouseOut={(e) => {
                if (selectedAccount && email) {
                  e.target.style.backgroundColor = styles.primaryBtn.backgroundColor;
                }
              }}
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountSwitch;