import { StrictMode } from 'react'
import * as ReactDOMClient from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Temporary fix for React 19 + Vite interop issue where named export might be missing
// @ts-ignore
const createRoot = ReactDOMClient.createRoot || ReactDOMClient.default?.createRoot;

if (createRoot) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  console.error('Failed to find createRoot in react-dom/client');
}
