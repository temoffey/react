import { createRoot } from 'react-dom/client'
import './index.css'
import 'font-awesome/css/font-awesome.min.css';
import App from './components/App.tsx'

createRoot(document.getElementById('app')!).render(<App />)
