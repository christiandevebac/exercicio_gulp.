import { ChangeEvent, FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { adicionar } from '../../store/reducers/contatos'
import { BotaoSalvar } from '../../styles'

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`

const Campo = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
`

const Formulario = () => {
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (e: FormEvent) => {
    e.preventDefault()
    dispatch(adicionar({ nome, email, telefone }))
    setNome('')
    setEmail('')
    setTelefone('')
  }

  return (
    <Form onSubmit={cadastrarContato}>
      <Campo
        type="text"
        placeholder="Nome completo"
        value={nome}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setNome(e.target.value)}
        required
      />
      <Campo
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        required
      />
      <Campo
        type="tel"
        placeholder="Telefone"
        value={telefone}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setTelefone(e.target.value)}
        required
      />
      <BotaoSalvar type="submit">Adicionar Contato</BotaoSalvar>
    </Form>
  )
}

export default Formulario
