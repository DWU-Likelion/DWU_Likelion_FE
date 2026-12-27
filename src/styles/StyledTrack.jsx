import { styled } from "styled-components";

const MOBILE = "768px";

/* ========================================
   TRACKS 전체 영역
======================================== */

export const Tracks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 30px;
  height: 982px;
  width: 100%;
  box-sizing: border-box;

  background: rgba(252, 208, 220, 0.3);
  margin-bottom: 160px;

  @media (max-width: ${MOBILE}) {
    height: auto;

    padding: 60px 23px;
    margin-bottom: 0;
  }
`;

/* TRACKS 타이틀 */

export const Title = styled.div`
  color: #cd3e5c;
  text-align: center;

  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  @media (max-width: ${MOBILE}) {
    font-size: 20px;
    letter-spacing: -0.5px;
  }
`;

/* ========================================
   카드 정렬 영역
======================================== */

export const Comp = styled.div`
  margin-top: 80px;

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  gap: 50px;

  width: 1160px;
  max-width: 100%;

  @media (max-width: ${MOBILE}) {
    margin-top: 40px;

    flex-direction: column;
    align-items: stretch;

    width: 100%;
    max-width: 500px;

    gap: 20px;
  }
`;

/* ========================================
   트랙 카드
======================================== */

export const TCard = styled.div`
  flex: ${({ $active }) => ($active ? 2.4 : 1)};
  min-width: 0;

  height: 420px;
  box-sizing: border-box;

  border-radius: 100px;
  background: rgba(235, 166, 185, 0.5);

  padding: 50px 40px;

  position: relative;
  overflow: hidden;
  cursor: pointer;

  transition: flex 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);

  @media (max-width: ${MOBILE}) {
    flex: none;

    width: 100%;
    height: auto;
    min-height: 180px;

    border-radius: 20px;
    padding: 22px 20px;

    display: flex;
    flex-direction: column;
    align-items: flex-start;

    gap: 12px;

    cursor: default;
    transition: none;
  }
`;

/* ========================================
   트랙 제목 및 파트명
======================================== */

export const TText = styled.div`
  width: 200px;

  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;

  position: relative;
  z-index: 1;

  #title {
    color: ${({ $active }) => ($active ? "#cd3e5c" : "#fff")};

    font-family: "neurimbo Gothic";
    font-size: 30px;
    font-weight: 400;
    line-height: 30px;
    letter-spacing: -1.5px;

    transition: color 0.3s ease;
  }

  #detail {
    align-self: stretch;

    color: #cd3e5c;
    font-family: "SUITE Variable";
    font-size: 18px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: -0.54px;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    gap: 4px;

    #title {
      color: #cd3e5c;

      font-size: 16px;
      line-height: 1.3;
      letter-spacing: -0.5px;

      transition: none;
    }

    #detail {
      font-size: 12px;
      line-height: 1.5;
      letter-spacing: -0.3px;
    }
  }
`;

/* ========================================
   트랙 설명
======================================== */

export const Description = styled.div`
  position: absolute;

  left: 40px;
  bottom: 65px;
  width: 52%;

  z-index: 1;

  color: #fff;
  font-family: "SUITE Variable";
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.4px;

  opacity: ${({ $active }) => ($active ? 1 : 0)};

  transform: ${({ $active }) =>
    $active ? "translateY(0)" : "translateY(10px)"};

  transition:
    opacity 0.2s ease,
    transform 0.3s ease;

  transition-delay: ${({ $active }) => ($active ? "0.25s" : "0s")};

  pointer-events: none;

  @media (max-width: ${MOBILE}) {
    position: relative;

    left: auto;
    bottom: auto;

    width: 100%;
    box-sizing: border-box;
    padding-right: 65px;

    font-size: 12px;
    font-weight: 400;
    line-height: 1.6;
    letter-spacing: -0.3px;

    word-break: keep-all;
    overflow-wrap: anywhere;

    opacity: 1;
    transform: none;

    transition: none;
    transition-delay: 0s;

    pointer-events: auto;
  }
`;

/* ========================================
   트랙 캐릭터 이미지
======================================== */

export const TImg = styled.div`
  position: absolute;

  margin-top: 54px;
  right: 0;
  bottom: 0;

  display: flex;
  justify-content: flex-end;

  pointer-events: none;

  img {
    position: absolute;
  }

  #pm {
    right: -10px;
    bottom: -7px;

    width: 199.65px;
    height: 220px;

    aspect-ratio: 49 / 54;
  }

  #fe {
    right: -12px;
    bottom: -1px;

    width: 229px;
    height: 220px;

    aspect-ratio: 51 / 49;
  }

  #be {
    right: 0px;
    bottom: -6px;

    width: 206.18px;
    height: 215.949px;

    aspect-ratio: 190 / 199;
  }

  @media (max-width: ${MOBILE}) {
    margin-top: 0;

    #pm {
      right: -5px;
      bottom: -4px;

      width: 70px;
      height: auto;
    }

    #fe {
      right: -5px;
      bottom: -2px;

      width: 80px;
      height: auto;
    }

    #be {
      right: -2px;
      bottom: -4px;

      width: 75px;
      height: auto;
    }
  }
`;
