import { styled, keyframes } from "styled-components";

const MOBILE = "768px";

const dropdownFade = keyframes`
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

/* =========================
   전체 페이지
========================= */

export const Container = styled.div`
  position: relative;
  margin: 0 auto;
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
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    padding: 64px 0 100px;
  }
`;

/* =========================
   페이지 제목
========================= */

export const Title = styled.div`
  margin-top: 80px;

  color: #151515;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 65px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  @media (max-width: ${MOBILE}) {
    margin-top: 55px;
    font-size: 24px;
  }
`;

/* =========================
   PC 카테고리
========================= */

export const Category = styled.div`
  margin-top: 36px;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 15px;

  @media (max-width: ${MOBILE}) {
    display: none;
  }
`;

export const CItem = styled.div`
  display: flex;
  padding: 10px 25px;
  justify-content: center;
  align-items: center;
  gap: 10px;

  border-radius: 10px;

  border: 1px solid
    ${({ $active }) => ($active ? "#CD3E5C" : "rgba(205, 62, 92, 0.6)")};

  background: ${({ $active }) => ($active ? "#CD3E5C" : "#FFF")};

  color: ${({ $active }) => ($active ? "#FFF" : "#CD3E5C")};

  text-align: center;
  font-family: Pretendard;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;

  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
`;

/* =========================
   모바일 드롭다운
========================= */

export const MobileCategory = styled.div`
  display: none;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    padding: 0 24px;
    box-sizing: border-box;

    margin-top: 32px;

    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
`;

export const Dropdown = styled.div`
  position: relative;
  z-index: 20;
`;

export const DropdownButton = styled.button`
  display: flex;
  justify-content: space-between;
  align-items: center;

  min-width: 66px;
  height: 30px;
  padding: 0 10px;
  gap: 12px;

  box-sizing: border-box;

  border: 1px solid ${({ $isOpen }) => ($isOpen ? "#CD3E5C" : "#B5B5B5")};

  border-radius: 6px;
  background: #ffffff;

  color: ${({ $isOpen }) => ($isOpen ? "#CD3E5C" : "#555555")};

  font-family: Pretendard;
  font-size: 12px;
  font-weight: 500;

  cursor: pointer;

  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  -webkit-tap-highlight-color: transparent;
`;

export const DropdownArrow = styled.span`
  display: block;
  width: 6px;
  height: 6px;

  border-right: 1px solid currentColor;
  border-bottom: 1px solid currentColor;

  transform: ${({ $isOpen }) =>
    $isOpen
      ? "translateY(2px) rotate(225deg)"
      : "translateY(-2px) rotate(45deg)"};

  transition: transform 0.2s ease;
`;

export const DropdownList = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;

  width: 90px;

  display: flex;
  flex-direction: column;

  border: 1px solid #e5e5e5;
  border-radius: 7px;

  background: #ffffff;
  overflow: hidden;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

  animation: ${dropdownFade} 0.2s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const DropdownItem = styled.button`
  width: 100%;
  height: 38px;
  padding: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  border-bottom: 1px solid #dddddd;
  background: #ffffff;

  color: ${({ $active }) => ($active ? "#CD3E5C" : "#555555")};

  font-family: Pretendard;
  font-size: 13px;
  font-weight: 500;

  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #fceff3;
  }

  -webkit-tap-highlight-color: transparent;
`;

/* =========================
   기수별 운영진 영역
========================= */

export const Class = styled.div`
  margin-top: 30px;

  display: flex;
  flex-direction: column;
  gap: 25px;
  align-items: flex-start;
  justify-content: center;

  width: 1240px;
  max-width: calc(100% - 80px);
  box-sizing: border-box;

  /* 기수 사이의 여백 */
  & + & {
    margin-top: 200px;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    max-width: 100%;

    padding: 0 36px;
    margin-top: 36px;
    gap: 20px;

    &:first-of-type {
      margin-top: 12px;
    }

    /* 모바일 기수 사이의 여백 */
    & + & {
      margin-top: 80px;
    }
  }
`;

export const CNum = styled.div`
  color: #cd3e5c;
  text-align: center;

  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  margin-left: 18px;

  @media (max-width: ${MOBILE}) {
    font-size: 15px;
    margin-left: 5px;
  }
`;

/* =========================
   운영진 Grid
========================= */

export const Grid = styled.div`
  display: grid;

  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 50px;

  align-items: stretch;
  align-self: stretch;

  @media (max-width: ${MOBILE}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    column-gap: 20px;
    row-gap: 22px;

    width: 100%;
  }
`;

/* =========================
   운영진 카드
========================= */

export const Card = styled.div`
  position: relative;

  width: 100%;
  height: 480px;

  box-sizing: border-box;

  border-radius: 100px;
  background: rgba(249, 204, 216, 0.3);

  padding: 55px 0 0 55px;

  display: flex;
  flex-direction: column;

  overflow: hidden;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    height: auto;

    aspect-ratio: 3 / 4;

    border-radius: clamp(32px, 12vw, 60px);

    padding: 32px 16px 16px 28px;

    justify-content: space-between;
  }

  @media (max-width: 360px) {
    padding: 24px 12px 12px 20px;
  }
`;

/* =========================
   운영진 이름 및 직책
========================= */

export const Text = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13px;

  @media (max-width: ${MOBILE}) {
    gap: 6px;
    width: 100%;
  }
`;

export const NM = styled.div`
  color: #151515;

  font-family: "SUITE Variable";
  font-size: 45px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -2.25px;

  @media (max-width: ${MOBILE}) {
    font-size: clamp(16px, 4.5vw, 22px);
    letter-spacing: -0.8px;
  }
`;

export const Position = styled.div`
  color: #7c7c7c;

  font-family: Pretendard;
  font-size: 22px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.66px;

  @media (max-width: ${MOBILE}) {
    font-size: clamp(10px, 2.7vw, 13px);
    letter-spacing: -0.3px;
    line-height: 1.5;

    word-break: keep-all;
    overflow-wrap: anywhere;
  }
`;

/* =========================
   운영진 캐릭터 이미지
========================= */

export const Icon = styled.div`
  width: 312px;
  height: 312px;

  aspect-ratio: 1 / 1;

  display: flex;
  align-items: flex-end;
  justify-content: flex-end;

  margin-top: auto;
  align-self: flex-end;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${MOBILE}) {
    position: absolute;

    right: 12px;
    bottom: 12px;

    width: 58%;
    height: auto;
    aspect-ratio: 1 / 1;

    margin-top: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
`;
