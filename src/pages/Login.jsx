import '../styles/_password.scss';
import { api } from '../api';
import { useShopTranslation } from '../i18n/useShopTranslation';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../slices/authSlice';
import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
/*кароч не забыть про redux thunk и подчить эту форму фхода*/
function PasswordRecovery({ token, onBack }) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [done, setDone] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (token && fields.get('password') !== fields.get('repeat')) {
      setNotice('Пароли не совпадают');
      return;
    }
    setBusy(true);
    setNotice('');
    try {
      const body = token ? { token, new_password: fields.get('password') } : { email: fields.get('email') };
      await api(token ? '/auth/password/reset' : '/auth/password/reset-request', {
        method: 'POST', body: JSON.stringify(body),
      });
      setDone(true);
      setNotice(token ? 'Пароль изменён. Теперь можно войти.' :
        'Если аккаунт с таким адресом существует, письмо со ссылкой появится в тестовой почте.');
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <section className="password-panel">
    <h2>{token ? 'Новый пароль' : 'Восстановление пароля'}</h2>
    {!done && <form onSubmit={submit} className="password-form">
      {token ? <>
        <label>Новый пароль <input name="password" type="password" autoComplete="new-password" minLength={4} maxLength={128} required /></label>
        <label>Повторите пароль <input name="repeat" type="password" autoComplete="new-password" minLength={4} maxLength={128} required /></label>
      </> : <label>Почта аккаунта <input name="email" type="email" autoComplete="email" maxLength={255} required /></label>}
      <button className="password-submit" type="submit" disabled={busy}>{token ? 'Сохранить пароль' : 'Отправить ссылку'}</button>
    </form>}
    {notice && <p className="password-message" role={done ? "status" : "alert"}>{notice}</p>}
    <button className="password-link" type="button" onClick={onBack}>Вернуться ко входу</button>
  </section>;
}

function Login() {
  const { t, productText, formatMoney } = useShopTranslation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const token = params.get("reset");
  const [recovering, setRecovering] = useState(false);
  const dispatch = useDispatch();
  const busy = useSelector(state => state.auth.loginStatus === 'loading');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      return setError(t("Пожалуйста, заполните все поля, а то не круто чел!"));
    }

    try {
      await dispatch(loginUser({ username: email, password })).unwrap();
      navigate('/profile'); // Улетаем в личный кабинет

    } catch (err) {
      setError(typeof err === 'string' ? err : err.message);
    }
  };

  return (
    <div style={{ padding: '140px 40px', color: 'var(--text-main)', maxWidth: '450px', margin: '0 auto' }}>
      <div style={{ backgroundColor: 'var(--surface)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
        {recovering || token ? <PasswordRecovery key={token || 'request'} token={token}
          onBack={() => { setRecovering(false); setParams({}, { replace: true }); }} /> : <>
        <h2 style={{ fontSize: '26px', fontWeight: 900, marginBottom: '25px', letterSpacing: '1px', textAlign: 'center' }}>{t("ВХОД В АККАУНТ")}</h2>
        
        {error && <div style={{ color: '#e74c3c', backgroundColor: 'rgba(231,76,60,0.1)', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px', border: '1px solid #e74c3c' }}>{error}</div>}

        <form autoComplete="off" onSubmit={handleLoginSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', opacity: 0.6, marginBottom: '8px' }}>{t("Email или логин")}</label>
            <input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder={t("Email или логин")} style={{ width: '100%', padding: '12px', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontSize: '14px', opacity: 0.6, marginBottom: '8px' }}>{t("Пароль")}</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={t("Пароль")} style={{ width: '100%', padding: '12px', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '6px' }} />
          </div>

          <button type="submit" disabled={busy} style={{ width: '100%', padding: '15px', backgroundColor: '#e67e22', color: 'var(--text-main)', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
            {t("ВОЙТИ ➔")}
          </button>
        </form>
        <button type="button" className="password-link" onClick={() => setRecovering(true)}>Забыли пароль?</button>

        <p style={{ marginTop: '25px', textAlign: 'center', opacity: 0.6, fontSize: '14px' }}>
          {t("Ещё нет профиля?")} <Link to="/register" style={{ color: '#2ecc71', textDecoration: 'underline' }}>{t("Зарегистрироваться")}</Link>
        </p>
        </>}
      </div>
    </div>
  );
}

export default Login;

/*вроде закончила,а вроде проверь потом*/