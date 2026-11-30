import React from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import * as R from "../styles/StyledRecruit";

const Recruit = () => {
  return (
    <R.Container>
      <R.Body>
        <Nav />
      </R.Body>
      <Footer />
    </R.Container>
  );
};

export default Recruit;
