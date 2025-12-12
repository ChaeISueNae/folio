import "./Info.scss";
import InfoContext from "../assets/InfoContext.json"; //json 파일 불러오기
import { useEffect } from "react";
import Wrapper from "../components/wrapper/Wrapper";

export default function Info() {
  const info = InfoContext.infoContext;
  useEffect(() => {
    console.log(Array.isArray(info));
  }, []);
  return (
    <Wrapper title="Info">
      <div className="info-main-content">
        <div className="myPicture-container">
            <img className="myPicture" src="/assets/picture/myFace.jpg" alt="myFace"/>
        </div>
        <div className="info-main-content-text">
          {info.map((item, index) => (
            <div key={index}>
              <h2>{item.title}</h2>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
