import React, { useState } from "react";
import faqData from "../data/faq.json";
import curriculumData from "../data/curriculum.json";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as R from "../styles/StyledRecruit";
import Tracks from "../components/Track";
import Value from "../components/Value";

const Recruit = () => {
  const [openId, setOpenId] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState("pm");

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const currentCurriculum = curriculumData.find(
    (track) => track.id === selectedTrack,
  );

  return (
    <R.Container>
      <R.Body>
        <Nav />

        {/* INTRO */}
        <R.Intro>
          <R.CottonList aria-hidden="true">
            {[1, 2, 3, 4].map((num) => (
              <R.WCotton
                key={num}
                $num={num}
                src={`${process.env.PUBLIC_URL}/images/WCotton.svg`}
                alt=""
              />
            ))}
          </R.CottonList>

          <R.Lion>
            <img
              id="lion"
              src={`${process.env.PUBLIC_URL}/images/lion2.png`}
              alt="lion"
            />
          </R.Lion>

          <R.Slogan>
            POSSIBILITY
            <br />
            TO REALITY
          </R.Slogan>

          <R.Detail>
            동덕여자대학교 멋쟁이사자처럼
            <br />
            14기 아기사자 모집이 완료되었습니다.
          </R.Detail>

          <R.IButton
            type="button"
            onClick={() => alert("아직 모집 기간이 아닙니다! 🦁")}
          >
            15기 지원하기
          </R.IButton>
        </R.Intro>

        {/* 모집 대상 */}
        <R.Target>
          <R.Title>모집 대상</R.Title>

          <R.TList>
            <R.TItem>
              <R.TCotton>
                <img
                  src={`${process.env.PUBLIC_URL}/images/RCotton.svg`}
                  alt=""
                />
              </R.TCotton>

              <R.TText>
                2026학년도 기준 동덕여자대학교 재학생 및 휴학생, 자대 편입생,
                졸업 유예생
                <div id="info">* 졸업생, 타대생 지원 불가</div>
              </R.TText>
            </R.TItem>

            <R.TItem>
              <R.TCotton>
                <img
                  src={`${process.env.PUBLIC_URL}/images/RCotton.svg`}
                  alt=""
                />
              </R.TCotton>

              <R.TText>개인 노트북 지참 가능하신 분</R.TText>
            </R.TItem>

            <R.TItem>
              <R.TCotton>
                <img
                  src={`${process.env.PUBLIC_URL}/images/RCotton.svg`}
                  alt=""
                />
              </R.TCotton>

              <R.TText>매주 세션에 참여 가능하신 분(지각 금지)</R.TText>
            </R.TItem>

            <R.TItem>
              <R.TCotton>
                <img
                  src={`${process.env.PUBLIC_URL}/images/RCotton.svg`}
                  alt=""
                />
              </R.TCotton>

              <R.TText>동덕 멋사 공식 일정에 참여 가능하신 분</R.TText>
            </R.TItem>
          </R.TList>
        </R.Target>

        {/* 핵심 가치 - 기존 컴포넌트 유지 */}
        <R.Value>
          <Value title="핵심 가치" />
        </R.Value>

        {/* 모집 트랙 */}
        <Tracks title="모집 트랙" />

        {/* 트랙별 커리큘럼 */}
        <R.Curriculum>
          <R.Title>트랙별 커리큘럼</R.Title>

          <R.CTabList>
            {curriculumData.map((track) => (
              <R.CTab
                key={track.id}
                $isActive={selectedTrack === track.id}
                onClick={() => setSelectedTrack(track.id)}
                aria-pressed={selectedTrack === track.id}
                type="button"
              >
                {track.title}
              </R.CTab>
            ))}
          </R.CTabList>

          <R.CList>
            {currentCurriculum?.weeks.map((item) => (
              <R.CItem key={item.week}>
                <R.CWeek>{item.week}주차</R.CWeek>

                <R.CContent>{item.content}</R.CContent>
              </R.CItem>
            ))}
          </R.CList>
        </R.Curriculum>

        {/* 모집 일정 */}
        <R.Calendar>
          <R.Title>모집 일정</R.Title>

          <img
            id="calendar"
            src={`${process.env.PUBLIC_URL}/images/calender.svg`}
            alt="멋쟁이사자처럼 모집 일정"
          />
        </R.Calendar>

        {/* FAQ */}
        <R.Faq>
          <R.Title>FAQ</R.Title>

          <R.FList>
            {faqData.map((faq) => (
              <R.FItem key={faq.id} $isOpen={openId === faq.id}>
                <R.Q
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={openId === faq.id}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <div id="question">Q. {faq.question}</div>

                  <R.Arrow $isOpen={openId === faq.id} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 9L12 15L18 9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </R.Arrow>
                </R.Q>

                <R.Hr />

                <R.Answer
                  id={`faq-answer-${faq.id}`}
                  hidden={openId !== faq.id}
                >
                  {faq.answer}
                </R.Answer>
              </R.FItem>
            ))}
          </R.FList>
        </R.Faq>
      </R.Body>

      <Footer />
    </R.Container>
  );
};

export default Recruit;
