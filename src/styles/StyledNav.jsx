import { styled } from "styled-components";

export const Nav = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;

  width: 100%;
  height: 100px;
  box-sizing: border-box;
  background: rgba(255, 255, 255, 0.7);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding: 20px 50px;
`;

export const Home = styled.div`
  height: 318px;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Logo = styled.div`
  width: 50px;
  height: 49.833px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;

  img {
    width: 50px;
    height: 49.833px;
  }
`;

export const Name = styled.div`
  color: #151515;
  font-family: Pretendard;
  font-size: 30px;
  font-style: normal;
  font-weight: 800;
  line-height: normal;
  letter-spacing: -0.6px;
`;

export const ON = styled.div`
  color: #cd3e5c;
  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -1.25px;
  margin-left: 5px;

  transform: translateY(-8px);
`;

export const IGroup = styled.div`
  display: flex;
  flex-direction: row;
  margin-left: 45px;
  align-items: center;
  justify-content: center;
`;

export const Index = styled.div`
  color: ${({ $isActive }) => ($isActive ? "#CD3E5C" : "#151515")};

  cursor: pointer;
  transition: color 0.2s ease;
  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.75px;
`;

export const Sep = styled.div`
  width: 0.5px;
  height: 15px;
  background: rgba(21, 21, 21, 0.8);
  margin-left: 20px;
  margin-right: 20px;
`;
