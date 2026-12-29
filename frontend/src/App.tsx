
import { useState } from 'react'
import { LoginPage } from './pages/LoginPage'
import { CartorioPage } from './pages/CartorioPage'

function App() {
  const [telaAtual, setTelaAtual] = useState<'login' | 'cartorio'>('login')

  if (telaAtual === 'cartorio') {
    return <CartorioPage onVoltar={() => setTelaAtual('login')} />
  }

  return <LoginPage onLoginSuccess={() => setTelaAtual('cartorio')} />
}

export default App
