import AuthLayout from '../components/AuthLayout';
import './RegisterSuccess.scss';
import { useShopTranslation } from '../i18n/useShopTranslation';
import { api } from '../api';
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function Register() {
  const { t } = useShopTranslation();
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const successTitle = useRef(null);
  useEffect(() => { if (success) successTitle.current?.focus(); }, [success]);
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError('');

    if (!login || !email || !password) {
      return setError(t("Пожалуйста, заполните все обязательные поля!"));
    }

    setBusy(true);
    try {
      await api('/auth/register', { method: 'POST', body: JSON.stringify({ username: login, email, password }) });

      setPassword('');
      setSuccess(true);

    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  if (success) return (
    <main className="registration-success">
      <section aria-labelledby="registration-success-title">
        <div className="registration-success__check" aria-hidden="true">✓</div>
        <p className="registration-success__brand">DEPORTE</p>
        <h1 id="registration-success-title" ref={successTitle} tabIndex={-1}>{t('registrationSuccessTitle')}</h1>
        <p>{t('registrationSuccessBody')}</p>
        <Link className="registration-success__login" to="/login">{t('registrationSuccessLogin')}</Link>
        <Link className="registration-success__catalog" to="/catalog">{t('registrationSuccessCatalog')}</Link>
      </section>
    </main>
  );
  return (
    <AuthLayout>
        <h2 style={{ fontSize: '26px', fontWeight: 900, marginBottom: '25px', letterSpacing: '1px', textAlign: 'center' }}>{t("РЕГИСТРАЦИЯ")}</h2>
        
        {error && <div style={{ color: '#e74c3c', backgroundColor: 'rgba(231,76,60,0.1)', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px', border: '1px solid #e74c3c' }}>{error}</div>}

        <form onSubmit={handleRegisterSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', opacity: 0.6, marginBottom: '8px' }}>{t("Ваше имя (Логин) *")}</label>
            <input type="text" value={login} onChange={e => setLogin(e.target.value)} placeholder="Nika_Deporte" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', opacity: 0.6, marginBottom: '8px' }}>{t("Email адрес *")}</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nika@example.com" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontSize: '14px', opacity: 0.6, marginBottom: '8px' }}>{t("Пароль *")}</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '6px' }} />
          </div>

          <button type="submit" disabled={busy} aria-busy={busy} style={{ width: '100%', padding: '15px', backgroundColor: '#2ecc71', color: 'var(--text-main)', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
            {t("СОЗДАТЬ АККАУНТ")}
          </button>
        </form>

        <p style={{ marginTop: '25px', textAlign: 'center', opacity: 0.6, fontSize: '14px' }}>
          {t("Уже есть аккаунт?")} <Link to="/login" style={{ color: '#e67e22', textDecoration: 'underline' }}>{t("Войти")}</Link>
        </p>
    </AuthLayout>
  );
}

export default Register;