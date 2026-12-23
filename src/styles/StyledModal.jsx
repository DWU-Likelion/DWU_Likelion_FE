import { styled } from "styled-components";

export const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;

  display: flex;
  flex-direction: row;
  gap: 105px;
  justify-content: center;
  align-items: center;

  background: rgba(21, 21, 21, 0.7);
  padding: 20px;
  box-sizing: border-box;
`;

export const Body = styled.div`
  display: flex;
  width: 879px;
  max-width: 100%;
  max-height: 90dvh;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 30px;
  flex-direction: column;
  align-items: center;
  gap: 23px;
  border-radius: 20px;
  background: #fff;
`;

export const Photo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  align-self: stretch;
  width: 819px;

  & > img {
    display: block;
    width: 100%;
    object-fit: contain;
  }

  img {
    height: 460.688px;
    align-self: stretch;
    aspect-ratio: 16/9;
    border-radius: 15px;
    background:
      url(<path-to-image>) lightgray 50% / cover no-repeat,
      rgba(235, 166, 185, 0.8);
  }
`;

export const Pagenation = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;

  #prev {
    color: #5b5b5b;
    text-align: center;
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 4px;
  }

  #current {
    color: #cd3e5c;
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 4px;
  }

  #next {
    color: #5b5b5b;
    text-align: center;
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 4px;
  }

  #total {
    color: #5b5b5b;
    text-align: center;
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 4px;
  }
`;

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 25px;
  align-self: stretch;
  width: 819px;
`;

export const Team = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: flex-start;
`;

export const Up = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
`;

export const Title = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 45px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -2.25px;
`;

export const Tag = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;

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
    white-space: nowrap;
    flex-shrink: 0;

    &.award {
      background: #cd3e5c;
      color: #ffffff;
    }
  }
`;

export const Down = styled.div`
  color: rgba(21, 21, 21, 0.5);
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.4px;
`;

export const Service = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  align-self: stretch;

  #title {
    color: #151515;
    font-family: "SUITE Variable";
    font-size: 25px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -1.25px;
    align-self: stretch;
  }

  #detail {
    color: #151515;
    font-family: "SUITE Variable";
    font-size: 22px;
    font-style: normal;
    font-weight: 300;
    line-height: normal;
    letter-spacing: -1.1px;
    align-self: stretch;
    white-space: pre-wrap;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
`;
