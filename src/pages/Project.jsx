import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Modal from "./Modal";
import * as P from "../styles/StyledProject";
import projects from "../data/projects.json";

const Project = () => {
  const navigate = useNavigate();

  // 프로젝트 클릭 시 화면 크기에 따라 다르게 동작
  const handleProjectClick = (project) => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isMobile) {
      // 모바일: 프로젝트 상세 페이지로 이동
      navigate(`/project/${project.id}`, {
        state: { fromProjectList: true },
      });
    } else {
      // PC: 기존 프로젝트 모달 열기
      setSelectedProject(project);
    }
  };

  const [selectedProject, setSelectedProject] = useState(null);
  const [selected, setSelected] = useState("전체");
  const [currentPage, setCurrentPage] = useState(1);

  // 모바일 드롭다운 상태
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const ITEMS_PER_PAGE = 9;

  const categories = ["전체", "아이디어톤", "여기톤", "중앙해커톤", "기타"];

  const mainEvents = ["아이디어톤", "여기톤", "중앙해커톤"];

  // 카테고리별 프로젝트 필터링
  const filteredProjects = projects.filter((project) => {
    const events = Array.isArray(project.eventName)
      ? project.eventName
      : [project.eventName];

    if (selected === "전체") {
      return true;
    }

    if (selected === "기타") {
      return !events.some((event) =>
        mainEvents.some((mainEvent) => event.includes(mainEvent)),
      );
    }

    return events.some((event) => event.includes(selected));
  });

  // 전체 페이지 수
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentProjects = filteredProjects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  // 카테고리 변경
  const handleCategoryChange = (category) => {
    setSelected(category);
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  // 페이지 변경
  const handlePageChange = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  // PC 화면으로 전환되면 드롭다운 닫기
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleResize = (e) => {
      if (!e.matches) {
        setIsDropdownOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <P.Container>
      <P.Body>
        <Nav />

        <P.Title>프로젝트</P.Title>

        {/* PC 카테고리 */}
        <P.Category>
          {categories.map((category) => (
            <P.CItem
              key={category}
              $active={selected === category}
              onClick={() => handleCategoryChange(category)}
              type="button"
              aria-pressed={selected === category}
            >
              {category}
            </P.CItem>
          ))}
        </P.Category>

        {/* 모바일 카테고리 드롭다운 */}
        <P.MobileCategory>
          <P.Dropdown ref={dropdownRef}>
            <P.DropdownButton
              type="button"
              $isOpen={isDropdownOpen}
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-controls="project-category-list"
            >
              {selected}

              <P.DropdownArrow $isOpen={isDropdownOpen} />
            </P.DropdownButton>

            <P.DropdownList
              id="project-category-list"
              $isOpen={isDropdownOpen}
              aria-hidden={!isDropdownOpen}
            >
              {categories.map((category) => (
                <P.DropdownItem
                  key={category}
                  type="button"
                  $active={selected === category}
                  onClick={() => handleCategoryChange(category)}
                  tabIndex={isDropdownOpen ? 0 : -1}
                  aria-pressed={selected === category}
                >
                  {category}
                </P.DropdownItem>
              ))}
            </P.DropdownList>
          </P.Dropdown>
        </P.MobileCategory>

        {/* 프로젝트 목록 */}
        <P.Grid>
          {currentProjects.map((project) => (
            <P.Card
              key={project.id}
              onClick={() => handleProjectClick(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleProjectClick(project);
                }
              }}
            >
              <P.Thumb>
                <img
                  src={`${process.env.PUBLIC_URL}/projects/${project.id}/${project.id}_1.webp`}
                  alt={`${project.serviceName} 썸네일`}
                  loading="lazy"
                />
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

        {/* 페이지네이션 */}
        {totalPages > 0 && (
          <P.Page>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <P.Num
                  key={page}
                  type="button"
                  $active={currentPage === page}
                  onClick={() => handlePageChange(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </P.Num>
              ),
            )}
          </P.Page>
        )}
      </P.Body>

      <Footer />

      {/* 프로젝트 상세 모달 */}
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
