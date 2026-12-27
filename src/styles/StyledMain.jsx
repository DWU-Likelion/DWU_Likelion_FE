import { styled, keyframes } from "styled-components";

const BASE_WIDTH = 1440;
const MOBILE = "768px";

const vw = (px) => `${(px / BASE_WIDTH) * 100}vw`;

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
    padding: calc(64px + env(safe-area-inset-top, 0px)) 0 100px 0;
  }
`;

/* ========================================
   INTRO
======================================== */

export const Intro = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;

  width: 100%;
  flex-shrink: 0;
  overflow: hidden;
  isolation: isolate;

  @media (max-width: ${MOBILE}) {
    align-items: center;
    padding-top: 60px;
    box-sizing: border-box;
  }
`;

/* 분홍색 그라데이션 배경 */

export const C1 = styled.div`
  position: absolute;
  top: ${vw(140)};
  right: 0;

  width: ${vw(634.837)};
  height: ${vw(634.837)};
  border-radius: 50%;

  background: radial-gradient(50% 50% at 50% 50%, #eba6b9 0%, #fff 100%);

  filter: blur(${vw(48.83363723754883)});
  z-index: 1;
  pointer-events: none;

  @media (max-width: ${MOBILE}) {
    top: 15px;
    right: -45px;

    width: 200px;
    height: 200px;

    filter: blur(20px);
  }
`;

export const C2 = styled.div`
  position: absolute;
  top: ${vw(724)};

  width: ${vw(1045.777)};
  height: ${vw(1045.777)};
  border-radius: 50%;

  background: radial-gradient(50% 50% at 50% 50%, #eba6b9 0%, #fff 100%);

  filter: blur(${vw(48.83363723754883)});
  z-index: 1;
  pointer-events: none;

  @media (max-width: ${MOBILE}) {
    top: 230px;
    left: -60px;

    width: 300px;
    height: 300px;

    filter: blur(25px);
  }
`;

/* 메인 문구 */

export const Ment1 = styled.div`
  position: absolute;
  top: ${vw(186)};
  left: ${vw(-20)};

  color: #3a3a3a;
  font-family: "neurimbo Gothic";
  font-size: ${vw(150)};
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  z-index: 2;

  @media (max-width: ${MOBILE}) {
    position: relative;
    top: auto;
    left: auto;

    order: 2;

    font-size: clamp(28px, 8.5vw, 48px);
    line-height: 1.3;
    text-align: center;

    margin-top: 30px;
  }
`;

export const Ment2 = styled.div`
  position: absolute;
  top: ${vw(334)};
  right: ${vw(-20)};

  color: #3a3a3a;
  font-family: "neurimbo Gothic";
  font-size: ${vw(150)};
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  z-index: 2;

  @media (max-width: ${MOBILE}) {
    position: relative;
    top: auto;
    right: auto;

    order: 3;

    font-size: clamp(28px, 8.5vw, 48px);
    line-height: 1.3;
    text-align: center;
  }
`;

/* 사자 캐릭터 */

export const Lion = styled.div`
  position: absolute;
  top: ${vw(300)};
  left: 50%;
  transform: translate(-50%, -50%);

  z-index: 3;
  width: 100%;

  align-items: center;
  justify-content: center;
  display: flex;

  img {
    width: ${vw(608)};
    height: ${vw(405)};
    aspect-ratio: 605 / 403;
  }

  @media (max-width: ${MOBILE}) {
    position: relative;
    top: auto;
    left: auto;
    transform: none;

    order: 1;

    img {
      width: 55%;
      max-width: 250px;
      height: auto;
      object-fit: contain;
    }
  }
`;

/* 스크롤 안내 */

export const Down = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 30px;

  position: relative;
  width: 100%;
  z-index: 3;

  margin-top: ${vw(630)};

  img {
    width: 50px;
    height: 50px;
    aspect-ratio: 1/1;
  }

  #detail {
    color: #151515;
    text-align: center;
    font-family: "SUITE Variable";
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: -1px;
  }

  @media (max-width: ${MOBILE}) {
    order: 4;

    margin-top: clamp(100px, 24svh, 220px);
    gap: 12px;

    img {
      width: 36px;
      height: 36px;
    }

    #detail {
      font-size: 12px;
      line-height: 20px;
      letter-spacing: -0.4px;
    }
  }
`;

/* ========================================
   동아리 소개 영역
======================================== */

export const Pt2 = styled.div`
  position: relative;
  z-index: 3;

  width: 100%;
  box-sizing: border-box;

  padding: ${vw(240)} ${vw(160)} ${vw(100)} ${vw(220)};

  margin-top: ${vw(200)};

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    order: 5;

    flex-direction: column-reverse;
    justify-content: center;

    margin-top: 150px;
    padding: 0 23px 100px;

    gap: 45px;
  }
