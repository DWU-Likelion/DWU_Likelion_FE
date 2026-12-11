import React from "react";
import * as T from "../styles/StyledTrack";

const Track = ({ title }) => {
  return (
    <T.Tracks>
      <T.Title>{title}</T.Title>
      <T.Comp>
        <T.TCard>
          <T.TText>
            <div id="title">PM & DESIGNER</div>
            <div id="detail">기획/디자인</div>
          </T.TText>
          <T.TImg>
            <img
              id="pm"
              src={`${process.env.PUBLIC_URL}/images/pm.svg`}
              alt="pm"
            />
          </T.TImg>
        </T.TCard>
        <T.TCard>
          <T.TText>
            <div id="title">FRONT-END DEVELOPER</div>
            <div id="detail">프론트엔드 개발</div>
          </T.TText>
          <T.TImg>
            <img
              id="fe"
              src={`${process.env.PUBLIC_URL}/images/fe.svg`}
              alt="fe"
            />
          </T.TImg>
        </T.TCard>
        <T.TCard>
          <T.TText>
            <div id="title">BACK-END DEVELOPER</div>
            <div id="detail">백엔드 개발</div>
          </T.TText>
          <T.TImg>
            <img
              id="be"
              src={`${process.env.PUBLIC_URL}/images/be.svg`}
              alt="be"
            />
          </T.TImg>
        </T.TCard>
      </T.Comp>
    </T.Tracks>
  );
};

export default Track;
