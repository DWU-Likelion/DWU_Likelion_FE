import { styled } from "styled-components";

const BASE_WIDTH = 1440;

const vw = (px) => `${(px / BASE_WIDTH) * 100}vw`;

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

// export const Intro = styled.div`
//   position: relative;
//   display: flex;
//   flex-direction: column;
//   width: 100%;
//   height: 1814px;
//   flex-shrink: 0;
//   overflow: hidden;
//   isolation: isolate;
// `;

// export const C1 = styled.div`
//   position: absolute;
//   top: 140px;
//   right: 0;

//   width: 634.837px;
//   height: 634.837px;
//   border-radius: 634.837px;
//   background: radial-gradient(50% 50% at 50% 50%, #eba6b9 0%, #fff 100%);
//   filter: blur(48.83363723754883px);
//   z-index: 1;
// `;

// export const C2 = styled.div`
//   position: absolute;
//   top: 724px;

//   width: 1045.777px;
//   height: 1045.777px;
//   border-radius: 1045.777px;
//   background: radial-gradient(50% 50% at 50% 50%, #eba6b9 0%, #fff 100%);
//   filter: blur(48.83363723754883px);
//   z-index: 1;
// `;

// export const Ment1 = styled.div`
//   position: absolute;
//   top: 186px;
//   left: -20px;

//   color: #3a3a3a;
//   font-family: "neurimbo Gothic";
//   font-size: 150px;
//   font-style: normal;
//   font-weight: 400;
//   line-height: normal;
//   z-index: 2;
// `;

// export const Ment2 = styled.div`
//   position: absolute;
//   top: 334px;
//   right: -20px;

//   color: #3a3a3a;
//   font-family: "neurimbo Gothic";
//   font-size: 150px;
//   font-style: normal;
//   font-weight: 400;
//   line-height: normal;
//   z-index: 2;
// `;

// export const Lion = styled.div`
//   position: absolute;
//   top: 300px;
//   left: 50%;
//   transform: translate(-50%, -50%);

//   z-index: 3;
//   width: 100%;
//   align-items: center;
//   justify-content: center;
//   display: flex;

//   img {
//     width: 608px;
//     height: 405px;
//     aspect-ratio: 605/403;
//   }
// `;

export const Intro = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-shrink: 0;
  overflow: hidden;
  isolation: isolate;
`;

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
`;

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
`;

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
    aspect-ratio: 605/403;
  }
`;

export const Down = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;

  position: relative;
  width: 100%;
  z-index: 3;
  margin-top: ${vw(554)};

  img {
    width: 70px;
    height: 70px;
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
`;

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
    line-height: 40px; /* 160% */
    letter-spacing: -1.25px;
    width: 765px;
  }
`;

export const Photos = styled.div`
  position: relative;
  width: ${vw(670)};
  height: ${vw(600)};
  flex-shrink: 0;
`;

export const P1 = styled.div`
  position: absolute;
  right: ${vw(200)};
  top: 0;
  z-index: 4;

  width: ${vw(450)};
  height: ${vw(450)};
  aspect-ratio: 1/1;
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
`;

export const P2 = styled.div`
  position: absolute;
  right: 0;
  top: ${vw(280)};
  z-index: 5;

  width: ${vw(315)};
  height: ${vw(315)};
  aspect-ratio: 1/1;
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
`;

export const Tracks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
`;
