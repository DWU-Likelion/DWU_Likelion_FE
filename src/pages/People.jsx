import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as P from "../styles/StyledPeople";

const People = () => {
  return (
    <P.Container>
      <P.Body>
        <Nav />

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
      <Footer />
    </P.Container>
  );
};

export default People;
