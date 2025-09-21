// Style your components here
import styled from 'styled-components/macro'

export const AppContainer = styled.div`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const MemeGeneratorContainer = styled.div`
    width: 100%;
    max-width: 550px;
    display: flex;
    flex-direction: column;
    padding-left: 24px;
    padding-right: 24px;
    padding-top: 32px;
    padding-bottom: 32px;
    @media screen and (min-width: 768px) {
        width: 85%;
        max-width: 1140px;
    }
`

export const Heading = styled.h1`
    color: #35469c;
    font-family: "Open Sans";
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 16px;
    @media screen and (min-width: 768px) {
        font-size: 36px;
        text-align: left;
    }
`

export const FormAndMemeContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media screen and (min-width: 768px) {
        flex-direction: row-reverse;
    }
`

export const MemeContainer = styled.div`
    background-image: url(${props => props.backgroundImage});
    background-size: cover;
    height: 300px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: center;
    align-items: center;
    padding-left: 10px;
    padding-right: 10px;
    margin-bottom: 50px;
    @media screen and (min-width: 768px) {
        width: 48%;
        margin-top: 5px;
        margin-bottom: 20px;
    }
`

export const TextContent = styled.p`
    color: #ffffff;
    font-size: ${props => props.activeFontSizeId}px;
    font-family: "Open Sans";
    font-weight: 600;
`

export const MemeGeneratorForm = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    @media screen and (min-width: 768px) {
        width: 40%;
    }
`

export const CustomLabel = styled.label`
    color: #7e858e;
    font-size: 12px;
    font-family: "Open Sans";
    font-weight: 500;
    line-height: 1.4;
    margin-bottom: 0px;
`

export const CustomInput = styled.input`
    background-color: #ffffff;
    color: #5a7184;
    height: 40px;
    font-family: "Open Sans";
    margin-top: 5px;
    margin-bottom: 20px;
    padding-left: 14px;
    padding-right: 14px;
    padding-top: 12px;
    padding-bottom: 12px;
    outline: none;
`

export const CustomSelect = styled.select`
    background-color: #ffffff;
    color: #1e293b;
    height: 40px;
    border: 1px solid #d7dfe9;
    border-radius: 5px;
    padding: 10px;
    margin-top: 10px;
    margin-bottom: 10px;
    outline: none;
`

export const CustomOption = styled.option`
    font-size: 16px;
    font-family: "Open Sans";
    padding-left: 14px;
    padding-right: 14px;
    padding-bottom: 12px;
`

export const GenerateButton = styled.button`
    background-color: #ffffff;
    color: #1e293b;
    min-width: 25px;
    max-width: 150px;
    font-size: 14px;
    font-family: "Open Sans";
    font-weight: 600;
    border: none;
    border-radius: 6px;
    margin-top: 15px;
    padding-left: 24px;
    padding-right: 24px;
    padding-top: 12px;
    padding-bottom: 12px;
    outline: none;
    cursor: pointer;
`
