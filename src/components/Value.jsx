import React, { useState } from "react";
import * as V from "../styles/StyledValue";

const Value = ({ title }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const values = [
    {
      title: "적극성",
      description: [
        "본인의 목표와 꿈에 대해 두려움 없이 꾸준히 도전하시는 분",
        "내 아이디어를 내 손으로 실현하고자 하시는 분",
      ],
      img: "passion",
    },
    {
      title: "책임감",
      description: [
        "주어진 활동에 끝까지 완수하는 태도를 가지신 분",
        "개인 및 공동의 기술적 성장과 교류에 적극적으로 참여하시는 분",
      ],
      img: "responsibility",
    },
    {
      title: "협동심",
      description: [
        "팀원들과 적극적으로 아이디어를 나누고, 함께 성장하고자 하시는 분",
        "이해하고 배려하는 태도를 바탕으로 소통할 줄 아시는 분",
      ],
      img: "cooperation",
    },
  ];

  const handleCardClick = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <V.Container>
      {title && <V.Title>{title}</V.Title>}

      <V.Comp>
        {values.map((value, index) => (
          <V.TCard
            key={value.title}
            type="button"
            $active={activeIndex === index}
            onClick={() => handleCardClick(index)}
            aria-label={value.title}
            aria-pressed={activeIndex === index}
          >
            <V.CardInner>
              {/* 카드 앞면 */}
              <V.Front>
                <V.TImg>
                  <img
                    src={`${process.env.PUBLIC_URL}/images/${value.img}.svg`}
                    alt=""
                  />
                </V.TImg>

                <V.TText>{value.title}</V.TText>
              </V.Front>

              {/* 카드 뒷면 */}
              <V.Back>
                <V.Description>
                  {value.description.map((desc, index) => (
                    <li key={index}>{desc}</li>
                  ))}
                </V.Description>
              </V.Back>
            </V.CardInner>
          </V.TCard>
        ))}
      </V.Comp>
    </V.Container>
  );
};

export default Value;
