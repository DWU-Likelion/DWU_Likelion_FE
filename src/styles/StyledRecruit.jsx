import styled, { keyframes } from "styled-components";

const MOBILE = "768px";

/* ========================================
   솜 캐릭터 회전 애니메이션
======================================== */

const rotateRight = keyframes`
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }

  50% {
    transform: translate(-50%, -50%) rotate(90deg);
  }

  100% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
`;

const rotateLeft = keyframes`
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }

  50% {
    transform: translate(-50%, -50%) rotate(-90deg);
  }

  100% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
`;

/* ========================================
   전체 페이지 레이아웃
======================================== */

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

  @media (max-width: ${MOBILE}) {
    overflow-x: clip;
  }
`;

export const Body = styled.div`
  width: 100%;
  height: 100%;
  padding: 100px 0 200px 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    padding: calc(64px + env(safe-area-inset-top, 0px)) 0 60px 0;
  }
`;

/* ========================================
   INTRO
======================================== */

export const Intro = styled.div`
  width: 100%;
  height: 792px;

  display: flex;
  flex-direction: column;
  align-items: center;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;

    background-image: url("${process.env.PUBLIC_URL}/images/photo1.jpg");
    background-size: cover;
    background-position: 0% 70%;
    background-repeat: no-repeat;

    opacity: 0.2;
    z-index: -1;
  }

  @media (max-width: ${MOBILE}) {
    height: auto;
    min-height: 420px;

    padding: 65px 23px 35px;
    box-sizing: border-box;

    justify-content: center;

    &::before {
      background-position: center;
      background-size: cover;
      opacity: 0.25;
    }
  }
`;

/* 배경 솜 캐릭터 */

export const CottonList = styled.div`
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
  z-index: 0;
`;

export const WCotton = styled.img`
  position: absolute;

  width: 40px;
  height: auto;
  aspect-ratio: 13 / 12;

  transform-origin: center;

  ${({ $num }) => {
    switch ($num) {
      case 1:
        return `
          top: 29.5%;
          left: 35.5%;
        `;

      case 2:
        return `
          top: 10.8%;
          left: 45.4%;
        `;

      case 3:
        return `
          top: 16.5%;
          left: 60%;
        `;

      case 4:
        return `
          top: 35.5%;
          left: 66%;
        `;

      default:
        return "";
    }
  }}

  animation: ${({ $num }) => ($num % 2 === 1 ? rotateRight : rotateLeft)}
    3s ease-in-out infinite;

  @media (max-width: ${MOBILE}) {
    width: 17px;
    height: auto;

    ${({ $num }) => {
      switch ($num) {
        case 1:
          return `
            top: 29%;
            left: 25%;
          `;

        case 2:
          return `
            top: 13%;
            left: 39%;
          `;

        case 3:
          return `
            top: 20%;
            left: 69%;
          `;

        case 4:
          return `
            top: 37%;
            left: 77%;
          `;

        default:
          return "";
      }
    }}
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: translate(-50%, -50%);
  }
`;

/* 사자 캐릭터 */

export const Lion = styled.div`
  margin-top: 143px;

  width: 330px;
  height: 220px;
  aspect-ratio: 3 / 2;

  position: relative;
  z-index: 1;

  img {
    width: 330px;
    height: 220px;
    aspect-ratio: 3 / 2;
  }

  @media (max-width: ${MOBILE}) {
    margin-top: 0;

    width: 150px;
    height: auto;

    img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: contain;
    }
  }
`;

/* 메인 슬로건 */

export const Slogan = styled.div`
  margin-top: -50px;

  position: relative;
  z-index: 1;

  text-align: center;
  font-family: Pretendard;
  font-size: 70px;
  font-style: normal;
  font-weight: 800;
  line-height: 80px;
  letter-spacing: -1.4px;

  background: linear-gradient(99deg, #cd3e5c 0%, #912642 100%);

  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: ${MOBILE}) {
    margin-top: -15px;

    font-size: clamp(30px, 9vw, 42px);
    line-height: 1.1;
    letter-spacing: -1px;
  }
`;

/* 모집 안내 문구 */

export const Detail = styled.div`
  margin-top: 30px;

  position: relative;
  z-index: 1;

  color: rgba(21, 21, 21, 0.8);
  text-align: center;

  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  @media (max-width: ${MOBILE}) {
    margin-top: 22px;

    font-size: 12px;
    line-height: 1.6;
    letter-spacing: -0.3px;

    word-break: keep-all;
  }
`;

/* 지원하기 버튼 */

export const IButton = styled.button`
  margin-top: 70px;

  display: inline-flex;
  padding: 20px 25px;

  justify-content: center;
  align-items: center;
  gap: 10px;

  border: none;
  border-radius: 15px;

  background: #cd3e5c;
  color: #fff;

  text-align: center;
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;

  position: relative;
  z-index: 1;

  cursor: pointer;

  @media (max-width: ${MOBILE}) {
    margin-top: 30px;

    min-height: 44px;
    padding: 10px 18px;

    border-radius: 8px;

    font-size: 13px;
    letter-spacing: -0.3px;

    -webkit-tap-highlight-color: transparent;
  }
