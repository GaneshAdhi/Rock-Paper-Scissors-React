import {
  GameResultContainer,
  ResultButtonContainer,
  ResultItem,
  PersonDetail,
  ResultLogo,
  ResultName,
  PlayAgainButton,
} from './styledComponents'

const GameResultView = props => {
  const {showStatusChanges, myChoiceDetail, opponentChoiceDtail, resultText} =
    props
  const isShowStatus = () => {
    showStatusChanges()
  }
  return (
    <GameResultContainer>
      <ResultButtonContainer>
        <ResultItem>
          <PersonDetail>YOU</PersonDetail>
          <ResultLogo alt="your choice" src={myChoiceDetail.imageUrl} />
        </ResultItem>
        <ResultItem>
          <PersonDetail>OPPONENT</PersonDetail>
          <ResultLogo
            alt="opponent choice"
            src={opponentChoiceDtail.imageUrl}
          />
        </ResultItem>
      </ResultButtonContainer>
      <ResultName>{resultText}</ResultName>
      <PlayAgainButton onClick={isShowStatus}>PLAY AGAIN</PlayAgainButton>
    </GameResultContainer>
  )
}
export default GameResultView
