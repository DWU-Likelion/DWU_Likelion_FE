import { styled } from "styled-components";

export const Footer = styled.div`
  width: 100%;
  background: #f5f5f5;
  height: 280px;
  margin-top: auto;
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  padding: 48px 90px 40px 50px;
`;

export const FText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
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

export const Symbol = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const School = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
  margin-top: 12px;

  #school {
    color: rgba(21, 21, 21, 0.9);
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 40px; /* 200% */
    letter-spacing: -0.6px;
  }
`;

export const Hr = styled.div`
  width: 2px;
  height: 25px;
  background: rgba(21, 21, 21, 0.9);
`;

export const C = styled.div`
  margin-top: 45px;
  color: rgba(21, 21, 21, 0.6);
  font-family: "SUITE Variable";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 40px; /* 222.222% */
  letter-spacing: -0.54px;
`;

export const FIcon = styled.div`
  display: flex;
  flex-direction: row;
  gap: 36px;
  align-items: center;
  justify-content: end;
  margin-left: auto;
`;

export const FCircle = styled.div`
  display: flex;
  width: 85px;
  height: 85px;
  padding: 13px 12px 12px 13px;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1/1;
  border-radius: 500px;
  background: rgba(255, 255, 255, 0.7);
`;

export const Kakao = styled.div`
  display: flex;
  width: 60px;
  height: 60px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;

export const Insta = styled.div`
  display: flex;
  width: 50px;
  height: 50px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;
