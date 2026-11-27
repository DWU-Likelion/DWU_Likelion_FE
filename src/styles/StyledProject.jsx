import { styled } from "styled-components";

export const Container = styled.div`
  position: relative;
  margin: 0 auto;
  margin-top: 0px;
  min-height: 100dvh;
  padding: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: #fff;
  width: 100%;
  flex-shrink: 0;
`;

export const Body = styled.div`
  width: 100%;
  height: 100%;
  padding: 100px 0 200px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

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
  color: #151515;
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

export const Title = styled.div`
  margin-top: 80px;
  color: #151515;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 65px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const Category = styled.div`
  margin-top: 36px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;

export const CItem = styled.div`
  display: flex;
  padding: 10px 25px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  border: 1px solid rgba(205, 62, 92, 0.6);
  background: #fff;
  color: #cd3e5c;
  text-align: center;
  font-family: Pretendard;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;

export const Grid = styled.div`
  margin-top: 82px;
  display: grid;
  grid-template-columns: repeat(3, 452px);
  gap: 80px 30px;
  align-items: center;
  align-self: center;
  width: fit-content;
`;

export const Card = styled.div`
  width: 452px;
  height: 385px;
  border-radius: 100px;
  background: rgba(249, 204, 216, 0.3);
  padding: 55px 0 0 55px;
  display: flex;
  flex-direction: column;
`;

export const Page = styled.div`
  margin-top: 130px;
  display: flex;
  flex-direction: row;
  gap: 70px;
  align-items: center;
  justify-content: center;
`;

export const Num = styled.div`
  color: #151515;
  text-align: center;
  font-family: Pretendard;
  font-size: 25px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;

export const Footer = styled.div`
  width: 100%;
  background: #f5f5f5;
  height: 280px;
  margin-top: auto;
  flex-shrink: 0;
`;
