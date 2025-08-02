import styled from 'styled-components';

export const Button = styled.button`
    background-color: ${(props) => (props.$red ? "rgb(126, 24, 24)" : "rgb(148, 148, 42)")};
    color: white;
    border: none;
    padding: 20px 24px;
    border-radius: 100px;



    &:hover {
    background-color: ${(props) => (props.$red ? "rgb(126, 24, 24)" : "rgb(148, 148, 42)")};
    box-shadow: 10px 10px 10px 0 black;
    }
`

export const ButtonLotery = styled(Button)`
    position: retative;
    &::after{
    content: ""
    display: block;
    width: 50px;
    heigth: 50px;
    bacground-color: yellow;
    positions: absotule;
    bottom: -5px;
    rigth: -5px
    border-radius: 100px;

    &::before{
    content: ""
    display: block;
    width: 50px;
    heigth: 50px;
    bacground-color: yellow;
    positions: absotule;
    bottom: 0px;
    rigth: 0px
    border-radius: 100px;
    }
`