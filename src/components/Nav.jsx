import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import * as N from "../styles/StyledNav";

const Nav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: "ABOUT", path: "/" },
    { name: "RECRUIT", path: "/recruit" },
    { name: "PROJECT", path: "/project" },
    { name: "PEOPLE", path: "/people" },
  ];

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const goPage = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  // 페이지 이동 시 메뉴 닫기
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // 모바일 메뉴가 열려 있을 때 배경 스크롤 방지
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // PC 화면으로 전환되면 모바일 메뉴 닫기
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleResize = (e) => {
      if (!e.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // ESC 키로 메뉴 닫기
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <N.Nav $isOpen={isOpen}>
        <N.Home onClick={() => goPage("/")}>
          <N.Logo>
            <img
              id="logo"
              src={`${process.env.PUBLIC_URL}/images/Logo.svg`}
              alt="logo"
            />
          </N.Logo>

          <N.Name>LIKELION DWU</N.Name>
          <N.ON>14th</N.ON>
        </N.Home>

        {/* PC 네비게이션 */}
        <N.IGroup>
          {menus.map((menu, index) => (
            <React.Fragment key={menu.path}>
              {index !== 0 && <N.Sep />}

              <N.Index
                $isActive={location.pathname === menu.path}
                onClick={() => goPage(menu.path)}
              >
                {menu.name}
              </N.Index>
            </React.Fragment>
          ))}
        </N.IGroup>

        {/* 모바일 햄버거 버튼 */}
        <N.Hamburger
          type="button"
          $isOpen={isOpen}
          onClick={toggleMenu}
          aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </N.Hamburger>
      </N.Nav>

      {/* 모바일 전체 화면 메뉴 */}
      <N.MobileMenu id="mobile-menu" $isOpen={isOpen} aria-hidden={!isOpen}>
        <N.MobileIGroup>
          {menus.map((menu, index) => (
            <N.MobileIndex
              key={menu.path}
              $isActive={location.pathname === menu.path}
              $isOpen={isOpen}
              $index={index}
              onClick={() => goPage(menu.path)}
              tabIndex={isOpen ? 0 : -1}
              type="button"
            >
              {menu.name}
            </N.MobileIndex>
          ))}
        </N.MobileIGroup>
      </N.MobileMenu>
    </>
  );
};

export default Nav;
