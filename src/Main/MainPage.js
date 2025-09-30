
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Main from "../Img/Main.png";


const MainImage = styled.img`
  width: 100%;
  height: 100%;
`;
const MainTitle = styled.p`
  display: flex;
  font-size: 32px;
  font-weight: bolder;
  margin: 10px 0 0 10px;
  padding: 0;
`;

const HomePage = styled.p`
color:white;
margin: 20px 10px;
padding: 10px;
background : none;
`;
const AboutPage = styled.p`
color:white;
margin: 20px 10px;
padding: 10px;
background : none;
`;

const MenuButton = styled.div`
  color:white;
  margin: 20px 10px;
  padding: 10px;
  background : none;
  cursor: pointer;  // 클릭 가능하도록 추가
`;


const LoginButton = styled.div`
  margin: 20px 10px;
  padding: 10px;
  background : none;
  cursor: pointer;
  width: fit-content;
  color:white;
`;


const Box = styled.div`
width: 100;
height: 62px;
background-color:black;
display:flex;
justify-content:flex-end;
padding-right: 10px;
align-items:center;
`;

const MainPage = () => {
    const navigate = useNavigate();


  return (
    <div>
          <MainTitle>OVEN by <br /> DAY</MainTitle>
          <Box>
            <HomePage>HOME</HomePage>
            <MenuButton onClick={() => navigate("/menu")}>MENU</MenuButton>
            <AboutPage>ORDER</AboutPage>
            <LoginButton onClick={() => navigate("/login")}>Login</LoginButton>
          </Box>
         <MainImage src={Main} alt='bread'/>

    </div>
  );
};

export default MainPage;
