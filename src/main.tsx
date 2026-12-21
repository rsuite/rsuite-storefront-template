import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { CustomProvider } from 'rsuite';
import 'rsuite/dist/rsuite.css';
import './styles.css';
import App from './App';

function Root() {
  const [dark, setDark] = useState(() => {
    try {
      return (
        (localStorage.getItem('theme') ??
          (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'
      );
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.dataset.mode = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* Session only */
    }
  }, [dark]);
  return (
    <CustomProvider theme={dark ? 'dark' : 'light'}>
      <App dark={dark} toggle={() => setDark(!dark)} />
    </CustomProvider>
  );
}
createRoot(document.getElementById('root')!).render(<Root />);
