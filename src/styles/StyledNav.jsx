import { styled } from "styled-components";

const MOBILE = "768px";

export const Nav = styled.nav`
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

  transition: background 0.3s ease;

  @media (max-width: ${MOBILE}) {
    height: calc(64px + env(safe-area-inset-top, 0px));

    padding: env(safe-area-inset-top, 0px) 23px 0;

    justify-content: space-between;

    background: ${({ $isOpen }) =>
      $isOpen ? "#ffffff" : "rgba(255, 255, 255, 0.85)"};

    backdrop-filter: ${({ $isOpen }) => ($isOpen ? "none" : "blur(10px)")};

    -webkit-backdrop-filter: ${({ $isOpen }) =>
      $isOpen ? "none" : "blur(10px)"};
  }
`;

export const Home = styled.button`
  display: flex;
  flex-direction: row;
  align-items: center;

  height: 100%;
  flex-shrink: 0;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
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
    object-fit: contain;
  }

  @media (max-width: ${MOBILE}) {
    width: 23px;
    height: 23px;
    margin-right: 4px;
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
  white-space: nowrap;

  @media (max-width: ${MOBILE}) {
    font-size: 14px;
    letter-spacing: -0.3px;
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

export const Index = styled.button`
  color: ${({ $isActive }) => ($isActive ? "#CD3E5C" : "#151515")};

  padding: 0;
  border: none;
  background: transparent;

  cursor: pointer;
  transition: color 0.2s ease;

  font-family: "neurimbo Gothic";
  font-size: 25px;
  font-style: normal;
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

/* 모바일 햄버거 아이콘 */

export const Hamburger = styled.button`
  display: none;

  @media (max-width: ${MOBILE}) {
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;

    margin-right: -12px;
    padding: 0;

    border: none;
    background: transparent;
    cursor: pointer;

    -webkit-tap-highlight-color: transparent;

    span {
      position: absolute;

      width: 20px;
      height: 1.8px;

      border-radius: 2px;
      background: #151515;

      transition:
        transform 0.3s ease,
        opacity 0.2s ease;

      transform-origin: center;
    }

    span:nth-child(1) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(0) rotate(45deg)" : "translateY(-6px)"};
    }

    span:nth-child(2) {
      opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};

      transform: ${({ $isOpen }) => ($isOpen ? "scaleX(0)" : "scaleX(1)")};
    }

    span:nth-child(3) {
      transform: ${({ $isOpen }) =>
        $isOpen ? "translateY(0) rotate(-45deg)" : "translateY(6px)"};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      transition: none;
    }
  }
`;

/* 모바일 전체 화면 오버레이 */

export const MobileMenu = styled.nav`
  display: none;

  @media (max-width: ${MOBILE}) {
    position: fixed;
    inset: 0;
    z-index: 999;

    display: flex;
    flex-direction: column;

    width: 100%;
    height: 100dvh;
    box-sizing: border-box;

    padding: calc(110px + env(safe-area-inset-top, 0px)) 23px
      calc(30px + env(safe-area-inset-bottom, 0px));

    background: #ffffff;

    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};

    visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};

    pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};

    transition:
      opacity 0.3s ease,
      visibility 0.3s ease;

    overflow-y: auto;
    overscroll-behavior: contain;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const MobileIGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  gap: 20px;
`;

export const MobileIndex = styled.button`
  display: flex;
  align-items: center;

  width: 100%;
  min-height: 45px;

  padding: 0;
  border: none;
  background: transparent;

  color: ${({ $isActive }) => ($isActive ? "#CD3E5C" : "#151515")};

  font-family: "neurimbo Gothic";
  font-size: 16px;
  font-weight: 400;
  line-height: normal;
  letter-spacing: -0.3px;

  text-align: left;
  cursor: pointer;

  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};

  transform: ${({ $isOpen }) =>
    $isOpen ? "translateY(0)" : "translateY(-12px)"};

  transition:
    opacity 0.35s ease,
    transform 0.35s ease,
    color 0.2s ease;

  transition-delay: ${({ $isOpen, $index }) =>
    $isOpen ? `${80 + $index * 55}ms` : "0ms"};

  -webkit-tap-highlight-color: transparent;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
