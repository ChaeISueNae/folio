import Wrapper from "../components/wrapper/Wrapper";
import "./Project.scss";

const mainProjects = [
  {
    title: "포트폴리오",
    content: "프론트엔드 개발자 채아진의 포트폴리오 입니다.",
    website: "",
    github: "https://github.com/ChaeISueNae/folio"
  },
    {
    title: "헬스커뮤니티",
    content: "kdt 팀 프로젝트로 제작한 헬스 사이트입니다. 커뮤니티를 제작했습니다.",
    github: "https://github.com/ChaeISueNae/hchnd-main"
  },
];


export default function Project() {
    return (
     <Wrapper title="Project">
        <h1 className="project-title">Main-Project</h1>
        <div className="main-project">
            {mainProjects.map((p, idx) => (
                <div className="project-item" key={idx}>
                    <p className="project-item-title">{p.title}</p>
                    <p className="project-item-content">{p.content}</p>
                    <div className="go-link">
                        {p.website && (
                            <a href={p.website} target="_blank" rel="noopener noreferrer">
                            website ⩺
                            </a>
                        )}

                    {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer">
                        gitHub ⩺
                        </a>
                    )}
                    </div>
                </div>
            ))}
        </div>
        <h1 className="project-title">Semi-Project</h1>
        {/* <div className="semi-project">
            <div className="project-item">
                <p className="project-item-title">포트폴리오</p>
                <p className="project-item-content">프론트엔드 개발자 채아진의 포트폴리오 입니다.</p>
                <div className="go-link">
                    <a href="" target="_blank" rel="noopener noreferrer">website ⩺</a>
                    <a href="" target="_blank" rel="noopener noreferrer">gitHub ⩺</a>
                </div>
            </div>

        </div> */}
     </Wrapper>
    )
}