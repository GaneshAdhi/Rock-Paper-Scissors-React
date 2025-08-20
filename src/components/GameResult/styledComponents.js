import styled from 'styled-components'

export const GameResultContainer = styled.div`
  width: 90%;
  margin-top: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const ResultButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  width: 100%;
`

export const ResultItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

export const PersonDetail = styled.p`
  font-family: Roboto;
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
`

export const ResultLogo = styled.img`
  height: 100px;
  width: 100px;
`

export const ResultName = styled.p`
  font-family: Roboto;
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  text-align: center;
  margin-top: 5px;
`

export const PlayAgainButton = styled.button`
  margin-top: 15px;
  height: 60px;
  width: 100px;
  background-color: #ffffff;
  cursor: pointer;
  color: #223a5f;
  border-radius: 12px;
  border: none;
  font-size: 15px;
  font-weight: bold;
  font-family: Roboto;
`
