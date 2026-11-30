import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Thin.woff') format('woff');
    font-weight: 100;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-ExtraLight.woff') format('woff');
    font-weight: 200;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Light.woff') format('woff');
    font-weight: 300;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Regular.woff') format('woff');
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Medium.woff') format('woff');
    font-weight: 500;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-SemiBold.woff') format('woff');
    font-weight: 600;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Bold.woff') format('woff');
    font-weight: 700;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-ExtraBold.woff') format('woff');
    font-weight: 800;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard';
    src: url('/fonts/pretendard/Pretendard-Black.woff') format('woff');
    font-weight: 900;
    font-display: swap;
  }

  @font-face {
    font-family: 'Pretendard Variable';
    src: url('/fonts/pretendard/PretendardVariable.woff2') format('woff2'),
         url('/fonts/pretendard/PretendardVariable.ttf') format('truetype');
    font-weight: 100 900;
    font-display: swap;
  }

    @font-face {
  font-family: 'neurimbo Gothic';
  src: url('/fonts/neurimboGothicRegular.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Pretendard', sans-serif;
  }

  input::placeholder,
  textarea::placeholder {
    font-family: 'Pretendard', sans-serif;
    color: #999;
    font-weight: 400;
  }

  body {
    background-color: #f0f0f0;
    overflow-x: hidden;
  }

  html, body {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    zoom: 0.9;
  }

  #root {
    width: 100%;
    margin: 0 auto;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
    
::-webkit-scrollbar {
  display: none;
}

/* Firefox */
html {
  scrollbar-width: none;
}
`;

export default GlobalStyle;
