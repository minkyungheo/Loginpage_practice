import styled from "styled-components";
import Menu1 from "../Img/Menu1.png";
import Menu2 from "../Img/Menu2.png";
import Menu3 from "../Img/Menu3.png";
import Menu4 from "../Img/Menu4.png";
import Menu5 from "../Img/Menu5.png";
import Menu6 from "../Img/Menu6.png";
import Menu7 from "../Img/Menu7.png";
import Menu8 from "../Img/Menu8.png";
import Menu9 from "../Img/Menu9.png";
import Menu10 from "../Img/Menu10.png";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* 화면 전체 높이 */
  text-align: center;
  padding: 20px;
`;


const Row = styled.div`
  margin-top: 100px;
  display: flex;
  justify-content: center; /* 행 내 아이템 가운데 정렬 */
  gap: 80px; /* 아이템 간격 */
  margin-bottom: 40px;
`;

const MenuItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MenuImage = styled.img`
  width: 100px;
  height: 100px; /* 정사각형 */
  border-radius: 10px;
  margin-bottom: 10px;
  object-fit: contain; /* 이미지 비율 유지, 잘리지 않음 */
  background-color: none; 
`;


const MenuName = styled.span`
  font-size: 16px;
  color: #333;
`;

const Foot = styled.div`
  background-color: black;
  color: white;
  text-align: center;
  padding: 20px 0;
`;



const MenuPage = () => {
  return (
    <Wrapper>
      <h1>Our Menu</h1>
      <h2>건강한 재료로, 더 맛있게 구워냅니다.</h2>

      {/* 1행: 3개 */}
      <Row>
        <MenuItem>
          <MenuImage src={Menu1} alt="menu1"/>
          <MenuName>견과류 베이글</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu2} alt="menu2"/>
          <MenuName>플레인 베이글</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu3} alt="menu3"/>
          <MenuName>초코 베이글</MenuName>
        </MenuItem>
      </Row>

      {/* 2행: 2개 */}
      <Row>
        <MenuItem>
          <MenuImage src={Menu4} alt="menu4"/>
          <MenuName>블루베리 베이글</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu5} alt="menu5"/>
          <MenuName>통밀 베이글</MenuName>
        </MenuItem>
      </Row>

      {/* 3행: 3개 */}
      <Row>
        <MenuItem>
          <MenuImage src={Menu6} alt="menu6"/>
          <MenuName>호두 호밀빵</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu7} alt="menu7"/>
          <MenuName>통밀 식빵</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu8} alt="menu8"/>
          <MenuName>퀴니아망</MenuName>
        </MenuItem>
      </Row>

      {/* 4행: 2개 */}
      <Row>
        <MenuItem>
          <MenuImage src={Menu9} alt="menu9"/>
          <MenuName>소금빵</MenuName>
        </MenuItem>
        <MenuItem>
          <MenuImage src={Menu10} alt="menu10"/>
          <MenuName>바게트</MenuName>
        </MenuItem>
      </Row>


      <Foot>
        <h3>© 2035 by Bread. Powered and secured by OVEN BY DAY</h3>
      </Foot>  
    </Wrapper>
  );
};


export default MenuPage;