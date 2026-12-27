import { styled } from "styled-components";

const MOBILE = "768px";

/* ========================================
   FOOTER 전체 영역
======================================== */

export const Footer = styled.footer`
  width: 100%;
  background: #f5f5f5;

  height: 280px;
  margin-top: auto;
  flex-shrink: 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: row;

  padding: 48px 90px 40px 50px;

  @media (max-width: ${MOBILE}) {
    height: auto;
    min-height: 140px;

    padding: 25px 23px;
    padding-bottom: calc(25px + env(safe-area-inset-bottom, 0px));

    align-items: center;
    justify-content: space-between;

    gap: 12px;
  }
`;

/* ========================================
   FOOTER 왼쪽 텍스트 영역
======================================== */

export const FText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;

  @media (max-width: ${MOBILE}) {
    flex: 1;
    min-width: 0;
  }
`;

/* 로고 및 동아리 이름 */

export const Symbol = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    max-width: 100%;
  }
`;

export const Logo = styled.div`
  width: 50px;
  height: 49.833px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-right: 15px;
  flex-shrink: 0;

  img {
    width: 50px;
    height: 49.833px;
  }

  @media (max-width: ${MOBILE}) {
    width: 22px;
    height: 22px;

    margin-right: 5px;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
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

  @media (max-width: ${MOBILE}) {
    font-size: clamp(10px, 3.2vw, 14px);
    letter-spacing: -0.3px;

    white-space: nowrap;
  }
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

  @media (max-width: ${MOBILE}) {
    font-size: 9px;
    letter-spacing: -0.4px;

    margin-left: 3px;

    transform: translateY(-4px);
  }
`;

/* ========================================
   학교 및 동아리 정보
======================================== */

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
    line-height: 40px;
    letter-spacing: -0.6px;
  }

  @media (max-width: ${MOBILE}) {
    gap: 6px;
    margin-top: 10px;

    #school {
      font-size: 10px;
      line-height: 1.5;
      letter-spacing: -0.3px;

      word-break: keep-all;
      overflow-wrap: anywhere;
    }
  }
`;

export const Hr = styled.div`
  width: 2px;
  height: 25px;

  background: rgba(21, 21, 21, 0.9);
  flex-shrink: 0;

  @media (max-width: ${MOBILE}) {
    width: 1px;
    height: 12px;
  }
`;

/* ========================================
   저작권 문구
======================================== */

export const C = styled.div`
  margin-top: 45px;

  color: rgba(21, 21, 21, 0.6);

  font-family: "SUITE Variable";
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 40px;
  letter-spacing: -0.54px;

  @media (max-width: ${MOBILE}) {
    margin-top: 12px;

    font-size: 10px;
    line-height: 1.5;
    letter-spacing: -0.2px;

    word-break: normal;
    overflow-wrap: anywhere;
  }
`;

/* ========================================
   FOOTER 오른쪽 SNS 아이콘 영역
======================================== */

export const FIcon = styled.div`
  display: flex;
  flex-direction: row;

  gap: 36px;

  align-items: center;
  justify-content: end;

  margin-left: auto;
  flex-shrink: 0;

  @media (max-width: ${MOBILE}) {
    gap: 8px;

    margin-left: 0;
    justify-content: flex-end;
  }
`;

/* SNS 아이콘 원형 배경 */

export const FCircle = styled.div`
  display: flex;

  width: 85px;
  height: 85px;

  padding: 13px 12px 12px 13px;

  justify-content: center;
  align-items: center;

  aspect-ratio: 1 / 1;
  border-radius: 500px;

  background: rgba(255, 255, 255, 0.7);

  cursor: pointer;
  text-decoration: none;
  flex-shrink: 0;

  @media (max-width: ${MOBILE}) {
    width: 44px;
    height: 44px;

    padding: 0;
    box-sizing: border-box;

    border-radius: 50%;

    -webkit-tap-highlight-color: transparent;
  }
`;

/* 카카오톡 아이콘 */

export const Kakao = styled.div`
  display: flex;

  width: 60px;
  height: 60px;

  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${MOBILE}) {
    width: 23px;
    height: 23px;
  }
`;

/* 인스타그램 아이콘 */

export const Insta = styled.div`
  display: flex;

  width: 50px;
  height: 50px;

  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${MOBILE}) {
    width: 19px;
    height: 19px;
  }
`;
