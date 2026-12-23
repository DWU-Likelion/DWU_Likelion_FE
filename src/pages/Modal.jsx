import React, { useState } from "react";
import * as M from "../styles/StyledModal";

const Modal = ({ project, projects, onChangeProject, onClose }) => {
  const [currentImage, setCurrentImage] = useState(1);

  const totalImages = project.imageCount;
  const imageFormat = project.imageFormat || "jpg";

  const publicUrl = process.env.PUBLIC_URL || "";

  // 이전, 다음 프로젝트 찾기
  const prevProject = projects.find((item) => item.id === project.id - 1);

  const nextProject = projects.find((item) => item.id === project.id + 1);

  // 이전 프로젝트 이동
  const handlePrevProject = (e) => {
    e.stopPropagation();

    if (prevProject) {
      onChangeProject(prevProject);
    }
  };

  // 다음 프로젝트 이동
  const handleNextProject = (e) => {
    e.stopPropagation();

    if (nextProject) {
      onChangeProject(nextProject);
    }
  };

  // 이전 IR 이미지
  const handlePrevImage = () => {
    setCurrentImage((prev) => Math.max(1, prev - 1));
  };

  // 다음 IR 이미지
  const handleNextImage = () => {
    setCurrentImage((prev) => Math.min(totalImages, prev + 1));
  };

  // eventName 배열 및 문자열 대응
  const events = Array.isArray(project.eventName)
    ? project.eventName
    : [project.eventName];

  return (
    <M.Container onClick={onClose}>
      <img
        id="prev"
        src={`${publicUrl}/images/prev.svg`}
        alt="이전 프로젝트"
        onClick={handlePrevProject}
        style={{
          cursor: prevProject ? "pointer" : "default",
          opacity: prevProject ? 1 : 0.3,
        }}
      />

      <M.Body onClick={(e) => e.stopPropagation()}>
        <M.Photo>
          {totalImages > 0 && (
            <img
              key={`${project.id}-${currentImage}`}
              src={`${publicUrl}/projects/${project.id}/${project.id}_${currentImage}.${imageFormat}`}
              alt={`${project.serviceName} IR 자료 ${currentImage}페이지`}
              onError={(e) => {
                const img = e.currentTarget;
                const fallbackFormat = imageFormat === "jpg" ? "png" : "jpg";

                if (!img.dataset.fallback) {
                  img.dataset.fallback = "true";
                  img.src = `${publicUrl}/projects/${project.id}/${project.id}_${currentImage}.${fallbackFormat}`;
                }
              }}
            />
          )}

          <M.Pagenation>
            <div
              id="prev"
              onClick={handlePrevImage}
              style={{
                cursor: currentImage > 1 ? "pointer" : "default",
                opacity: currentImage > 1 ? 1 : 0.3,
              }}
            >
              {"<"}
            </div>

            <div id="current">{totalImages > 0 ? currentImage : 0}</div>

            <div id="total">/{totalImages}</div>

            <div
              id="next"
              onClick={handleNextImage}
              style={{
                cursor: currentImage < totalImages ? "pointer" : "default",
                opacity: currentImage < totalImages ? 1 : 0.3,
              }}
            >
              {">"}
            </div>
          </M.Pagenation>
        </M.Photo>

        <M.Text>
          <M.Team>
            <M.Up>
              <M.Title>{project.serviceName}</M.Title>

              <M.Tag>
                <div id="tag">{project.generation}기</div>

                {events.map((event, index) => (
                  <div id="tag" key={index}>
                    {event}
                  </div>
                ))}

                {project.award === "O" && (
                  <div id="tag" className="award">
                    수상작
                  </div>
                )}
              </M.Tag>
            </M.Up>

            <M.Down>
              {project.teamName} | {project.members.join(", ")}
            </M.Down>
          </M.Team>

          <M.Service>
            <div id="title">서비스 소개</div>
            <div id="detail">{project.description}</div>
          </M.Service>
        </M.Text>
      </M.Body>

      <img
        id="next"
        src={`${publicUrl}/images/next.svg`}
        alt="다음 프로젝트"
        onClick={handleNextProject}
        style={{
          cursor: nextProject ? "pointer" : "default",
          opacity: nextProject ? 1 : 0.3,
        }}
      />
    </M.Container>
  );
};

export default Modal;
