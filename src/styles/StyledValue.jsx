import { styled } from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  padding: 30px;
  box-sizing: border-box;

  @media (max-width: 767px) {
    padding: 30px 20px;
  }
`;

export const Title = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-weight: 400;
  margin-bottom: 100px;

  @media (max-width: 767px) {
    font-size: 24px;
    margin-bottom: 50px;
  }
`;

/* 전체 카드 배치 */
export const Comp = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: 900px;
  gap: 0;

  /* 모바일: 삼각형 배치 */
  @media (max-width: 767px) {
    --card-size: clamp(130px, 38vw, 200px);

    position: relative;
    display: block;

    width: calc(var(--card-size) * 2.06);
    height: calc(var(--card-size) * 1.64);
    max-width: 100%;
  }
`;

/* 카드 앞면 */
export const Front = styled.div`
  position: absolute;
  inset: 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;

  border-radius: 50%;
  border: 1.5px solid transparent;

  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, #cd3e5c, #fcd0dc) border-box;

  z-index: 1;
  opacity: 1;
  transition: opacity 0.4s ease-in-out;

  @media (max-width: 767px) {
    gap: 15px;
    border-width: 1px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* 카드 뒷면 */
export const Back = styled.div`
  position: absolute;
  inset: 0;
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  background: #d26179;
  padding: 12%;

  z-index: 2;
  opacity: 0;
  transition: opacity 0.4s ease-in-out;

  @media (max-width: 767px) {
    padding: 10%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* 원형 카드 */
export const TCard = styled.button`
  position: relative;

  width: 300px;
  max-width: 33.333%;
  aspect-ratio: 1 / 1;

  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;

  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  z-index: ${({ $active }) => ($active ? 3 : 1)};

  & + & {
    margin-left: -5px;
  }

  /* 클릭 또는 터치했을 때 */
  ${Back} {
    opacity: ${({ $active }) => ($active ? 1 : 0)};
  }

  ${Front} {
    opacity: ${({ $active }) => ($active ? 0 : 1)};
  }

  /* 마우스를 사용하는 환경에서만 hover 적용 */
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      z-index: 4;
    }

    &:hover ${Back} {
      opacity: 1;
    }

    &:hover ${Front} {
      opacity: 0;
    }
  }

  /* 키보드 접근성 */
  &:focus-visible {
    outline: 2px solid #cd3e5c;
    outline-offset: 3px;
    z-index: 4;
  }

  &:focus-visible ${Back} {
    opacity: 1;
  }

  &:focus-visible ${Front} {
    opacity: 0;
  }

  /* 모바일 카드 위치 */
  @media (max-width: 767px) {
    position: absolute;

    width: var(--card-size);
    max-width: none;

    & + & {
      margin-left: 0;
    }

    /* 적극성: 오른쪽 아래 */
    &:nth-child(1) {
      top: calc(var(--card-size) * 0.64);
      right: 0;
    }

    /* 책임감: 위쪽 중앙 */
    &:nth-child(2) {
      top: 0;
      left: 50%;
      transform: translateX(-50%);
    }

    /* 협동심: 왼쪽 아래 */
    &:nth-child(3) {
      top: calc(var(--card-size) * 0.64);
      left: 0;
    }
  }
`;

export const CardInner = styled.div`
  position: relative;

  width: 100%;
  height: 100%;

  border-radius: 50%;
  overflow: hidden;
`;

/* 앞면 제목 */
export const TText = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "SUITE Variable";
  font-size: clamp(24px, 4vw, 40px);
  font-weight: 500;
  letter-spacing: -1.2px;

  @media (max-width: 767px) {
    font-size: clamp(17px, 4.5vw, 24px);
    letter-spacing: -0.6px;
  }
`;

/* 앞면 아이콘 */
export const TImg = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 65px;
    height: 65px;
    object-fit: contain;
  }

  @media (max-width: 767px) {
    img {
      width: clamp(28px, 7vw, 40px);
      height: clamp(28px, 7vw, 40px);
    }
  }
`;

/* 뒷면 설명 */
export const Description = styled.ul`
  width: 100%;
  margin: 0;
  padding-left: 16px;
  box-sizing: border-box;

  color: #fff;
  text-align: left;
  font-family: "SUITE Variable";
  font-size: clamp(11px, 1.6vw, 16px);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.4px;

  word-break: keep-all;
  overflow-wrap: break-word;

  li + li {
    margin-top: 10px;
  }

  @media (max-width: 767px) {
    font-size: clamp(9px, 2.35vw, 12px);
    line-height: 1.4;
    letter-spacing: -0.3px;
    padding-left: 10px;

    li + li {
      margin-top: 5px;
    }
  }
`;