`;

/* ========================================
   공통 섹션 타이틀
======================================== */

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
   모집 대상
======================================== */

export const Target = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 84px;
  padding: 212px 0;

  width: 100%;
  box-sizing: border-box;

  @media (max-width: ${MOBILE}) {
    gap: 40px;
    padding: 100px 23px 70px;
  }
`;

export const TList = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;

  gap: 30px;

  max-width: 100%;

  @media (max-width: ${MOBILE}) {
    display: flex;

    width: 100%;
    max-width: 500px;

    align-items: stretch;
    gap: 12px;
  }
`;

export const TItem = styled.div`
  display: flex;

  width: 825px;
  padding: 25px 50px;

  justify-content: center;
  align-items: center;

  gap: 30px;
  border-radius: 20px;

  background: rgba(252, 208, 220, 0.3);

  @media (max-width: ${MOBILE}) {
    width: 100%;
    min-height: 52px;
    box-sizing: border-box;

    padding: 16px 18px;
    gap: 10px;

    border-radius: 10px;
  }
`;

export const TCotton = styled.div`
  width: 27.09px;
  height: 25px;

  flex-shrink: 0;
  aspect-ratio: 27.09 / 25;

  img {
    width: 27.09px;
    height: 25px;

    flex-shrink: 0;
    aspect-ratio: 27.09 / 25;
  }

  @media (max-width: ${MOBILE}) {
    width: 14px;
    height: auto;

    img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: contain;
    }
  }
`;

export const TText = styled.div`
  color: #202020;

  font-family: "SUITE Variable";
  font-size: 22px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;

  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: 10px;
  flex: 1 0 0;

  #info {
    color: #cd3e5c;

    font-family: Pretendard;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    align-self: stretch;
  }

  @media (max-width: ${MOBILE}) {
    min-width: 0;

    font-size: 13px;
    line-height: 1.6;
    letter-spacing: -0.3px;

    gap: 4px;

    word-break: keep-all;
    overflow-wrap: anywhere;

    #info {
      font-size: 11px;
      line-height: 1.5;
      letter-spacing: -0.3px;
    }
  }
`;

/* ========================================
   핵심 가치
   내부 컴포넌트는 추후 수정
======================================== */

export const Value = styled.div`
  padding: 270px 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    box-sizing: border-box;

    padding: 50px 0 90px;
  }
`;

/* ========================================
   트랙별 커리큘럼
======================================== */

export const Curriculum = styled.div`
  padding: 206px 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    box-sizing: border-box;

    padding: 100px 23px 70px;
  }
`;

/* 커리큘럼 탭 정렬 */

export const CTabList = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px;
  margin-top: 50px;

  @media (max-width: ${MOBILE}) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));

    width: 100%;
    max-width: 500px;

    gap: 8px;
    margin-top: 35px;
  }
`;

/* 커리큘럼 선택 버튼 */

export const CTab = styled.button`
  width: 180px;
  height: 76px;

  display: flex;
  justify-content: center;
  align-items: center;

  color: ${({ $isActive }) => ($isActive ? "#FFFFFF" : "#999999")};

  font-family: "SUITE Variable";
  font-size: 25px;
  font-weight: 600;
  letter-spacing: -0.75px;

  background: transparent;
  border: none;
  cursor: pointer;

  position: relative;
  isolation: isolate;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;

    background: ${({ $isActive }) =>
      $isActive
        ? `radial-gradient(circle at 21% 50%, #C43B5C 37px, transparent 38px),
           radial-gradient(circle at 50% 50%, #C43B5C 37px, transparent 38px),
           radial-gradient(circle at 79% 50%, #C43B5C 37px, transparent 38px)`
        : "none"};
  }

  transition: color 0.2s ease;

  /* 모바일 */
  @media (max-width: ${MOBILE}) {
    width: 100%;
    min-width: 0;
    height: 44px;
    padding: 0;

    font-size: clamp(11px, 3.4vw, 14px);
    letter-spacing: -0.5px;
    white-space: nowrap;

    &::before {
      inset: auto;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);

      width: min(100%, 116px);
      height: 48px;
      z-index: -1;

      background: none;

      background-image: ${({ $isActive }) =>
        $isActive
          ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 116 48'%3E%3Cg fill='%23C43B5C'%3E%3Ccircle cx='24' cy='24' r='22'/%3E%3Ccircle cx='58' cy='24' r='22'/%3E%3Ccircle cx='92' cy='24' r='22'/%3E%3C/g%3E%3C/svg%3E")`
          : "none"};

      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;

      pointer-events: none;
    }

    -webkit-tap-highlight-color: transparent;
  }
