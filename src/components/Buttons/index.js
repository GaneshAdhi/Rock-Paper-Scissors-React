import {ButtonItem, Custombutton, ButtonLogo} from './styledComponents'

const ButtonItems = props => {
  const {buttonDetail, setMyChoices} = props
  const {id, imageUrl} = buttonDetail
  const lowerCaseId = id.toLowerCase()
  const onClickFuntion = () => {
    setMyChoices(id, imageUrl)
  }
  return (
    <ButtonItem>
      <Custombutton
        data-testid={`${lowerCaseId}Button`}
        onClick={onClickFuntion}
      >
        <ButtonLogo alt={id} src={imageUrl} />
      </Custombutton>
    </ButtonItem>
  )
}
export default ButtonItems
