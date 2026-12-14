import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App'
import { carregarVLibras } from './a11y/vlibras'
import { apagarLocal } from './lib/storage'

// A avaliação piloto (estrelas) saiu do site: apaga a nota antiga de quem já votou.
apagarLocal('mv:avaliacao')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

carregarVLibras()
