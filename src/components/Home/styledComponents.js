import styled from 'styled-components'

export const MainContainer = styled.div`
  background-color: #223a5f;
  height: 100vh;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const HeadingScoreContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border: 2px solid #ffffff;
  border-radius: 14px;
  width: 90%;
`
export const Heading = styled.h1`
  color: #ffffff;
  font-family: Bree Serif;
  font-size: 20px;
`

export const ScoreContainer = styled.p`
  color: #223a5f;
  font-family: Roboto;
  font-size: 20px;
  font-weight: bold;
  border-radius: 12px;
  background-color: #ffffff;
  height: 90px;
  width: 90px;
  text-align: center;
  padding: 10px;
`

export const SpanNumber = styled.p`
  color: #223a5f;
  font-family: Roboto;
  font-weight: bold;
  text-align: center;
  margin-top: 10px;
`

export const ButtonListContainer = styled.ul`
  margin-top: 150px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`

export const RuleButton = styled.button`
  background-color: #ffffff;
  border: none;
  font-family: Roboto;
  color: #223a5f;
  height: 60px;
  width: 100px;
  align-self: flex-end;
  border-radius: 14px;
  font-size: 20px;
  margin-top: 100px;
  cursor: pointer;
`

export const RuleViewContainer = styled.div`
  background-color: #ffffff;
  padding: 20px;
  margin: 30px;
`

export const RuleImgViewContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`
export const RuleLogo = styled.img`
  height: 90%;
  width: 90%;
`
export const CloseButton = styled.button`
  border: none;
  background-color: transparent;
  cursor: pointer;
  align-self: flex-start;
`
