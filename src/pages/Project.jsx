import React from "react";
import { useNavigate } from "react-router-dom";
import * as P from "../styles/StyledProject";

const Project = () => {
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
    <P.Container>
      <P.Body>
        <P.Nav>
          <P.Home style={{ cursor: "pointer" }} onClick={goHome}>
            <P.Logo>
              <img
                id="logo"
                src={`${process.env.PUBLIC_URL}/images/Logo.svg`}
                alt="logo"
              />
            </P.Logo>
            <P.Name>LIKELION DWU</P.Name>
            <P.ON>14th</P.ON>
          </P.Home>
          <P.IGroup>
            <P.Index style={{ cursor: "pointer" }} onClick={goAbout}>
              ABOUT
            </P.Index>
            <P.Sep />
            <P.Index style={{ cursor: "pointer" }} onClick={goRecruit}>
              RECRUIT
            </P.Index>
            <P.Sep />
            <P.Index style={{ cursor: "pointer" }} onClick={goProject}>
              PROJECT
            </P.Index>
            <P.Sep />
            <P.Index style={{ cursor: "pointer" }} onClick={goPeople}>
              PEOPLE
            </P.Index>
          </P.IGroup>
        </P.Nav>

        <P.Title>프로젝트</P.Title>
        <P.Category>
          <P.CItem style={{ cursor: "pointer" }}>전체</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>14기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>13기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>12기</P.CItem>
        </P.Category>

        <P.Grid>
          <P.Card></P.Card>
        </P.Grid>

        <P.Page>
          <P.Num>1</P.Num>
          <P.Num>2</P.Num>
          <P.Num>3</P.Num>
          <P.Num>4</P.Num>
        </P.Page>
      </P.Body>
      <P.Footer></P.Footer>
    </P.Container>
  );
};

export default Project;
