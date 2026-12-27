import { styled } from "styled-components";

const MOBILE = "768px";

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
  box-sizing: border-box;
  padding: 100px 0 200px 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${MOBILE}) {
    padding: calc(64px + env(safe-area-inset-top, 0px)) 30px 80px;
  }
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

  @media (max-width: ${MOBILE}) {
    margin-top: 45px;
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

export const CItem = styled.button`
  display: flex;
  padding: 10px 25px;
  justify-content: center;
  align-items: center;
  gap: 10px;

  background: transparent;
  border: none;

  color: ${({ $active }) => ($active ? "#CD3E5C" : "#8C8C8C")};

  text-align: center;
  font-family: Pretendard;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  cursor: pointer;

  text-decoration: ${({ $active }) => ($active ? "underline" : "none")};

  text-underline-offset: 10px;
  text-decoration-thickness: 2px;

  transition: color 0.2s ease;
`;

/* =========================
   모바일 카테고리
========================= */

export const MobileCategory = styled.div`
  display: none;

  @media (max-width: ${MOBILE}) {
    display: flex;
    justify-content: flex-end;
    align-items: center;

    width: 100%;
    margin-top: 35px;
  }
`;

export const Dropdown = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  z-index: 20;
`;

export const DropdownButton = styled.button`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  min-width: 64px;
  height: 30px;
  padding: 0 12px;
  box-sizing: border-box;

  border-radius: 6px;

  border: 1px solid ${({ $isOpen }) => ($isOpen ? "#CD3E5C" : "#BDBDBD")};

  background: #ffffff;

  color: ${({ $isOpen }) => ($isOpen ? "#CD3E5C" : "#555555")};

  font-family: Pretendard;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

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

  transition: transform 0.25s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const DropdownList = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;

  display: flex;
  flex-direction: column;

  width: 112px;
  box-sizing: border-box;

  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 7px;

  overflow: hidden;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};

  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};

  pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};

  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-6px)"};

  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    visibility 0.2s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const DropdownItem = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 40px;
  padding: 10px 5px;
  box-sizing: border-box;

  border: none;
  border-bottom: 1px solid #d5d5d5;
  background: #ffffff;

  color: ${({ $active }) => ($active ? "#CD3E5C" : "#555555")};

  font-family: Pretendard;
  font-size: 13px;
  font-weight: 500;
  text-align: center;

  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: rgba(252, 208, 220, 0.3);
  }

  -webkit-tap-highlight-color: transparent;
`;

/* =========================
   프로젝트 그리드
========================= */

export const Grid = styled.div`
  margin-top: 82px;

  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 80px 30px;
  align-items: start;
  align-self: center;

  width: calc(100% - 80px);
  max-width: 1416px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 60px 25px;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    margin-top: 20px;

    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
`;

/* =========================
   프로젝트 카드
========================= */

export const Card = styled.div`
  width: 100%;
  min-width: 0;
  min-height: 385px;

  background: transparent;

  display: flex;
  flex-direction: column;

  cursor: pointer;

  @media (max-width: ${MOBILE}) {
    height: auto;
    min-height: 0;
    border-radius: 0;
  }
`;

export const Thumb = styled.div`
  width: 100%;
  aspect-ratio: 226 / 127;

  border-radius: 15px;
  background: #eba6b9cc;

  overflow: hidden;
  flex-shrink: 0;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: ${MOBILE}) {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    border-radius: 10px;
  }
`;

export const Info = styled.div`
  margin-top: 22px;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;
  gap: 10px;

  @media (max-width: ${MOBILE}) {
    margin-top: 14px;
    gap: 6px;
  }
`;

export const Name = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 23px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -1.5px;

  min-width: 0;
  overflow-wrap: anywhere;

  @media (max-width: ${MOBILE}) {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.8px;
  }
`;

/* =========================
   프로젝트 태그
========================= */

export const Tag = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;

  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;

  min-width: 0;
  max-width: 100%;
  margin-left: auto;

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

  @media (max-width: ${MOBILE}) {
    gap: 5px;

    #tag {
      padding: 4px 8px;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: -0.2px;
      border-radius: 20px;
    }
  }

  @media (max-width: 360px) {
    gap: 4px;

    #tag {
      padding: 3px 6px;
      font-size: 9px;
    }
  }
`;

/* =========================
   프로젝트 설명
========================= */

export const Detail = styled.div`
  margin-top: 16px;

  color: #151515;
  font-family: "SUITE Variable";
  font-size: 18px;
  font-style: normal;
  font-weight: 300;
  line-height: 1.5;
  letter-spacing: -1px;

  align-self: stretch;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
  text-overflow: ellipsis;

  word-break: keep-all;
  overflow-wrap: anywhere;

  @media (max-width: ${MOBILE}) {
    margin-top: 12px;

    font-size: 14px;
    font-weight: 400;
    line-height: 1.5;
    letter-spacing: -0.5px;

    -webkit-line-clamp: 2;
  }
`;

/* =========================
   페이지네이션
========================= */

export const Page = styled.div`
  margin-top: 130px;

  display: flex;
  flex-direction: row;
  gap: 70px;

  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: ${MOBILE}) {
    width: 100%;
    margin-top: 55px;
    gap: 16px;
  }
`;

export const Num = styled.button`
  color: ${({ $active }) => ($active ? "#CD3E5C" : "#151515")};

  background: transparent;
  border: none;
  padding: 0;

  text-align: center;
  font-family: Pretendard;
  font-size: 25px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;

  cursor: pointer;

  text-decoration: ${({ $active }) => ($active ? "underline" : "none")};

  text-underline-offset: 8px;
  text-decoration-thickness: 2px;

  transition: color 0.2s ease;

  @media (max-width: ${MOBILE}) {
    min-width: 30px;
    min-height: 36px;
    font-size: 15px;

    text-underline-offset: 5px;
    text-decoration-thickness: 1.5px;
  }
`;
