import {Component} from 'react'

import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import ButtonItems from '../Buttons'

import GameResultView from '../GameResult'

import {
  MainContainer,
  HeadingScoreContainer,
  Heading,
  ScoreContainer,
  SpanNumber,
  ButtonListContainer,
  RuleButton,
  RuleViewContainer,
  RuleImgViewContainer,
  RuleLogo,
  CloseButton,
} from './styledComponents'

class HomePageComponent extends Component {
  state = {
    myChoice: {},
    opponentChoice: {},
    isShow: true,
    score: 0,
    winText: '',
  }

  setMyChoice = (id, imageUrl) => {
    const {choicesLists} = this.props
    const myOption = {id, imageUrl}
    const randomOptionNumber = Math.floor(Math.random() * choicesLists.length)
    const oppositeOption = choicesLists[randomOptionNumber]
    if (id === 'ROCK' && oppositeOption.id === 'SCISSORS') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score + 1,
        winText: 'YOU WON',
      }))
    } else if (id === 'ROCK' && oppositeOption.id === 'PAPER') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score - 1,
        winText: 'YOU LOSE',
      }))
    } else if (id === 'PAPER' && oppositeOption.id === 'ROCK') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score + 1,
        winText: 'YOU WON',
      }))
    } else if (id === 'PAPER' && oppositeOption.id === 'SCISSORS') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score - 1,
        winText: 'YOU LOSE',
      }))
    } else if (id === 'SCISSORS' && oppositeOption.id === 'ROCK') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score - 1,
        winText: 'YOU LOSE',
      }))
    } else if (id === 'SCISSORS' && oppositeOption.id === 'PAPER') {
      this.setState(pre => ({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        score: pre.score + 1,
        winText: 'YOU WON',
      }))
    } else {
      this.setState({
        isShow: false,
        myChoice: myOption,
        opponentChoice: oppositeOption,
        winText: 'IT IS DRAW',
      })
    }
  }

  showStatusChange = () => {
    this.setState({isShow: true})
  }

  render() {
    const {choicesLists} = this.props
    const {isShow, myChoice, opponentChoice, winText, score} = this.state
    return (
      <MainContainer>
        <HeadingScoreContainer>
          <Heading>
            ROCK <br /> PAPER <br /> SCISSORS
          </Heading>
          <ScoreContainer>
            Score
            <br />
            <SpanNumber>{score}</SpanNumber>
          </ScoreContainer>
        </HeadingScoreContainer>
        {isShow && (
          <ButtonListContainer>
            {choicesLists.map(each => (
              <ButtonItems
                setMyChoices={this.setMyChoice}
                key={each.id}
                buttonDetail={each}
              />
            ))}
          </ButtonListContainer>
        )}
        {!isShow && (
          <GameResultView
            isShowResultStatus={isShow}
            myChoiceDetail={myChoice}
            opponentChoiceDtail={opponentChoice}
            resultText={winText}
            showStatusChanges={this.showStatusChange}
          />
        )}
        <Popup modal trigger={<RuleButton>Rules</RuleButton>}>
          {close => (
            <RuleViewContainer>
              <RuleImgViewContainer>
                <RuleLogo
                  alt="rules"
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                />
                <CloseButton type="button" onClick={() => close()}>
                  <RiCloseLine />
                </CloseButton>
              </RuleImgViewContainer>
            </RuleViewContainer>
          )}
        </Popup>
      </MainContainer>
    )
  }
}

export default HomePageComponent
