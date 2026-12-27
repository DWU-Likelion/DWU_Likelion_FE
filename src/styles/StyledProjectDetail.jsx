import { styled } from "styled-components";

export const Container = styled.div`
  position: relative;

  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;

  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  background: #ffffff;
`;

/* =========================
   상단 헤더
========================= */

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;

  width: 100%;
  max-width: 640px;

  height: calc(64px + env(safe-area-inset-top, 0px));
  flex-shrink: 0;

  padding: env(safe-area-inset-top, 0px) 24px 0;

  box-sizing: border-box;

  display: flex;
  justify-content: center;
  align-items: center;

  background: #ffffff;
`;

export const BackButton = styled.button`
  position: absolute;

  left: 10px;
  top: calc(10px + env(safe-area-inset-top, 0px));

  width: 44px;
  height: 44px;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  padding: 0;
  background: transparent;

  cursor: pointer;

  -webkit-tap-highlight-color: transparent;
`;

export const BackArrow = styled.span`
  display: block;

  width: 10px;
  height: 10px;

  border-left: 1.5px solid #151515;
  border-bottom: 1.5px solid #151515;

  transform: rotate(45deg);
`;

export const HeaderTitle = styled.div`
  color: #151515;

  font-family: "SUITE Variable";
  font-size: 18px;
  font-weight: 700;
  line-height: normal;

  text-align: center;
`;

/* =========================
   상세 페이지 본문
========================= */

export const Body = styled.div`
  width: 100%;
  max-width: 640px;

  flex: 1;

  padding: 12px 24px calc(80px + env(safe-area-inset-bottom, 0px));

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: flex-start;

  background: #ffffff;
`;

/* =========================
   이미지 캐러셀
========================= */

export const Carousel = styled.div`
  position: relative;

  width: 100%;
  height: auto;

  flex-shrink: 0;

  border-radius: 12px;
  background: #ffffff;

  overflow: hidden;

  touch-action: pan-y;

  &:focus-visible {
    outline: 2px solid #cd3e5c;
    outline-offset: 3px;
  }
`;

export const SlideTrack = styled.div`
  display: flex;
  align-items: flex-start;

  width: 100%;
  height: auto;

  transform: ${({ $index }) => `translateX(-${$index * 100}%)`};

  transition: transform 0.35s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Slide = styled.div`
  width: 100%;
  min-width: 0;

  flex: 0 0 100%;

  /* 현재 선택된 이미지의 높이만 반영 */
  height: ${({ $active }) => ($active ? "auto" : "0px")};

  img {
    display: block;

    /* 가로 너비 통일 */
    width: 100%;

    /* 이미지 원본 비율에 따라 높이 자동 조절 */
    height: auto;

    /* 이미지 잘림 방지 */
    object-fit: contain;

    border-radius: 12px;

    user-select: none;
    -webkit-user-drag: none;
  }
`;

/* 이미지 우측 상단 번호 */

export const ImageCount = styled.div`
  position: absolute;

  top: 10px;
  right: 10px;

  padding: 4px 9px;

  border-radius: 20px;
  background: rgba(0, 0, 0, 0.4);

  color: #ffffff;

  font-family: "SUITE Variable";
  font-size: 11px;
  font-weight: 500;
  line-height: normal;

  pointer-events: none;
`;

/* =========================
   캐러셀 인디케이터
========================= */

export const Indicators = styled.div`
  width: 100%;

  margin-top: 3px;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  gap: 0;
`;

export const Dot = styled.button`
  position: relative;

  width: 14px;
  height: 22px;

  padding: 0;
  border: none;
  background: transparent;

  cursor: pointer;

  &::after {
    content: "";

    position: absolute;
    top: 50%;
    left: 50%;

    width: 6px;
    height: 6px;

    border-radius: 50%;

    background: ${({ $active }) => ($active ? "#151515" : "#D5D5D5")};

    transform: translate(-50%, -50%);

    transition: background 0.2s ease;
  }

  -webkit-tap-highlight-color: transparent;
`;

/* =========================
   프로젝트 이름
========================= */

export const Name = styled.div`
  margin-top: 10px;

  color: #151515;

  font-family: "SUITE Variable";
  font-size: 26px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -1px;

  word-break: keep-all;
  overflow-wrap: anywhere;
`;

/* =========================
   프로젝트 태그
========================= */

export const Tags = styled.div`
  margin-top: 12px;

  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;

  gap: 6px;
`;

export const Tag = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 5px 10px;

  border: 1px solid rgba(205, 62, 92, 0.6);
  border-radius: 30px;

  background: ${({ $award }) => ($award ? "#CD3E5C" : "#FFFFFF")};

  color: ${({ $award }) => ($award ? "#FFFFFF" : "#CD3E5C")};

  font-family: Pretendard;
  font-size: 12px;
  font-weight: 500;
  line-height: normal;

  white-space: nowrap;
`;

/* =========================
   팀 이름 및 팀원
========================= */

export const Team = styled.div`
  margin-top: 12px;

  width: 100%;

  color: #999999;

  font-family: "SUITE Variable";
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.3px;

  word-break: keep-all;
  overflow-wrap: anywhere;
`;

/* =========================
   서비스 소개
========================= */

export const Description = styled.div`
  margin-top: 24px;

  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: 8px;
`;

export const DescriptionTitle = styled.div`
  color: #151515;

  font-family: "SUITE Variable";
  font-size: 17px;
  font-weight: 700;
  line-height: normal;
  letter-spacing: -0.5px;
`;

export const DescriptionText = styled.div`
  color: #151515;

  font-family: "SUITE Variable";
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.5px;

  white-space: pre-line;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

/* =========================
   잘못된 프로젝트 ID
========================= */

export const Empty = styled.div`
  width: 100%;

  padding: 80px 24px;
  box-sizing: border-box;

  color: #777777;

  font-family: "SUITE Variable";
  font-size: 16px;

  text-align: center;
`;
