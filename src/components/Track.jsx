import React, { useState } from "react";
import * as T from "../styles/StyledTrack";

const Track = ({ title }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const tracks = [
    {
      title: "PM & DESIGNER",
      detail: "기획/디자인",
      description:
        "기획/디자인 파트는 서비스 기획 과정 및 피그마를 활용한 디자인 방법론 등을 학습하여 서비스 아이디어를 구체화합니다. 또한, 사용자 중심의 UI를 설계하고, 이를 시각화하여 서비스 이용 과정의 전반적인 토대를 형성하는 역할을 합니다.",
      img: "pm",
    },
    {
      title: "FRONT-END DEVELOPER",
      detail: "프론트엔드 개발",
      description:
        "프론트엔드 개발 파트는 HTML, CSS, 자바스크립트(JavaScript) 및 리액트(React), 타입스크립트(TypeScript) 등을 학습하여 사용자가 직접 경험하는 인터페이스를 개발하고, 이를 시각적으로 구현하는 역할을 합니다.",
      img: "fe",
    },
    {
      title: "BACK-END DEVELOPER",
      detail: "백엔드 개발",
      description:
        "백엔드 개발 파트는 장고(Django), 스프링부트(Spring Boot) 등을 학습하여 서비스 작동 시, 눈에 보이지 않는 영역을 개발하고 관리합니다. 서버 개발, API 구현 등의 기술을 통해 데이터베이스를 운영 및 관리하는 역할을 합니다.",
      img: "be",
    },
  ];

  // PC에서만 hover 효과 적용
  const handleMouseEnter = (index) => {
    if (
      window.matchMedia(
        "(min-width: 769px) and (hover: hover) and (pointer: fine)",
      ).matches
    ) {
      setActiveIndex(index);
    }
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  return (
    <T.Tracks>
      <T.Title>{title}</T.Title>

      <T.Comp>
        {tracks.map((track, index) => (
          <T.TCard
            key={track.img}
            $active={activeIndex === index}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <T.TText $active={activeIndex === index}>
              <div id="title">{track.title}</div>
              <div id="detail">{track.detail}</div>
            </T.TText>

            <T.Description $active={activeIndex === index}>
              {track.description}
            </T.Description>

            <T.TImg>
              <img
                id={track.img}
                src={`${process.env.PUBLIC_URL}/images/${track.img}.svg`}
                alt={track.img}
              />
            </T.TImg>
          </T.TCard>
        ))}
      </T.Comp>
    </T.Tracks>
  );
};

export default Track;
