import styled from 'styled-components'

export const LoginPageContainer = styled.div`
  background-image: url('https://res.cloudinary.com/dowxtyt04/image/upload/v1767601075/Movies%20App%20Resources/netfilx_1_hqxyu5.png');
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  @media screen and (max-width: 768px) {
    background: #0c0b10;
  }
`

export const LoginPageNavbar = styled.nav`
  width: 80%;
  height: 120px;
  display: flex;
  flex-directions: row;
  justify-content: flex-start;
  align-items: center;
  padding-left: 10%;
  @media screen and (max-width: 768px) {
    padding-left: 10%;
  }
`

export const LoginPageNavbarTitleImg = styled.img`
  @media screen and (max-width: 768px) {
    height: 40px;
    width: 150px;
  }
`

export const LoginPageContentContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const LoginPageFormContainer = styled.div`
  background-image: url('https://res.cloudinary.com/dowxtyt04/image/upload/v1767611215/Movies%20App%20Resources/Rectangle_1448_yqqxa5.png');
  background-size: cover;
  width: 40%;
  height: 50%;
  align-self: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  @media screen and (max-width: 768px) {
    width: 80%;
  }
  @media screen and (min-width: 1300px) {
    height: 76%;
  }
`

export const LoginPageFormContainerTitle = styled.h1`
  font-family: Roboto;
  color: #ffffff;
  font-weight: 500;
  text-align: center;
`

export const LoginPageForm = styled.form`
  width: 70%;
  padding-top: 5%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  @media screen and (max-width: 768px) {
    width: 90%;
  }
`

export const LoginPageInputLabel = styled.label`
  color: #ffffff;
  font-family: Roboto;
  margin: 8px 0px 5px 0px;
`

export const LoginPageInput = styled.input`
  height: 35px;
  width: 100%;
  background-color: #333333;
  color: #ffffff;
  margin-bottom: 15px;
  outline: none;
  border-width: 0px;
  padding-left: 15px;
  font-size: 15px;
  border-radius: 5px;
`

export const ErrorMsg = styled.p`
  color: red;
  margin: 0px 0px 15px 0px;
  @media screen and (max-width: 768px) {
    font-size: 13px;
  }
`

export const LoginFormSubmitButton = styled.button`
  height: 38px;
  width: 100%;
  background-color: #e50914;
  color: #ffffff;
  border-width: 0px;
  margin: 15px 0px 15px 0px;
  cursor: pointer;
  border-radius: 5px;
  @media screen and (max-width: 768px) {
    margin: 10px 0px 15px 0px;
  }
`
