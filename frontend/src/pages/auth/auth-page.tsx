import { useState } from "react";
import { authApi } from "../../api/auth-api";


export function AuthPage() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')

  async function auth() {
    if (!login || !password) {
      alert("Заполните поля")
      return
    }

    const res = await authApi.login(login, password)
    if (res.data.token) {
      localStorage.setItem('token', res.data.token)
      location.href = '/tasks'
    }
  }

  return (
    <div>
      <div style={{display: 'flex', flexDirection: 'column', gap: '10px', width: '400px', marginLeft: '50%', transform: 'translateX(-50%)', marginTop: '50px'}}>
        <h1>Вход</h1>
        <input placeholder="Логин" value={login} onChange={e => setLogin(e.target.value)} />
        <input placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={auth}>Войти</button>
      </div>
    </div>
  );
}