`;

/* 커리큘럼 전체 리스트 */

export const CList = styled.div`
  width: 850px;
  max-width: 100%;

  display: flex;
  flex-direction: column;

  gap: 40px;
  margin-top: 50px;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    max-width: 500px;

    gap: 18px;
    margin-top: 25px;
  }
`;

/* 주차별 커리큘럼 */

export const CItem = styled.div`
  display: flex;
  align-items: flex-start;

  gap: 40px;
  width: 100%;

  @media (max-width: ${MOBILE}) {
    gap: 12px;
  }
`;

export const CWeek = styled.div`
  width: 80px;
  flex-shrink: 0;

  color: #c43b5c;

  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-style: normal;
  font-weight: 400;
  line-height: 30px;

  @media (max-width: ${MOBILE}) {
    width: 48px;

    font-size: 13px;
    line-height: 21px;
    letter-spacing: -0.4px;
  }
`;

export const CContent = styled.div`
  flex: 1;
  min-width: 0;

  color: #151515;

  font-family: "SUITE Variable";
  font-size: 22px;
  font-style: normal;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: -1.1px;

  white-space: pre-line;

  @media (max-width: ${MOBILE}) {
    font-size: 13px;
    line-height: 21px;
    letter-spacing: -0.3px;

    word-break: keep-all;
    overflow-wrap: anywhere;
  }
`;

/* ========================================
   모집 일정
======================================== */

export const Calendar = styled.div`
  padding: 180px 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 100px;

  width: 100%;
  box-sizing: border-box;

  img {
    width: 1037px;
    height: 720px;
    max-width: 100%;
    object-fit: contain;
  }

  @media (max-width: ${MOBILE}) {
    padding: 60px 23px 80px;
    gap: 40px;

    img {
      display: block;

      width: 100%;
      max-width: 500px;
      height: auto;

      object-fit: contain;
    }
  }
`;

/* ========================================
   FAQ
======================================== */

export const Faq = styled.div`
  padding: 120px 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 74px;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    box-sizing: border-box;

    padding: 70px 23px 30px;
    gap: 40px;
  }
`;

export const FList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;

  gap: 20px;
  width: 1120px;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    max-width: 500px;

    gap: 0;
  }
`;

export const FItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  box-sizing: border-box;
  gap: 0;

  position: relative;
  isolation: isolate;

  &::before {
    content: "";
    position: absolute;
    inset: -20px 0 0 0;
    z-index: -1;

    pointer-events: none;

    background: linear-gradient(
      180deg,
      rgba(252, 208, 220, 0.5) 0%,
      rgba(252, 208, 220, 0) 100%
    );

    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
    transition: opacity 0.3s ease;
  }

  &:first-child::before {
    top: 0;
  }

  @media (max-width: ${MOBILE}) {
    &::before {
      inset: 0;
      border-radius: 6px;
    }
  }
`;

/* FAQ 질문 영역 */

export const Q = styled.button`
  display: flex;

  padding: 0 20px;

  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  width: 100%;
  height: 72px;

  flex-shrink: 0;
  box-sizing: border-box;

  background: transparent;
  border: none;

  cursor: pointer;
  text-align: left;

  #question {
    color: #151515;

    font-family: "SUITE Variable";
    font-size: 25px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.75px;
  }

  @media (max-width: ${MOBILE}) {
    height: auto;
    min-height: 44px;

    padding: 12px 10px;
    gap: 10px;

    #question {
      flex: 1;
      min-width: 0;

      font-size: 12px;
      line-height: 1.5;
      letter-spacing: -0.3px;

      word-break: keep-all;
      overflow-wrap: anywhere;
    }

    -webkit-tap-highlight-color: transparent;
  }
`;

/* FAQ 화살표 */

export const Arrow = styled.div`
  color: #151515;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 25px;
  height: 25px;

  flex-shrink: 0;

  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};

  transition: transform 0.3s ease;

  @media (max-width: ${MOBILE}) {
    width: 16px;
    height: 16px;

    svg {
      width: 14px;
      height: 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* FAQ 답변 영역 */

export const Answer = styled.div`
  color: #151515;

  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-align: start;
  letter-spacing: -0.6px;

  display: flex;
  padding: 20px;

  align-items: start;
  gap: 10px;
  align-self: stretch;

  width: 100%;
  box-sizing: border-box;

  white-space: pre-line;

  &[hidden] {
    display: none;
  }

  @media (max-width: ${MOBILE}) {
    padding: 12px 10px 18px;

    font-size: 12px;
    line-height: 1.7;
    letter-spacing: -0.3px;

    word-break: keep-all;
    overflow-wrap: anywhere;
  }
`;

/* FAQ 구분선 */

export const Hr = styled.div`
  width: 100%;
  height: 1px;

  background: rgba(21, 21, 21, 0.3);

  @media (max-width: ${MOBILE}) {
    background: rgba(21, 21, 21, 0.15);
  }
`;
