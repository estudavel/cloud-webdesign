import { Counter } from './Counter'

export default function Page() {
  return (
    <main>
      <h1>React com Next.js</h1>
      <section className="grid" aria-label="Validação">
        <article>Layout responsivo</article>
        <article><Counter /></article>
      </section>
    </main>
  )
}
