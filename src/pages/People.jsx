import React, { useState, useEffect, useRef } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as P from "../styles/StyledPeople";
import staff from "../data/staff.json";

const People = () => {
  const [selected, setSelected] = useState("전체");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const categories = ["전체", "14기", "13기", "12기"];
  const generations = [14, 13, 12];

  const filteredGenerations =
    selected === "전체"
      ? generations
      : generations.filter((gen) => `${gen}기` === selected);

  // 카테고리 선택
  const handleCategoryChange = (category) => {
    setSelected(category);
    setIsDropdownOpen(false);
  };

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <P.Container>
      <P.Body>
        <Nav />

        <P.Title>운영진 소개</P.Title>

        {/* PC 카테고리 */}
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

        {/* 모바일 드롭다운 */}
        <P.MobileCategory>
          <P.Dropdown ref={dropdownRef}>
            <P.DropdownButton
              type="button"
              $isOpen={isDropdownOpen}
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-controls="people-dropdown"
            >
              {selected}

              <P.DropdownArrow $isOpen={isDropdownOpen} />
            </P.DropdownButton>

            {isDropdownOpen && (
              <P.DropdownList id="people-dropdown">
                {categories.map((category) => (
                  <P.DropdownItem
                    type="button"
                    key={category}
                    $active={selected === category}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </P.DropdownItem>
                ))}
              </P.DropdownList>
            )}
          </P.Dropdown>
        </P.MobileCategory>

        {/* 기수별 운영진 목록 */}
        {filteredGenerations.map((generation) => (
          <P.Class key={generation}>
            <P.CNum>{generation}기</P.CNum>

            <P.Grid>
              {staff
                .filter((member) => member.generation === generation)
                .sort((a, b) => a.id - b.id)
                .map((member) => (
                  <P.Card key={`${member.generation}-${member.id}`}>
                    <P.Text>
                      <P.NM>{member.name}</P.NM>

                      <P.Position>
                        {member.generation}기 {member.track}
                      </P.Position>
                    </P.Text>

                    <P.Icon>
                      <img
                        id="lion"
                        src={`${process.env.PUBLIC_URL}/images/lion3.png`}
                        alt="lion"
                      />
                    </P.Icon>
                  </P.Card>
                ))}
            </P.Grid>
          </P.Class>
        ))}
      </P.Body>

      <Footer />
    </P.Container>
  );
};

export default People;
