import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as A from "../styles/StyledAbout";

const About = () => {
  return (
    <A.Container>
      <A.Body>
        <Nav />
      </A.Body>
      <Footer />
    </A.Container>
  );
};

export default About;
