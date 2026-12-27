import { styled } from "styled-components";

const MOBILE = "768px";

export const Nav = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;

  width: 100%;
  height: 100px;
  box-sizing: border-box;

  background: rgba(255, 255, 255, 0.7);

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;

  padding: 20px 50px;

  @media (max-width: ${MOBILE}) {
    height: calc(64px + env(safe-area-inset-top, 0px));

    padding: env(safe-area-inset-top, 0px) 23px 0;

    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    background: ${({ $isOpen }) =>
      $isOpen ? "#FFFFFF" : "rgba(255, 255, 255, 0.7)"};

    backdrop-filter: ${({ $isOpen }) => ($isOpen ? "none" : "blur(10px)")};

    -webkit-backdrop-filter: ${({ $isOpen }) =>
      $isOpen ? "none" : "blur(10px)"};

    z-index: 10001;

    transition: background 0.3s ease;
  }
`;

export const Home = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  cursor: pointer;
  flex-shrink: 0;

  @media (max-width: ${MOBILE}) {
    height: 64px;
  }
`;

export const Logo = styled.div`
  width: 50px;
  height: 49.833px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-right: 15px;

  img {
    width: 100%;
    height: 100%;
  }

  @media (max-width: ${MOBILE}) {
    width: 23px;
    height: 23px;
    margin-right: 5px;
  }
`;

export const Name = styled.div`
  color: #151515;
  font-family: Pretendard;
  font-size: 30px;
  font-weight: 800;
  line-height: normal;
  letter-spacing: -0.6px;

  @media (max-width: ${MOBILE}) {
    font-size: 14px;
    letter-spacing: -0.3px;
  }
`;

export const ON = styled.div`
  color: #cd3e5c;
  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -1.25px;

  margin-left: 5px;
  transform: translateY(-8px);

  @media (max-width: ${MOBILE}) {
    font-size: 10px;
    letter-spacing: -0.5px;
    margin-left: 3px;
    transform: translateY(-4px);
  }
`;

/* PC 네비게이션 */

export const IGroup = styled.div`
  display: flex;
  flex-direction: row;
  margin-left: 45px;
  align-items: center;
  justify-content: center;

  @media (max-width: ${MOBILE}) {
    display: none;
  }
`;

export const Index = styled.div`
  color: ${({ $isActive }) => ($isActive ? "#CD3E5C" : "#151515")};

  cursor: pointer;
  transition: color 0.2s ease;

  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.75px;
`;

export const Sep = styled.div`
  width: 0.5px;
  height: 15px;
  background: rgba(21, 21, 21, 0.8);
  margin-left: 20px;
  margin-right: 20px;
`;

/* 모바일 햄버거 버튼 */

export const Hamburger = styled.button`
  display: none;

  @media (max-width: ${MOBILE}) {
    display: flex;

    width: 44px;
    height: 44px;

    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    padding: 0;
    margin-right: -10px;

    border: none;
    background: transparent;

    cursor: pointer;
    flex-shrink: 0;

    -webkit-tap-highlight-color: transparent;

    span {
      display: block;
      width: 24px;
      height: 2px;

      border-radius: 2px;
      background: #151515;

      transform-origin: center;

      transition:
        transform 0.3s ease,
        opacity 0.3s ease;
    }

    span:nth-child(1) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(7px) rotate(45deg)" : "none"};
    }

    span:nth-child(2) {
      opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};
    }

    span:nth-child(3) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(-7px) rotate(-45deg)" : "none"};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      transition: none;
    }
  }
`;

/* 모바일 전체 화면 메뉴 */

export const MobileMenu = styled.div`
  display: none;

  @media (max-width: ${MOBILE}) {
    display: flex;

    position: fixed;
    inset: 0;

    width: 100%;

    background: #ffffff;
    box-sizing: border-box;

    z-index: 10000;

    padding: calc(104px + env(safe-area-inset-top, 0px)) 23px
      calc(40px + env(safe-area-inset-bottom, 0px));

    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;

    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};

    visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};

    pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};

    transition:
      opacity 0.3s ease,
      visibility 0.3s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* 모바일 메뉴 목록 */

export const MobileIGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  width: 100%;
  gap: 40px;
`;

/* 모바일 메뉴 항목 */

export const MobileIndex = styled.button`
  color: ${({ $isActive }) => ($isActive ? "#CD3E5C" : "#151515")};

  font-family: "neurimbo Gothic";
  font-size: 16px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  background: transparent;
  border: none;
  padding: 0;

  flex-shrink: 0;
  cursor: pointer;

  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};

  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-12px)"};

  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    color 0.2s ease;

  transition-delay: ${({ $isOpen, $index }) =>
    $isOpen ? `${$index * 0.07}s` : "0s"};

  -webkit-tap-highlight-color: transparent;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