`;

export const Text = styled.div`
  align-items: start;
  display: flex;
  flex-direction: column;
  gap: 136px;

  #name {
    font-family: "SUITE Variable";
    font-size: 65px;
    font-style: normal;
    font-weight: 800;
    line-height: normal;
    letter-spacing: -1.95px;

    background: linear-gradient(99deg, #cd3e5c 0%, #912642 100%);

    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  #detail {
    color: #151515;
    font-family: "SUITE Variable";
    font-size: 25px;
    font-style: normal;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: -1.25px;

    width: 765px;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    align-items: center;
    gap: 40px;

    #name {
      font-size: clamp(25px, 7vw, 36px);
      line-height: 1.25;
      letter-spacing: -1px;
      text-align: center;
    }

    #detail {
      width: 100%;
      max-width: 440px;

      font-size: 14px;
      line-height: 1.7;
      letter-spacing: -0.5px;

      text-align: center;
      word-break: keep-all;
      overflow-wrap: anywhere;
    }
  }
`;

/* 원형 사진 영역 */

export const Photos = styled.div`
  position: relative;

  width: ${vw(670)};
  height: ${vw(600)};

  flex-shrink: 0;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    max-width: 300px;
    height: auto;

    aspect-ratio: 300 / 280;
  }
`;

export const P1 = styled.div`
  position: absolute;
  right: ${vw(200)};
  top: 0;
  z-index: 4;

  width: ${vw(450)};
  height: ${vw(450)};
  aspect-ratio: 1 / 1;

  border-radius: 50%;
  background: #eba6b9;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: ${vw(600.616)};
    height: ${vw(450)};
    object-fit: cover;
    transform: translateX(${vw(-100)});
  }

  @media (max-width: ${MOBILE}) {
    top: 0;
    left: 0;
    right: auto;

    width: 72%;
    height: auto;
    aspect-ratio: 1 / 1;

    img {
      display: block;
      width: 100%;
      height: 100%;

      object-fit: cover;
      object-position: center;
      transform: none;
    }
  }
`;

export const P2 = styled.div`
  position: absolute;
  right: 0;
  top: ${vw(280)};
  z-index: 5;

  width: ${vw(315)};
  height: ${vw(315)};
  aspect-ratio: 1 / 1;

  border-radius: 50%;
  background: #eba6b9;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: ${vw(420.698)};
    height: ${vw(315)};
    object-fit: cover;
    transform: translateX(${vw(-40)});
  }

  @media (max-width: ${MOBILE}) {
    top: auto;
    right: 0;
    bottom: 0;

    width: 51%;
    height: auto;
    aspect-ratio: 1 / 1;

    img {
      display: block;
      width: 100%;
      height: 100%;

      object-fit: cover;
      object-position: center;
      transform: none;
    }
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
   ACTIVITIES
======================================== */

export const Activities = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;

  gap: 80px;
  margin-bottom: 300px;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    box-sizing: border-box;

    padding: 100px 23px 0;
    margin-bottom: 100px;

    gap: 40px;
  }
`;

export const ADet = styled.div`
  display: flex;
  flex-direction: row;

  gap: 120px;
  justify-content: start;
  align-items: flex-start;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    max-width: 500px;

    flex-direction: column;
    align-items: center;

    gap: 20px;
  }
`;

/* PC 전용 활동 선택 버튼 */

export const ACate = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  @media (max-width: ${MOBILE}) {
    display: none;
  }
`;

export const AButton = styled.button`
  display: flex;
  width: 180px;
  box-sizing: content-box;

  padding: 10px 20px 10px 30px;

  justify-content: space-between;
  align-items: center;

  border-radius: 50px;
  border: 1.5px solid #cd3e5c;

  background: ${({ $active }) => ($active ? "#CD3E5C" : "#FFFFFF")};

  cursor: pointer;
  transition: background 0.25s ease;

  div {
    color: ${({ $active }) => ($active ? "#FFFFFF" : "#CD3E5C")};

    text-align: center;
    font-family: "SUITE Variable";
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;

    transition: color 0.25s ease;
  }
`;

/* 모바일 전용 활동 캐러셀 */

export const AMobileNav = styled.div`
  display: none;

  @media (max-width: ${MOBILE}) {
    display: flex;
    flex-direction: row;

    width: 100%;
    max-width: 250px;

    align-items: center;
    justify-content: space-between;
  }
`;

export const AArrow = styled.button`
  width: 44px;
  height: 44px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0;
  border: none;
  background: transparent;

  color: #151515;
  cursor: pointer;

  transition:
    color 0.2s ease,
    transform 0.2s ease;

  -webkit-tap-highlight-color: transparent;

  &:active {
    color: #cd3e5c;
    transform: scale(0.85);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const AMobileLabel = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 16px;
  font-weight: 600;

  text-align: center;
  white-space: nowrap;
`;

/* 활동 카드 전환 애니메이션 */

const activityFadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ACard = styled.div`
  width: 690px;

  display: flex;
  flex-direction: column;
  gap: 25px;
  align-items: start;

  animation: ${activityFadeIn} 0.35s ease-out;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    gap: 18px;
    align-items: center;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const AImg = styled.div`
  width: 690px;
  height: 415px;
  aspect-ratio: 69 / 40;

  border-radius: 30px;
  overflow: hidden;
  flex-shrink: 0;

  background: lightgray;

  img {
    display: block;
    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: center;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    height: auto;

    aspect-ratio: 1.65 / 1;
    border-radius: 18px;
  }
