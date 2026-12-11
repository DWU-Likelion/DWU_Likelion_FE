import React from "react";
import * as F from "../styles/StyledFooter";

const Footer = () => {
  return (
    <F.Footer>
      <F.FText>
        <F.Symbol>
          <F.Logo>
            <img
              id="logo"
              src={`${process.env.PUBLIC_URL}/images/Logo.svg`}
              alt="logo"
            />
          </F.Logo>
          <F.Name>LIKELION DWU</F.Name>
          <F.ON>14th</F.ON>
        </F.Symbol>

        <F.School>
          <F.Hr />
          <div id="school">동덕여자대학교 멋쟁이사자처럼 14기</div>
        </F.School>

        <F.C>© LIKELION DWU 14th. All rights reserved.</F.C>
      </F.FText>

      <F.FIcon>
        <F.FCircle
          as="a"
          href="https://pf.kakao.com/_dxeRxon"
          target="_blank"
          rel="noopener noreferrer"
          style={{ cursor: "pointer" }}
        >
          <F.Kakao>
            <img
              id="kakao"
              src={`${process.env.PUBLIC_URL}/images/kakao.svg`}
              alt="kakao"
            />
          </F.Kakao>
        </F.FCircle>

        <F.FCircle
          as="a"
          href="https://www.instagram.com/dongduk_likelion"
          target="_blank"
          rel="noopener noreferrer"
          style={{ cursor: "pointer" }}
        >
          <F.Insta>
            <img
              id="insta"
              src={`${process.env.PUBLIC_URL}/images/insta.svg`}
              alt="insta"
            />
          </F.Insta>
        </F.FCircle>
      </F.FIcon>
    </F.Footer>
  );
};

export default Footer;
