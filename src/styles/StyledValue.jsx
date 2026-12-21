import { styled } from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 30px;
  box-sizing: border-box;
`;

export const Title = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "neurimbo Gothic";
  font-size: 40px;
  font-weight: 400;
  margin-bottom: 100px;
`;

export const Comp = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0;
  width: 100%;
  max-width: 900px;
`;

/* 카드의 전체 영역 */
export const TCard = styled.div`
  width: 300px;
  max-width: 33.333%;
  aspect-ratio: 1 / 1;

  perspective: 1000px;
  cursor: pointer;

  &:hover > div,
  &:focus-visible > div {
    transform: rotateY(180deg);
  }

  & + & {
    margin-left: -5px;
  }
`;

/* 실제로 회전하는 영역 */
export const CardInner = styled.div`
  position: relative;
  width: 100%;
  height: 100%;

  transform-style: preserve-3d;
  transition: transform 0.6s ease-in-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* 앞면 */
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

  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
`;

/* 뒷면 */
export const Back = styled.div`
  position: absolute;
  inset: 0;
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  background: #cd3e5c;
  padding: 12%;

  transform: rotateY(180deg);

  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
`;

/* 앞면 제목 */
export const TText = styled.div`
  color: #cd3e5c;
  text-align: center;
  font-family: "SUITE Variable";
  font-size: 40px;
  font-weight: 500;
  letter-spacing: -1.2px;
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
`;

/* 뒷면 설명 */
export const Description = styled.ul`
  width: 100%;
  margin: 0;
  padding-left: 16px;

  color: #fff;
  font-family: "SUITE Variable";
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.4px;

  li + li {
    margin-top: 10px;
  }
`;
