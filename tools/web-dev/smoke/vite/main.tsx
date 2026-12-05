import { createRoot } from 'react-dom/client'
import { Counter } from '../shared/Counter'
import '../static/layout.css'

createRoot(document.getElementById('root')!).render(
  <main>
    <h1>React com Vite</h1>
    <section className="grid" aria-label="Validação">
      <article>Layout responsivo</article>
      <article><Counter /></article>
    </section>
  </main>,
)