`;

/* 활동 소개글 */

export const AText = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: start;

  @media (max-width: ${MOBILE}) {
    align-items: center;
    gap: 10px;
  }
`;

export const ATop = styled.div`
  gap: 19px;

  display: flex;
  flex-direction: row;
  align-items: center;

  #title {
    color: #151515;
    font-family: "SUITE Variable";
    font-size: 30px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
  }

  #month {
    display: inline-flex;
    padding: 5px 15px;

    justify-content: center;
    align-items: center;

    border-radius: 10px;
    border: 1px solid #cd3e5c;

    color: #cd3e5c;
    text-align: center;

    font-family: "SUITE Variable";
    font-size: 15px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  @media (max-width: ${MOBILE}) {
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;

    #title {
      font-size: 16px;
    }

    #month {
      font-size: 11px;
      padding: 3px 9px;
      border-radius: 6px;
    }
  }
`;

export const ABottom = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;

  text-align: left;

  white-space: pre-line;
  word-break: keep-all;
  overflow-wrap: anywhere;

  @media (max-width: ${MOBILE}) {
    width: 100%;

    font-size: 13px;
    font-weight: 400;
    line-height: 1.6;
    letter-spacing: -0.3px;

    text-align: center;
  }
`;

/* ========================================
   PROJECTS
======================================== */

export const Projects = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  margin-bottom: 100px;

  @media (max-width: ${MOBILE}) {
    margin-bottom: 0;
  }
`;

/* PC 전용 무한 슬라이드 애니메이션 */

const projectSlide = keyframes`
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
`;

export const PCards = styled.div`
  display: flex;

  width: 100%;
  align-items: center;

  margin-top: 100px;
  overflow: hidden;

  @media (max-width: ${MOBILE}) {
    display: none;
  }
`;

export const PTrack = styled.div`
  display: flex;
  align-items: center;

  width: max-content;
  flex-shrink: 0;

  gap: 30px;
  padding-right: 30px;
  box-sizing: content-box;

  animation: ${projectSlide} 30s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Proj = styled.div`
  width: 700px;
  height: 393px;
  flex-shrink: 0;

  aspect-ratio: 57 / 32;

  background: rgba(235, 166, 185, 0.8);
  overflow: hidden;
  cursor: default;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

/* ========================================
   모바일 전용 PROJECTS 자동 캐러셀
======================================== */

export const MobileProjects = styled.div`
  display: none;

  @media (max-width: ${MOBILE}) {
    display: flex;
    flex-direction: column;
    align-items: center;

    width: 100%;
    max-width: 550px;
    box-sizing: border-box;

    padding: 0 23px;
    margin-top: 40px;
    gap: 12px;
  }
`;

/* 프로젝트 이미지가 표시되는 프레임 */

export const MobileProjectFrame = styled.div`
  position: relative;

  width: 100%;
  aspect-ratio: 57 / 32;

  border-radius: 18px;
  overflow: hidden;

  background: #fff;
`;

/* 프로젝트 이미지 페이드 전환 */

export const MobileProj = styled.div`
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  opacity: ${({ $active }) => ($active ? 1 : 0)};

  z-index: ${({ $active }) => ($active ? 2 : 1)};

  transition: opacity 0.6s ease-in-out;

  pointer-events: ${({ $active }) => ($active ? "auto" : "none")};

  img {
    display: block;
    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: center;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* 모바일 캐러셀 하단 인디케이터 */

export const PDots = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  gap: 2px;
`;

export const PDot = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 24px;
  height: 24px;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  &::after {
    content: "";
    display: block;

    width: 7px;
    height: 7px;

    border-radius: 50%;

    background: ${({ $active }) => ($active ? "#CD3E5C" : "#D9D9D9")};

    transition:
      background 0.3s ease,
      transform 0.3s ease;

    transform: ${({ $active }) => ($active ? "scale(1.15)" : "scale(1)")};
  }

  -webkit-tap-highlight-color: transparent;
`;

/* 자동 전환 일시정지 버튼 */

export const PPause = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 28px;
  height: 28px;

  padding: 0;
  border: none;
  background: transparent;

  color: #cd3e5c;
  font-size: 12px;
  cursor: pointer;

  -webkit-tap-highlight-color: transparent;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

/* 프로젝트 전체 보기 버튼 */

export const PBut = styled.button`
  margin-top: 70px;
  margin-right: 60px;

  padding: 0;
  border: none;
  background: transparent;

  color: #151515;
  text-align: right;

  font-family: "SUITE Variable";
  font-size: 25px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;

  align-self: flex-end;
  cursor: pointer;

  @media (max-width: ${MOBILE}) {
    margin-top: 25px;
    margin-right: 23px;

    font-size: 13px;
    letter-spacing: -0.3px;

    min-height: 44px;

    display: flex;
    align-items: center;
  }
`;

/* ========================================
   태블릿 및 작은 PC 화면 보완
======================================== */
