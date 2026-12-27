import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import * as D from "../styles/StyledProjectDetail";
import projects from "../data/projects.json";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [currentIndex, setCurrentIndex] = useState(0);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // URL의 id에 해당하는 프로젝트 찾기
  const project = projects.find((item) => String(item.id) === String(id));

  // 프로젝트가 변경되면 첫 번째 이미지부터 표시
  useEffect(() => {
    setCurrentIndex(0);
    window.scrollTo(0, 0);
  }, [id]);

  // 프로젝트 상세페이지 전체 배경을 흰색으로 설정
  useEffect(() => {
    const root = document.getElementById("root");

    const prevHtmlBackground = document.documentElement.style.backgroundColor;

    const prevBodyBackground = document.body.style.backgroundColor;

    const prevRootBackground = root?.style.backgroundColor;

    document.documentElement.style.backgroundColor = "#ffffff";
    document.body.style.backgroundColor = "#ffffff";

    if (root) {
      root.style.backgroundColor = "#ffffff";
    }

    return () => {
      document.documentElement.style.backgroundColor = prevHtmlBackground;

      document.body.style.backgroundColor = prevBodyBackground;

      if (root) {
        root.style.backgroundColor = prevRootBackground || "";
      }
    };
  }, []);

  // 뒤로가기
  const goBack = () => {
    if (location.state?.fromProjectList) {
      navigate(-1);
    } else {
      navigate("/project", { replace: true });
    }
  };

  // 존재하지 않는 프로젝트 ID 처리
  if (!project) {
    return (
      <D.Container>
        <D.Header>
          <D.BackButton type="button" onClick={goBack} aria-label="뒤로가기">
            <D.BackArrow />
          </D.BackButton>

          <D.HeaderTitle>프로젝트 상세</D.HeaderTitle>
        </D.Header>

        <D.Empty>존재하지 않는 프로젝트입니다.</D.Empty>
      </D.Container>
    );
  }

  // 프로젝트 이미지 개수
  const imageCount = Math.max(1, Number(project.imageCount) || 1);

  // 프로젝트 이미지 경로 생성
  const images = Array.from(
    { length: imageCount },
    (_, index) =>
      `${process.env.PUBLIC_URL}/projects/${project.id}/${project.id}_${index + 1}.webp`,
  );

  const events = Array.isArray(project.eventName)
    ? project.eventName
    : [project.eventName];

  // 팀원 정보
  const members = Array.isArray(project.members)
    ? project.members.join(", ")
    : project.members || "";

  // 이전 이미지
  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  // 다음 이미지
  const goNext = () => {
    setCurrentIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  // 스와이프 시작
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  // 스와이프 종료
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const distanceX = touchStartX.current - e.changedTouches[0].clientX;

    const distanceY = touchStartY.current - e.changedTouches[0].clientY;

    // 세로 스크롤과 가로 스와이프 구분
    if (Math.abs(distanceX) > 45 && Math.abs(distanceX) > Math.abs(distanceY)) {
      if (distanceX > 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <D.Container>
      {/* 상단 헤더 */}
      <D.Header>
        <D.BackButton type="button" onClick={goBack} aria-label="뒤로가기">
          <D.BackArrow />
        </D.BackButton>

        <D.HeaderTitle>프로젝트 상세</D.HeaderTitle>
      </D.Header>

      <D.Body>
        {/* 프로젝트 이미지 캐러셀 */}
        <D.Carousel
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchStartY.current = null;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
          }}
          tabIndex={0}
          aria-label="프로젝트 이미지 캐러셀"
        >
          <D.SlideTrack $index={currentIndex}>
            {images.map((image, index) => (
              <D.Slide
                key={image}
                $active={currentIndex === index}
                aria-hidden={currentIndex !== index}
              >
                <img
                  src={image}
                  alt={`${project.serviceName} 이미지 ${index + 1}`}
                  loading={index === currentIndex ? "eager" : "lazy"}
                  draggable={false}
                />
              </D.Slide>
            ))}
          </D.SlideTrack>

          {/* 이미지 번호 */}
          {imageCount > 1 && (
            <D.ImageCount>
              {currentIndex + 1}/{imageCount}
            </D.ImageCount>
          )}
        </D.Carousel>

        {/* 캐러셀 인디케이터 */}
        {imageCount > 1 && (
          <D.Indicators>
            {images.map((_, index) => (
              <D.Dot
                key={index}
                type="button"
                $active={currentIndex === index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`${index + 1}번째 이미지 보기`}
                aria-pressed={currentIndex === index}
              />
            ))}
          </D.Indicators>
        )}

        {/* 프로젝트 이름 */}
        <D.Name>{project.serviceName}</D.Name>

        {/* 프로젝트 태그 */}
        <D.Tags>
          <D.Tag>{project.generation}기</D.Tag>

          {events.map((event, index) => (
            <D.Tag key={index}>{event}</D.Tag>
          ))}

          {project.award === "O" && <D.Tag $award>수상작</D.Tag>}
        </D.Tags>

        {/* 팀 이름 및 팀원 */}
        {(project.teamName || members) && (
          <D.Team>
            {project.teamName && `Team ${project.teamName}`}

            {project.teamName && members && " | "}

            {members}
          </D.Team>
        )}

        {/* 서비스 소개 */}
        <D.Description>
          <D.DescriptionTitle>서비스 소개</D.DescriptionTitle>

          <D.DescriptionText>{project.description}</D.DescriptionText>
        </D.Description>
      </D.Body>
    </D.Container>
  );
};

export default ProjectDetail;
