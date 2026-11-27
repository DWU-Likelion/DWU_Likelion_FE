import React from "react";
import { useNavigate } from "react-router-dom";
import * as M from "../styles/StyledMain";

const Main = () => {
  const navigate = useNavigate();
  const goHome = () => {
    navigate("/");
  };
  const goAbout = () => {
    navigate("/About");
  };
  const goRecruit = () => {
    navigate("/Recruit");
  };
  const goProject = () => {
    navigate("/Project");
  };
  const goPeople = () => {
    navigate("/People");
  };

  return (
    <M.Container>
      <M.Body>
        <M.Nav>
          <M.Home style={{ cursor: "pointer" }} onClick={goHome}>
            <M.Logo>
              <img
                id="logo"
                src={`${process.env.PUBLIC_URL}/images/Logo.svg`}
                alt="logo"
              />
            </M.Logo>
            <M.Name>LIKELION DWU</M.Name>
            <M.ON>14th</M.ON>
          </M.Home>
          <M.IGroup>
            <M.Index style={{ cursor: "pointer" }} onClick={goAbout}>
              ABOUT
            </M.Index>
            <M.Sep />
            <M.Index style={{ cursor: "pointer" }} onClick={goRecruit}>
              RECRUIT
            </M.Index>
            <M.Sep />
            <M.Index style={{ cursor: "pointer" }} onClick={goProject}>
              PROJECT
            </M.Index>
            <M.Sep />
            <M.Index style={{ cursor: "pointer" }} onClick={goPeople}>
              PEOPLE
            </M.Index>
          </M.IGroup>
        </M.Nav>
      </M.Body>
      <M.Footer></M.Footer>
    </M.Container>
  );
};

export default Main;
