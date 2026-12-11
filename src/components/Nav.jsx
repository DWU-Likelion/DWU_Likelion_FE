import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import * as N from "../styles/StyledNav";

const Nav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    navigate("/");
  };
  const goRecruit = () => {
    navigate("/recruit");
  };
  const goProject = () => {
    navigate("/project");
  };
  const goPeople = () => {
    navigate("/people");
  };

  return (
    <N.Nav>
      <N.Home>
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
        <N.Index $isActive={location.pathname === "/"} onClick={goHome}>
          ABOUT
        </N.Index>

        <N.Sep />

        <N.Index
          $isActive={location.pathname === "/recruit"}
          onClick={goRecruit}
        >
          RECRUIT
        </N.Index>

        <N.Sep />

        <N.Index
          $isActive={location.pathname === "/project"}
          onClick={goProject}
        >
          PROJECT
        </N.Index>

        <N.Sep />

        <N.Index $isActive={location.pathname === "/people"} onClick={goPeople}>
          PEOPLE
        </N.Index>
      </N.IGroup>
    </N.Nav>
  );
};

export default Nav;
