import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import activities from "../data/activities.json";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as M from "../styles/StyledMain";
import Tracks from "../components/Track";
import projects from "../data/projects.json";

const Main = () => {
  const navigate = useNavigate();

  // ACTIVITIES 상태 관리
  const [selectedActivity, setSelectedActivity] = useState(1);

  const currentActivity = activities.find(
    (activity) => activity.id === selectedActivity,
  );

  const activityLabels = {
    1: "OT",
    2: "정기 세션",
    3: "연합 세션",
    4: "MT",
    5: "아이디어톤",
    6: "연합 해커톤",
    7: "중앙 해커톤",
  };

  // 모바일 ACTIVITIES 캐러셀
  const changeActivity = (direction) => {
    if (activities.length === 0) return;

    setSelectedActivity((prev) => {
      const currentIndex = activities.findIndex(
        (activity) => activity.id === prev,
      );

      const nextIndex =
        (currentIndex + direction + activities.length) %
        activities.length;

      return activities[nextIndex].id;
    });
  };

  // PROJECTS 데이터
  const featuredIds = [3, 12, 15, 19, 20];

  const featuredProjects = featuredIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  // PC 무한 슬라이드용 데이터
  const slideProjects = [
    ...featuredProjects,
    ...featuredProjects,
  ];

  // 모바일 PROJECTS 캐러셀 상태 관리
  const [currentProject, setCurrentProject] = useState(0);
  const [isProjectPaused, setIsProjectPaused] = useState(false);

  const projectCount = featuredProjects.length;

  // 모바일에서 3초마다 프로젝트 자동 전환
  useEffect(() => {
    if (projectCount <= 1 || isProjectPaused) return;

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let timer;

    const startCarousel = () => {
      clearInterval(timer);

      if (mediaQuery.matches && !motionQuery.matches) {
        timer = setInterval(() => {
          setCurrentProject(
            (prev) => (prev + 1) % projectCount,
          );
        }, 3000);
      }
    };

    startCarousel();

    mediaQuery.addEventListener("change", startCarousel);
    motionQuery.addEventListener("change", startCarousel);

    return () => {
      clearInterval(timer);

      mediaQuery.removeEventListener("change", startCarousel);
      motionQuery.removeEventListener("change", startCarousel);
    };
  }, [projectCount, currentProject, isProjectPaused]);

  const goProject = () => {
    navigate("/project");
  };

  return (
    <M.Container>
      <M.Body>
        <Nav />

        {/* INTRO */}
        <M.Intro>
          <M.C1 />
          <M.C2 />

          <M.Ment1>당신의 상상,</M.Ment1>
          <M.Ment2>세상 밖으로</M.Ment2>

          <M.Lion>
            <img
              id="lion"
              src={`${process.env.PUBLIC_URL}/images/lion.webp`}
              alt="lion"
            />
          </M.Lion>

          <M.Down>
            <img
              id="down"
              src={`${process.env.PUBLIC_URL}/images/down.svg`}
              alt="down"
            />

            <div id="detail">
              아래로 스크롤 해보세요!
            </div>
          </M.Down>

          {/* 동아리 소개 */}
          <M.Pt2>
            <M.Text>
              <div id="name">
                동덕여자대학교
                <br />
                멋쟁이사자처럼
              </div>

              <div id="detail">
                안녕하세요, 동덕여자대학교 멋쟁이사자처럼입니다.
                <br />
                멋쟁이사자처럼은 전국 80개 대학이 함께하는
                국내 최대 규모의 IT 창업 동아리입니다.
                <br />
                동덕여자대학교 멋쟁이사자처럼에서는 PM 및
                디자이너, 그리고 개발자가 함께 기술적 성장을
                이뤄나가고 있으며, 두 학기의 활동 기간 동안
                세션 및 스터디, 아이디어톤, 연합 해커톤,
                사이드 프로젝트 등 다양한 개발 프로젝트를
                경험할 수 있습니다.
              </div>
            </M.Text>

            <M.Photos>
              <M.P1>
                <img
                  id="photo1"
                  src={`${process.env.PUBLIC_URL}/images/photo1.webp`}
                  alt="photo1"
                />
              </M.P1>

              <M.P2>
                <img
                  id="photo2"
                  src={`${process.env.PUBLIC_URL}/images/photo2.webp`}
                  alt="photo2"
                />
              </M.P2>
            </M.Photos>
          </M.Pt2>
        </M.Intro>

        {/* TRACKS */}
        <Tracks title="TRACKS" />

        {/* ACTIVITIES */}
        <M.Activities>
          <M.Title>ACTIVITIES</M.Title>

          <M.ADet>
            {/* PC 전용 활동 선택 버튼 */}
            <M.ACate>
              {activities.map((activity) => (
                <M.AButton
                  key={activity.id}
                  type="button"
                  $active={selectedActivity === activity.id}
                  onClick={() =>
                    setSelectedActivity(activity.id)
                  }
                  aria-pressed={
                    selectedActivity === activity.id
                  }
                >
                  <div>{activityLabels[activity.id]}</div>
                  <div>{">"}</div>
                </M.AButton>
              ))}
            </M.ACate>

            {/* 모바일 전용 활동 캐러셀 */}
            <M.AMobileNav>
              <M.AArrow
                type="button"
                onClick={() => changeActivity(-1)}
                aria-label="이전 활동"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M15 5L8 12L15 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </M.AArrow>

              <M.AMobileLabel aria-live="polite">
                {activityLabels[selectedActivity]}
              </M.AMobileLabel>

              <M.AArrow
                type="button"
                onClick={() => changeActivity(1)}
                aria-label="다음 활동"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 5L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </M.AArrow>
            </M.AMobileNav>

            {/* 선택된 활동 이미지 및 설명 */}
            {currentActivity && (
              <M.ACard key={currentActivity.id}>
                <M.AImg>
                  <img
                    src={`${process.env.PUBLIC_URL}/images/act${currentActivity.id}.webp`}
                    alt={currentActivity.activityName}
                  />
                </M.AImg>

                <M.AText>
                  <M.ATop>
                    <div id="title">
                      {currentActivity.activityName}
                    </div>

                    <div id="month">
                      {currentActivity.date}
                    </div>
                  </M.ATop>

                  <M.ABottom>
                    {currentActivity.detail}
                  </M.ABottom>
                </M.AText>
              </M.ACard>
            )}
          </M.ADet>
        </M.Activities>

        {/* PROJECTS */}
        <M.Projects>
          <M.Title>PROJECTS</M.Title>

          {/* PC 전용 무한 슬라이드 */}
          <M.PCards>
            <M.PTrack>
              {slideProjects.map((project, index) => (
                <M.Proj
                  key={`${project.id}-${index}`}
                  aria-hidden={index >= projectCount}
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/projects/${project.id}/${project.id}_1.webp`}
                    alt={project.serviceName}
                  />
                </M.Proj>
              ))}
            </M.PTrack>
          </M.PCards>

          {/* 모바일 전용 자동 캐러셀 */}
          {featuredProjects.length > 0 && (
            <M.MobileProjects>
              <M.MobileProjectFrame>
                {featuredProjects.map((project, index) => (
                  <M.MobileProj
                    key={project.id}
                    $active={currentProject === index}
                    aria-hidden={currentProject !== index}
                  >
                    <img
                      src={`${process.env.PUBLIC_URL}/projects/${project.id}/${project.id}_1.webp`}
                      alt={project.serviceName}
                    />
                  </M.MobileProj>
                ))}
              </M.MobileProjectFrame>

              {/* 모바일 캐러셀 인디케이터 */}
              <M.PDots>
                {featuredProjects.map((project, index) => (
                  <M.PDot
                    key={project.id}
                    type="button"
                    $active={currentProject === index}
                    onClick={() => setCurrentProject(index)}
                    aria-label={`${index + 1}번째 프로젝트 보기`}
                    aria-pressed={currentProject === index}
                  />
                ))}

                <M.PPause
                  type="button"
                  onClick={() =>
                    setIsProjectPaused((prev) => !prev)
                  }
                  aria-label={
                    isProjectPaused
                      ? "자동 전환 재생"
                      : "자동 전환 일시정지"
                  }
                >
                  {isProjectPaused ? "▶" : "Ⅱ"}
                </M.PPause>
              </M.PDots>
            </M.MobileProjects>
          )}

          <M.PBut type="button" onClick={goProject}>
            프로젝트 전체 보기 >
          </M.PBut>
        </M.Projects>
      </M.Body>

      <Footer />
    </M.Container>
  );
};

export default Main;