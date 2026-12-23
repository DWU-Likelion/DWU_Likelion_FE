import styled, { keyframes } from "styled-components";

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
`;

export const Body = styled.div`
  width: 100%;
  height: 100%;
  padding: 100px 0 200px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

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
`;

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
  height: 36px;
  aspect-ratio: 13/12;
  height: auto;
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

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: translate(-50%, -50%);
  }
`;

export const Lion = styled.div`
  margin-top: 143px;
  width: 330px;
  height: 220px;
  aspect-ratio: 3/2;

  img {
    width: 330px;
    height: 220px;
    aspect-ratio: 3/2;
  }
`;

export const Slogan = styled.div`
  margin-top: -50px;
  text-align: center;
  font-family: Pretendard;
  font-size: 70px;
  font-style: normal;
  font-weight: 800;
  line-height: 80px; /* 114.286% */
  letter-spacing: -1.4px;
  background: linear-gradient(99deg, #cd3e5c 0%, #912642 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const Detail = styled.div`
  margin-top: 30px;
  color: rgba(21, 21, 21, 0.8);
  text-align: center;
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const IButton = styled.div`
  margin-top: 70px;
  display: inline-flex;
  padding: 20px 25px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 15px;
  background: #cd3e5c;
  color: #fff;
  text-align: center;
  font-family: "SUITE Variable";
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Target = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 84px;
  padding: 212px 0;
  width: 100%;
`;

export const Title = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const TList = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 30px;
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
`;

export const TCotton = styled.div`
  width: 27.09px;
  height: 25px;
  flex-shrink: 0;
  aspect-ratio: 27.09/25;

  img {
    width: 27.09px;
    height: 25px;
    flex-shrink: 0;
    aspect-ratio: 27.09/25;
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
`;

export const Value = styled.div`
  padding: 270px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Curriculum = styled.div`
  padding: 206px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const CTabList = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px;
  margin-top: 50px;
`;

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
`;

export const CList = styled.div`
  width: 850px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-top: 50px;
`;

export const CItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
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
`;

export const CContent = styled.div`
  flex: 1;

  color: #151515;
  font-family: "SUITE Variable";
  font-size: 22px;
  font-style: normal;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: -1.1px;

  white-space: pre-line;
`;

export const Calendar = styled.div`
  padding: 180px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 100px;

  img {
    width: 1037px;
    height: 720px;
  }
`;

export const Faq = styled.div`
  padding: 120px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 74px;
`;

export const FList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 20px;
  width: 1120px;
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
`;

export const Q = styled.div`
  display: flex;
  padding: 0 20px;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;
  width: 100%;
  height: 72px;
  flex-shrink: 0;
  box-sizing: border-box;
  cursor: pointer;

  #question {
    color: #151515;
    font-family: "SUITE Variable";
    font-size: 25px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.75px;
  }
`;

export const Arrow = styled.div`
  color: #151515;
  font-family: "SUITE Variable";
  font-size: 25px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.75px;

  transform: ${({ $isOpen }) => ($isOpen ? "rotate(-90deg)" : "rotate(90deg)")};

  transition: transform 0.3s ease;
`;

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
`;

export const Hr = styled.div`
  width: 1120px;
  height: 1px;
  background: rgba(21, 21, 21, 0.3);
`;
