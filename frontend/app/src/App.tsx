import './App.css'
import Receptek from './components/Receptek'
import { UjRecept } from './components/Ujrecept'

function App() {

  return (
    <>
      <header>Recept Könyv</header>
      <article>
        <UjRecept/>
        <Receptek/>
      </article>
      <footer>GraphQL-változat: Kovács Kevin</footer>
    </>
  )
}

export default App
