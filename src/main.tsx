import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  // Query Client is the main engine of our app
  <QueryClientProvider client={queryClient}> 
    <StrictMode>
      <App />
      <ReactQueryDevtools initialIsOpen={false} position='bottom'/> 
      {/* React Query browser tools */}
    </StrictMode>,
</QueryClientProvider>
)
