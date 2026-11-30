import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as P from "../styles/StyledProject";

const Project = () => {
  return (
    <P.Container>
      <P.Body>
        <Nav />

        <P.Title>프로젝트</P.Title>
        <P.Category>
          <P.CItem style={{ cursor: "pointer" }}>전체</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>14기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>13기</P.CItem>
          <P.CItem style={{ cursor: "pointer" }}>12기</P.CItem>
        </P.Category>

        <P.Grid>
          <P.Card style={{ cursor: "pointer" }}>
            <P.Thumb></P.Thumb>
            <P.Info>
              <P.Name>HERIZON</P.Name>
              <P.Tag>
                <div id="tag">14기</div>
                <div id="tag">여기톤</div>
                <div id="tag">수상작</div>
              </P.Tag>
            </P.Info>
            <P.Detail>
              서비스 설명 서비스 설명 서비스 설명 서비스 설명 서비스 설명 서비스
              설명 서비스 설명 서비스 설명 서비스 설명
            </P.Detail>
          </P.Card>
        </P.Grid>

        <P.Page>
          <P.Num>1</P.Num>
          <P.Num>2</P.Num>
          <P.Num>3</P.Num>
          <P.Num>4</P.Num>
        </P.Page>
      </P.Body>
      <Footer />
    </P.Container>
  );
};

export default Project;
