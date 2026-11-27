import React from "react";
import { useNavigate } from "react-router-dom";
import * as P from "../styles/StyledPeople";

const People = () => {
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

        <P.Title>운영진 소개</P.Title>
        <P.Category>
          <P.CItem style={{ cursor: "pointer" }}>전체</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>14기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>13기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>12기</P.CItem>
        </P.Category>

        <P.Class>
          <P.CNum>14기</P.CNum>
          <P.Grid>
            <P.Card>
              <P.Text>
                <P.NM>김하희</P.NM>
                <P.Position>14기 대표 • FE 파트장</P.Position>
              </P.Text>
              <P.Icon></P.Icon>
            </P.Card>
          </P.Grid>
        </P.Class>
      </P.Body>
      <P.Footer></P.Footer>
    </P.Container>
  );
};

export default People;
