import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useI18n from '../hooks/useI18n';
import { getThemeStyles } from '../styles/themes';
import LanguageSwitcher from './common/LanguageSwitcher';
import Button from './ui/Button';

const MainForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { account, email } = location.state || {};
  
  const {
    currentLanguage,
    t,
    getTextAlign,
    getFlexDir,
    languageVersion,
    languageNames // Add this to get languageNames from useI18n
  } = useI18n();

  const themeStyles = getThemeStyles(currentLanguage);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: email || '',
    employeeId: '',
    contactNumber: '',
    feedback: ''
  });
  
  const [resume, setResume] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Force re-render when language changes
  useEffect(() => {
    // This will run every time languageVersion changes
  }, [languageVersion]);

  // Add the missing handleInputChange function
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add the missing handleResumeUpload function
  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || 
                 file.type === 'application/msword' || 
                 file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setResume(file);
    } else {
      alert(t('invalidFile'));
    }
  };

  // Add the missing handleDocumentsUpload function
  const handleDocumentsUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => 
      file.type === 'application/pdf' || 
      file.type === 'application/msword' || 
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    
    if (validFiles.length !== files.length) {
      alert(t('fileRejected'));
    }
    
    setDocuments(prev => [...prev, ...validFiles]);
  };

  // Add the missing removeDocument function
  const removeDocument = (index) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  // Complete styles object
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      ...themeStyles.container
    },
    header: {
      backgroundColor: 'white',
      borderBottom: '1px solid #dadce0',
      padding: '16px 24px'
    },
    formsHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      flexDirection: getFlexDir()
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    },
    formsLogo: {
      fontSize: '22px',
      fontWeight: '500',
      color: '#5f6368'
    },
    userInfo: {
      color: '#5f6368',
      fontSize: '14px'
    },
    content: {
      maxWidth: '768px',
      margin: '40px auto',
      padding: '0 24px'
    },
    card: {
      backgroundColor: 'white',
      border: '1px solid #dadce0',
      borderRadius: '8px',
      padding: '40px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
    },
    title: {
      fontSize: '32px',
      fontWeight: '400',
      color: '#202124',
      marginBottom: '12px',
      textAlign: getTextAlign(true)
    },
    description: {
      color: '#5f6368',
      marginBottom: '32px',
      fontSize: '14px',
      borderBottom: '1px solid #dadce0',
      paddingBottom: '24px',
      textAlign: getTextAlign(true)
    },
    formGroup: {
      marginBottom: '32px',
      textAlign: getTextAlign(true)
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#202124',
      fontSize: '14px',
      fontWeight: '500'
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      border: '1px solid #dadce0',
      borderRadius: '4px',
      fontSize: '16px',
      fontFamily: 'inherit',
      transition: 'border 0.2s',
      textAlign: getTextAlign(true)
    },
    textarea: {
      width: '100%',
      padding: '12px 14px',
      border: '1px solid #dadce0',
      borderRadius: '4px',
      fontSize: '16px',
      fontFamily: 'inherit',
      transition: 'border 0.2s',
      resize: 'vertical',
      minHeight: '100px',
      textAlign: getTextAlign(true)
    },
    fileInfo: {
      marginTop: '8px',
      padding: '8px 12px',
      backgroundColor: '#f8f9fa',
      borderRadius: '4px',
      fontSize: '14px',
      color: '#5f6368',
      textAlign: getTextAlign(true)
    },
    documentsList: {
      marginTop: '12px'
    },
    documentItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 12px',
      backgroundColor: '#f8f9fa',
      borderRadius: '4px',
      marginBottom: '4px',
      flexDirection: getFlexDir()
    },
    removeBtn: {
      background: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '4px 8px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px'
    },
    formActions: {
      textAlign: getTextAlign(),
      marginTop: '40px',
      paddingTop: '24px',
      borderTop: '1px solid #dadce0'
    },
    successMessage: {
      backgroundColor: '#d4edda',
      color: '#155724',
      padding: '12px',
      borderRadius: '4px',
      marginBottom: '16px',
      border: '1px solid #c3e6cb',
      textAlign: getTextAlign(true)
    },
    errorMessage: {
      backgroundColor: '#f8d7da',
      color: '#721c24',
      padding: '12px',
      borderRadius: '4px',
      marginBottom: '16px',
      border: '1px solid #f5c6cb',
      textAlign: getTextAlign(true)
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    const scriptURL = 'https://script.google.com/macros/s/AKfycbwtMfBn4VInVC8r8EzXNt71VAsG9b0SSs7tMULmisBctCDJQxvgYLoQ64uHCqtpjHbv/exec';
    
    const payload = {
      timestamp: new Date().toISOString(),
      account: account,
      fullName: formData.fullName,
      email: formData.email,
      employeeId: formData.employeeId,
      contactNumber: formData.contactNumber,
      feedback: formData.feedback,
      resume: resume ? resume.name : 'No resume uploaded',
      documents: documents.map(doc => doc.name).join(', '),
      status: 'Submitted',
      language: currentLanguage,
      languageName: languageNames[currentLanguage] // Now this will work
    };

    try {
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      setSubmitMessage('success');
      alert(t('formSubmitted'));
      
      // Reset form
      setFormData({
        fullName: '',
        email: email || '',
        employeeId: '',
        contactNumber: '',
        feedback: ''
      });
      setResume(null);
      setDocuments([]);
      
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error);
      setSubmitMessage('error');
      alert(t('formSubmittedAlt'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.formsHeader}>
          <div style={styles.headerLeft}>
            <div style={styles.formsLogo}>
              <span>{t('googleForms')}</span>
            </div>
            <LanguageSwitcher />
          </div>
          <div style={styles.userInfo}>
            <span>{account} • {email}</span>
          </div>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h1 style={styles.title}>{t('title')}</h1>
          <p style={styles.description}>
            {t('description')}
          </p>

          {submitMessage === 'success' && (
            <div style={styles.successMessage}>
              {t('successMessage')}
            </div>
          )}

          {submitMessage === 'error' && (
            <div style={styles.errorMessage}>
              {t('errorMessage')}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div style={styles.formGroup}>
              <label htmlFor="fullName" style={styles.label}>{t('fullName')}</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                placeholder={t('fullNamePlaceholder')}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#1a73e8'}
                onBlur={(e) => e.target.style.borderColor = '#dadce0'}
              />
            </div>

            {/* Email */}
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>{t('email')}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder={t('emailPlaceholder')}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#1a73e8'}
                onBlur={(e) => e.target.style.borderColor = '#dadce0'}
              />
            </div>

            {/* Employee ID */}
            <div style={styles.formGroup}>
              <label htmlFor="employeeId" style={styles.label}>{t('employeeId')}</label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleInputChange}
                required
                placeholder={t('employeeIdPlaceholder')}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#1a73e8'}
                onBlur={(e) => e.target.style.borderColor = '#dadce0'}
              />
            </div>

            {/* Contact Number */}
            <div style={styles.formGroup}>
              <label htmlFor="contactNumber" style={styles.label}>{t('contactNumber')}</label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleInputChange}
                required
                placeholder={t('contactNumberPlaceholder')}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#1a73e8'}
                onBlur={(e) => e.target.style.borderColor = '#dadce0'}
              />
            </div>

            {/* Resume Upload */}
            <div style={styles.formGroup}>
              <label htmlFor="resume" style={styles.label}>{t('resume')}</label>
              <input
                type="file"
                id="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                required
                style={styles.input}
              />
              {resume && (
                <div style={styles.fileInfo}>
                  {t('selected')} {resume.name}
                </div>
              )}
            </div>

            {/* Additional Documents */}
            <div style={styles.formGroup}>
              <label htmlFor="documents" style={styles.label}>{t('additionalDocuments')}</label>
              <input
                type="file"
                id="documents"
                accept=".pdf,.doc,.docx"
                multiple
                onChange={handleDocumentsUpload}
                style={styles.input}
              />
              {documents.length > 0 && (
                <div style={styles.documentsList}>
                  <p style={{ marginBottom: '8px', color: '#5f6368', fontSize: '14px' }}>
                    {t('selectedDocuments')}
                  </p>
                  {documents.map((doc, index) => (
                    <div key={index} style={styles.documentItem}>
                      <span style={{ fontSize: '14px', color: '#202124' }}>{doc.name}</span>
                      <button 
                        type="button" 
                        onClick={() => removeDocument(index)}
                        style={styles.removeBtn}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                      >
                        {t('remove')}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Feedback */}
            <div style={styles.formGroup}>
              <label htmlFor="feedback" style={styles.label}>{t('feedback')}</label>
              <textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleInputChange}
                rows="4"
                placeholder={t('feedbackPlaceholder')}
                style={styles.textarea}
                onFocus={(e) => e.target.style.borderColor = '#1a73e8'}
                onBlur={(e) => e.target.style.borderColor = '#dadce0'}
              />
            </div>

            {/* Submit Button */}
            <div style={styles.formActions}>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                variant="primary"
              >
                {isSubmitting ? t('submitting') : t('submit')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MainForm;