import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as M from "../styles/StyledMain";
import Tracks from "../components/Track";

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
          <M.Down>
            <img
              id="down"
              src={`${process.env.PUBLIC_URL}/images/down.svg`}
              alt="down"
            />
            <div id="detail">아래로 스크롤 해보세요!</div>
          </M.Down>

          <M.Pt2>
            <M.Text>
              <div id="name">
                동덕여자대학교
                <br />
                멋쟁이사자처럼
              </div>
              <div id="detail">
                안녕하세요, 동덕여자대학교 멋쟁이사자처럼입니다. <br />
                멋쟁이사자처럼은 전국 80개 대학이 함께하는 국내 최대 규모의 IT
                창업 동아리입니다.
                <br />
                동덕여자대학교 멋쟁이사자처럼에서는 PM 및 디자이너, 그리고
                개발자가 함께 기술적 성장을 이뤄나가고 있으며, 두 학기의 활동
                기간 동안 세션 및 스터디, 아이디어톤, 연합 해커톤, 사이드
                프로젝트 등 다양한 개발 프로젝트를 경험할 수 있습니다.
              </div>
            </M.Text>
            <M.Photos>
              <M.P1>
                <img
                  id="photo1"
                  src={`${process.env.PUBLIC_URL}/images/photo1.jpg`}
                  alt="photo1"
                />
              </M.P1>
              <M.P2>
                <img
                  id="photo2"
                  src={`${process.env.PUBLIC_URL}/images/photo2.jpg`}
                  alt="photo2"
                />
              </M.P2>
            </M.Photos>
          </M.Pt2>
        </M.Intro>

        <Tracks title="TRACKS" />

        <M.Activities>
          <M.Title>ACTIVITIES</M.Title>
          <M.ADet>
            <M.ACate>
              <M.AButton style={{cursor: "pointer"}}>
                <div>OT</div>
                <div>></div>
              </M.AButton>
              <M.AButton style={{cursor: "pointer"}}>
                <div>정기 세션</div>
                <div>></div>
              </M.AButton>
              <M.AButton style={{cursor: "pointer"}}>
                <div>MT</div>
                <div>></div>
              </M.AButton>
              <M.AButton style={{cursor: "pointer"}}>
                <div>아이디어톤</div>
                <div>></div>
              </M.AButton>
              <M.AButton style={{cursor: "pointer"}}>
                <div>연합 해커톤</div>
                <div>></div>
              </M.AButton>
              <M.AButton style={{cursor: "pointer"}}>
                <div>중앙 해커톤</div>
                <div>></div>
              </M.AButton>
            </M.ACate>
            <M.ACard>
              <M.AImg></M.AImg>
              <M.AText>
                <M.ATop>
                  <div id="title">동덕 멋사 OT</div>
                  <div id="month">3월</div>
                </M.ATop>
                <M.ABottom>각 파트의 역할에 대해 배우고, 기초 단계부터 학습하기 위해 파트별로 주 1-2회 정기 세션을 진행합니다. </M.ABottom>
              </M.AText>
            </M.ACard>
          </M.ADet>
        </M.Activities>

        <M.Projects>
          <M.Title>PROJECTS</M.Title>
          <M.PCards>
            <M.Proj style={{cursor: "pointer"}}></M.Proj>
          </M.PCards>
        </M.Projects>
      </M.Body>
      <Footer />
    </M.Container>
  );
};

export default Main;
