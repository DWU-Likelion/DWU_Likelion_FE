import React, { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as P from "../styles/StyledPeople";
import staff from "../data/staff.json";

const People = () => {
  const [selected, setSelected] = useState("전체");

  const categories = ["전체", "14기", "13기", "12기"];
  const generations = [14, 13, 12];

  const filteredGenerations =
    selected === "전체"
      ? generations
      : generations.filter((gen) => `${gen}기` === selected);

  return (
    <P.Container>
      <P.Body>
        <Nav />

        <P.Title>운영진 소개</P.Title>

        <P.Category>
          {categories.map((category) => (
            <P.CItem
              key={category}
              $active={selected === category}
              onClick={() => setSelected(category)}
            >
              {category}
            </P.CItem>
          ))}
        </P.Category>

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
                    <P.Icon></P.Icon>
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
