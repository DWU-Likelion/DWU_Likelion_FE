import React from "react";
import * as M from "../styles/StyledModal";

const Modal = ({ onClose }) => {
  return (
    <M.Container onClick={onClose}>
      <img
        id="prev"
        src={`${process.env.PUBLIC_URL}/images/prev.svg`}
        alt="prev"
        style={{ cursor: "pointer" }}
      />

      <M.Body onClick={(e) => e.stopPropagation()}>
        <M.Photo>
          <img src="" alt="" />
          <M.Pagenation>
            <div id="prev" style={{ cursor: "pointer" }}>
              {"<"}
            </div>
            <div id="current">1</div>
            <div id="total">/8</div>
            <div id="next" style={{ cursor: "pointer" }}>
              {">"}
            </div>
          </M.Pagenation>
        </M.Photo>

        <M.Text>
          <M.Team>
            <M.Up>
              <M.Title>HERIZON</M.Title>
              <M.Tag></M.Tag>
            </M.Up>
            <M.Down>
              Team HAVEN | 김다현, 유수현, 이윤서, 최지우, 하희서, 황선영
            </M.Down>
          </M.Team>

          <M.Service>
            <div id="title">서비스 소개</div>
            <div id="detail">서비스 소개 내용</div>
          </M.Service>
        </M.Text>
      </M.Body>

      <img
        id="next"
        src={`${process.env.PUBLIC_URL}/images/next.svg`}
        alt="next"
        style={{ cursor: "pointer" }}
      />
    </M.Container>
  );
};

export default Modal;
