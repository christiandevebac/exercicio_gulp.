import { Provider, useSelector } from 'react-redux'
import Contato from './components/Contato'
import Formulario from './components/Formulario'
import store, { RootReducer } from './store'
import { Container, EstiloGlobal, Titulo } from './styles'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)

  return (
    <>
      {itens.map((c) => (
        <Contato
          key={c.id}
          id={c.id}
          nome={c.nome}
          email={c.email}
          telefone={c.telefone}
        />
      ))}
    </>
  )
}

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <Container>
        <Titulo>Lista de Contatos</Titulo>
        <Formulario />
        <ListaDeContatos />
      </Container>
    </Provider>
  )
}

export default App
