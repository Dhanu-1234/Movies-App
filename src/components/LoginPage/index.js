import {Component} from 'react'
import {
  LoginPageContainer,
  LoginPageNavbar,
  LoginPageNavbarTitleImg,
  LoginPageContentContainer,
  LoginPageFormContainer,
  LoginPageFormContainerTitle,
  LoginPageForm,
  LoginPageInputLabel,
  LoginPageInput,
  LoginFormSubmitButton,
  ErrorMsg,
} from './styledComponents'

class LoginPage extends Component {
  state = {
    username: '',
    password: '',
    displayError: false,
    errorMsg: '',
  }

  onUsernameChange = event => {
    this.setState({username: event.target.value})
  }

  onPasswordChange = event => {
    this.setState({password: event.target.value})
  }

  onSuccessSubmit = jwtToken => {
    const {history} = this.props
    console.log(history)
    this.setState({displayError: false})
    history.replace('/')
  }

  onFailedSubmit = errorMsg => {
    this.setState({displayError: true, errorMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === 200) {
      const jwtToken = data.jwt_token
      this.onSuccessSubmit(jwtToken)
    } else {
      const errorMsg = data.error_msg
      this.onFailedSubmit(errorMsg)
    }
  }

  render() {
    const {username, password, displayError, errorMsg} = this.state
    return (
      <LoginPageContainer>
        <LoginPageNavbar>
          <LoginPageNavbarTitleImg src="https://res.cloudinary.com/dowxtyt04/image/upload/v1767604396/Movies%20App%20Resources/Group_7399_lxl6dg.png" />
        </LoginPageNavbar>
        <LoginPageContentContainer>
          <LoginPageFormContainer>
            <LoginPageFormContainerTitle>Login</LoginPageFormContainerTitle>
            <LoginPageForm onSubmit={this.onSubmitForm}>
              <LoginPageInputLabel htmlFor="username">
                USERNAME
              </LoginPageInputLabel>
              <LoginPageInput
                id="username"
                type="text"
                value={username}
                onChange={this.onUsernameChange}
              />
              <LoginPageInputLabel htmlFor="password">
                PASSWORD
              </LoginPageInputLabel>
              <LoginPageInput
                id="password"
                type="password"
                value={password}
                onChange={this.onPasswordChange}
              />
              {displayError && <ErrorMsg>{errorMsg}</ErrorMsg>}
              <LoginFormSubmitButton type="submit">Login</LoginFormSubmitButton>
            </LoginPageForm>
          </LoginPageFormContainer>
        </LoginPageContentContainer>
      </LoginPageContainer>
    )
  }
}

export default LoginPage
