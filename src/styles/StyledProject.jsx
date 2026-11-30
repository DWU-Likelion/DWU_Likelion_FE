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
  background: transparent;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const Thumb = styled.div`
  width: 452px;
  height: 254px;
  aspect-ratio: 226/127;
  border-radius: 15px;
  background: #eba6b9cc;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const Name = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 30px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -1.5px;
`;

export const Tag = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: center;

  #tag {
    display: flex;
    padding: 5px 10px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 30px;
    border: 1px solid rgba(205, 62, 92, 0.6);
    background: #fff;
    color: #cd3e5c;
    text-align: center;
    font-family: Pretendard;
    font-size: 15px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }
`;

export const Detail = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -1px;
  align-self: stretch;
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
