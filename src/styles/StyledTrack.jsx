import { styled } from "styled-components";

export const Tracks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  justify-content: center;
  height: 982px;
  width: 100%;
  background: rgba(252, 208, 220, 0.3);
  margin-bottom: 160px;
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

export const Comp = styled.div`
  margin-top: 80px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 50px;

  width: 1160px;
  max-width: 100%;
`;

export const TCard = styled.div`
  flex: ${({ $active }) => ($active ? 2.4 : 1)};
  min-width: 0;
  height: 420px;
  box-sizing: border-box;

  border-radius: 100px;
  background: rgba(235, 166, 185, 0.5);
  padding: 50px 40px;

  position: relative;
  overflow: hidden;
  cursor: pointer;

  transition: flex 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
`;

export const TText = styled.div`
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;

  position: relative;
  z-index: 1;

  #title {
    color: ${({ $active }) => ($active ? "#cd3e5c" : "#fff")};
    font-family: "neurimbo Gothic";
    font-size: 30px;
    font-weight: 400;
    line-height: 30px;
    letter-spacing: -1.5px;

    transition: color 0.3s ease;
  }

  #detail {
    align-self: stretch;
    color: #777;
    font-family: "SUITE Variable";
    font-size: 18px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: -0.54px;
  }
`;

export const Description = styled.div`
  position: absolute;
  left: 40px;
  bottom: 65px;
  width: 52%;
  z-index: 1;

  color: #fff;
  font-family: "SUITE Variable";
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.4px;

  opacity: ${({ $active }) => ($active ? 1 : 0)};

  transform: ${({ $active }) =>
    $active ? "translateY(0)" : "translateY(10px)"};

  transition:
    opacity 0.2s ease,
    transform 0.3s ease;

  transition-delay: ${({ $active }) => ($active ? "0.25s" : "0s")};

  pointer-events: none;
`;

export const TImg = styled.div`
  position: absolute;
  margin-top: 54px;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: flex-end;

  img {
    position: absolute;
  }

  #pm {
    right: -10px;
    bottom: -7px;
    width: 199.65px;
    height: 220px;
    aspect-ratio: 49/54;
  }

  #fe {
    right: -12px;
    bottom: -1px;
    width: 229px;
    height: 220px;
    aspect-ratio: 51/49;
  }

  #be {
    right: -0px;
    bottom: -6px;
    width: 206.18px;
    height: 215.949px;
    aspect-ratio: 190/199;
  }
`;
