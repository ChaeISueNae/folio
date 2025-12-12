import "./Introduce.scss";

export default function Introduce() {
  return (
    <div className="frontEnd">
      <h1 data-heading="Front - End"></h1>
      <p className="intro1">
        Hello, World! 프론트엔드 개발자 <b>채아진</b>입니다.
      </p>
      <p className="intro2">사용자를 위한 개발로 소통하며 도약하겠습니다.</p>
      <div className="link">
        <a href="https://blog.naver.com/dorothy922" target="_blank" rel="noreferrer">
          Blog
        </a>
        <a href="https://github.com/ChaeISueNae" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </div>
  );
}
