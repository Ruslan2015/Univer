import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import { Button } from '@gravity-ui/uikit';
import { TextInput } from '@gravity-ui/uikit';

import { useState } from 'react';
import { useStore } from './hooks/useStore';
import './App.css';

const sendFormData = (formData) => {
  console.log(formData);
};

function App() {
  const { getState, updateState } = useStore();

  const onChange = ({ target }) => {
    updateState(target.name, target.value);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    sendFormData(getState());
  };

  const { email, login, password } = getState();

  return (
    <>
      <form onSubmit={onSubmit}>
        <TextInput name="email" type="email" value={email} placeholder="E-mail" onChange={onChange} />
        <TextInput name="login" type="text" value={login} placeholder="Логин" onChange={onChange} />
        <TextInput
          name="password"
          type="password"
          value={password}
          placeholder="Пароль"
          onChange={onChange}
        />
        <Button type="submit">Отправить</Button>;
      </form>
    </>
  );
}

export default App;
