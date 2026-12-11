import { styled } from "styled-components";

export const Tracks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  justify-content: center;
  height: 982px;
  width: 100%;
  background: rgba(252, 208, 220, 0.3);
  margin-bottom: 160px;
`;

export const Title = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const Comp = styled.div`
  margin-top: 80px;
  align-items: center;
  justify-content: center;
  display: flex;
  gap: 30px;
  flex-direction: row;
`;

export const TCard = styled.div`
  width: 300px;
  height: 420px;
  border-radius: 100px;
  background: rgba(235, 166, 185, 0.5);
  padding: 50px;

  position: relative;
  overflow: hidden;
`;

export const TText = styled.div`
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: start;

  #title {
    color: #fff;
    font-family: "neurimbo Gothic";
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 30px; /* 100% */
    letter-spacing: -1.5px;
  }

  #detail {
    color: #777;
    font-family: "SUITE Variable";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 40px; /* 222.222% */
    letter-spacing: -0.54px;
  }
`;

export const TImg = styled.div`
  position: absolute;
  margin-top: 54px;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: flex-end;

  img {
    position: absolute;
  }

  #pm {
    right: -10px;
    bottom: -7px;
    width: 199.65px;
    height: 220px;
    aspect-ratio: 49/54;
  }

  #fe {
    right: -12px;
    bottom: -1px;
    width: 229px;
    height: 220px;
    aspect-ratio: 51/49;
  }

  #be {
    right: -0px;
    bottom: -6px;
    width: 206.18px;
    height: 215.949px;
    aspect-ratio: 190/199;
  }
`;
