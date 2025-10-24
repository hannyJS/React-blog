import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Homepage from './homepage' 
import "./index.css";
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Homepage/>
     <Toaster position='top-right' richColors/>
    </BrowserRouter>
  </StrictMode>,
)
