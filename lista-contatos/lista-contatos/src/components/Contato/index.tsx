import { ChangeEvent, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import ContatoModel from '../../models/Contato'
import { editar, remover } from '../../store/reducers/contatos'
import { Botao, BotaoRemover, BotaoSalvar } from '../../styles'

const Card = styled.div`
  background: #fff;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  margin-bottom: 12px;
`

const Info = styled.p`
  margin-bottom: 6px;
  font-size: 15px;
`

const InputEditar = styled.input`
  display: block;
  width: 100%;
  padding: 8px;
  margin-bottom: 8px;
  border: 1px solid #bbb;
  border-radius: 4px;
`

const Acoes = styled.div`
  margin-top: 12px;
`

const Contato = ({
  id,
  nome: nomeOriginal,
  email: emailOriginal,
  telefone: telefoneOriginal
}: ContatoModel) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState(nomeOriginal)
  const [email, setEmail] = useState(emailOriginal)
  const [telefone, setTelefone] = useState(telefoneOriginal)

  useEffect(() => {
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
  }, [nomeOriginal, emailOriginal, telefoneOriginal])

  const cancelarEdicao = () => {
    setEstaEditando(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
  }

  const salvarEdicao = () => {
    dispatch(editar({ id, nome, email, telefone }))
    setEstaEditando(false)
  }

  return (
    <Card>
      {estaEditando ? (
        <>
          <InputEditar
            value={nome}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setNome(e.target.value)}
          />
          <InputEditar
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />
          <InputEditar
            value={telefone}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setTelefone(e.target.value)}
          />
        </>
      ) : (
        <>
          <Info>
            <strong>Nome:</strong> {nome}
          </Info>
          <Info>
            <strong>E-mail:</strong> {email}
          </Info>
          <Info>
            <strong>Telefone:</strong> {telefone}
          </Info>
        </>
      )}

      <Acoes>
        {estaEditando ? (
          <>
            <BotaoSalvar onClick={salvarEdicao}>Salvar</BotaoSalvar>
            <BotaoRemover onClick={cancelarEdicao}>Cancelar</BotaoRemover>
          </>
        ) : (
          <>
            <Botao onClick={() => setEstaEditando(true)}>Editar</Botao>
            <BotaoRemover onClick={() => dispatch(remover(id))}>Remover</BotaoRemover>
          </>
        )}
      </Acoes>
    </Card>
  )
}

export default Contato

