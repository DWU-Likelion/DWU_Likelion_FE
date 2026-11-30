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
  height: ${vw(1814)};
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