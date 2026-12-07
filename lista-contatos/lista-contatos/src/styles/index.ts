import styled, { createGlobalStyle } from 'styled-components'

export const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: sans-serif;
  }

  body {
    background-color: #f4f4f9;
    color: #333;
  }
`

export const Container = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 0 20px;
`

export const Titulo = styled.h1`
  text-align: center;
  margin-bottom: 24px;
  color: #2c3e50;
`

export const Botao = styled.button`
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  color: #fff;
  background-color: #2c3e50;
  margin-right: 8px;

  &:hover {
    opacity: 0.9;
  }
`

export const BotaoSalvar = styled(Botao)`
  background-color: #27ae60;
`

export const BotaoRemover = styled(Botao)`
  background-color: #c0392b;
`
