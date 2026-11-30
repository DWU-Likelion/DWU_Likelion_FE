import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as M from "../styles/StyledMain";

const Main = () => {
  return (
    <M.Container>
      <M.Body>
        <Nav />

        <M.Intro>
          <M.C1 />
          <M.C2 />
          <M.Ment1>당신의 상상,</M.Ment1>
          <M.Ment2>세상 밖으로</M.Ment2>
          <M.Lion>
            <img
              id="lion"
              src={`${process.env.PUBLIC_URL}/images/lion.png`}
              alt="lion"
            />
          </M.Lion>
        </M.Intro>
      </M.Body>
      <Footer />
    </M.Container>
  );
};

export default Main;
