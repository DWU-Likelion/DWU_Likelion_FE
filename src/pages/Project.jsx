import React, { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Modal from "./Modal";
import * as P from "../styles/StyledProject";
import projects from "../data/projects.json";

const Project = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selected, setSelected] = useState("전체");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 9;

  const categories = ["전체", "아이디어톤", "여기톤", "중앙해커톤", "기타"];

  const mainEvents = ["아이디어톤", "여기톤", "중앙해커톤"];

  // 카테고리별 프로젝트 필터링
  const filteredProjects = projects.filter((project) => {
    if (selected === "전체") {
      return true;
    }

    if (selected === "기타") {
      return !mainEvents.some((event) => project.eventName.includes(event));
    }

    return project.eventName.includes(selected);
  });

  // 전체 페이지 수 계산
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);

  // 현재 페이지에 표시할 프로젝트
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentProjects = filteredProjects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  // 카테고리 변경 시 첫 페이지로 이동
  const handleCategoryChange = (category) => {
    setSelected(category);
    setCurrentPage(1);
  };

  // 페이지 변경
  const handlePageChange = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <P.Container>
      <P.Body>
        <Nav />

        <P.Title>프로젝트</P.Title>

        <P.Category>
          {categories.map((category) => (
            <P.CItem
              key={category}
              $active={selected === category}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </P.CItem>
          ))}
        </P.Category>

        <P.Grid>
          {currentProjects.map((project) => (
            <P.Card
              key={project.id}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedProject(project)}
            >
              <P.Thumb>
                <P.Thumb>
                  <img
                    src={`/projects/${project.id}/${project.id}_1.jpg`}
                    alt={`${project.serviceName} 썸네일`}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;

                      if (!img.src.endsWith(".png")) {
                        img.src = `/projects/${project.id}/${project.id}_1.png`;
                      } else if (!img.src.endsWith(".jpeg")) {
                        img.src = `/projects/${project.id}/${project.id}_1.jpeg`;
                      }
                    }}
                  />
                </P.Thumb>
              </P.Thumb>

              <P.Info>
                <P.Name>{project.serviceName}</P.Name>

                <P.Tag>
                  <div id="tag">{project.generation}기</div>

                  {(Array.isArray(project.eventName)
                    ? project.eventName
                    : [project.eventName]
                  ).map((event, index) => (
                    <div id="tag" key={index}>
                      {event}
                    </div>
                  ))}

                  {project.award === "O" && (
                    <div id="tag" className="award">
                      수상작
                    </div>
                  )}
                </P.Tag>
              </P.Info>

              <P.Detail>{project.description}</P.Detail>
            </P.Card>
          ))}
        </P.Grid>

        {totalPages > 0 && (
          <P.Page>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <P.Num
                  key={page}
                  $active={currentPage === page}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </P.Num>
              ),
            )}
          </P.Page>
        )}
      </P.Body>

      <Footer />

      {selectedProject && (
        <Modal
          key={selectedProject.id}
          project={selectedProject}
          projects={projects}
          onChangeProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </P.Container>
  );
};

export default Project;
