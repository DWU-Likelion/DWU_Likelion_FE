import React from "react";
import { useNavigate } from "react-router-dom";
import * as N from "../styles/StyledNav";

const Nav = () => {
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
    <N.Nav>
      <N.Home style={{ cursor: "pointer" }} onClick={goHome}>
        <N.Logo>
          <img
            id="logo"
            src={`${process.env.PUBLIC_URL}/images/Logo.svg`}
            alt="logo"
          />
        </N.Logo>
        <N.Name>LIKELION DWU</N.Name>
        <N.ON>14th</N.ON>
      </N.Home>

      <N.IGroup>
        <N.Index style={{ cursor: "pointer" }} onClick={goAbout}>
          ABOUT
        </N.Index>
        <N.Sep />
        <N.Index style={{ cursor: "pointer" }} onClick={goRecruit}>
          RECRUIT
        </N.Index>
        <N.Sep />
        <N.Index style={{ cursor: "pointer" }} onClick={goProject}>
          PROJECT
        </N.Index>
        <N.Sep />
        <N.Index style={{ cursor: "pointer" }} onClick={goPeople}>
          PEOPLE
        </N.Index>
      </N.IGroup>
    </N.Nav>
  );
};

export default Nav;
