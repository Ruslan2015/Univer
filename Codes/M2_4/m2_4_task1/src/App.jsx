import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import { ThemeProvider } from '@gravity-ui/uikit';
import { Button } from '@gravity-ui/uikit';
import { TextInput } from '@gravity-ui/uikit';
import { Label } from '@gravity-ui/uikit';

import { useState } from 'react';
import { useStore } from './hooks/useStore';
import './App.css';

const sendFormData = (formData) => {
  console.log(formData);
};

function App() {
  const { getState, updateState } = useStore();
  const [loginError, setLoginError] = useState(null);

  const onEmailValid = (email) => {
    console.log(`Проверяю ${email}`);
    let newError = null;
    if (!/[a-zA-z.0-9]+@[a-zA-Z]+.[a-zA-Z]+/.test(email)) {
      newError = 'Не верный формат электронной почты';
    } else {
      newError = null;
    }
    setLoginError(newError);
    //console.log(loginError);
  };

  const onChange = ({ target }) => {
    updateState(target.name, target.value);
    if (target.name == 'email') {
      onEmailValid(target.value);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    sendFormData(getState());
  };

  const { email, password, rPassword } = getState();

  return (
    <ThemeProvider theme="light">
      <h2>Регистрация пользователя</h2>
      <form onSubmit={onSubmit}>
        {loginError && <Label theme="danger">{loginError}</Label>}
        <TextInput name="email" type="email" value={email} placeholder="E-mail" onChange={onChange} />
        <TextInput
          name="password"
          type="passwortd"
          value={password}
          placeholder="Пароль"
          onChange={onChange}
        />
        <TextInput
          name="rPassword"
          type="password"
          value={rPassword}
          placeholder="Повтор пароля"
          onChange={onChange}
        />
        <Button type="submit" view="outlined-action" size="l" disabled={!!loginError}>
          Зарегистрироваться
        </Button>
      </form>
    </ThemeProvider>
  );
}

export default App;
