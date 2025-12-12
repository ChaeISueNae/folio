import "./Skills.scss";
import { useEffect, useState } from "react";
import Wrapper from "../components/wrapper/Wrapper";

const skills = [
	{
		title: "Front-End",
		stack: [
			{
				name: "HTML5",
				icon: "/assets/skillsIcon/html5.svg",
				star: "★★★★☆",
				desc: "HTML5의 웹 표준을 지키며, 효율적인 구조 설계를 하여 유지보수가 용이한 코드를 작성합니다."
			},
			{
				name: "CSS3",
				icon: "/assets/skillsIcon/css3.svg",
				star: "★★★☆☆",
				desc: "다양한 속성을 적절히 사용하여 원하는 디자인 표현이 가능하고, 간단한 애니메이션 기능을 활용하여 사용자에게 보다 높은 만족감을 제공합니다."
			},
			{
				name: "scss",
				icon: "/assets/skillsIcon/scss.svg",
				star: "★★★☆☆",
				desc: "변수, 중첩, 상속, 믹스인 등을 활용하여 재사용성 및 가독성이 높은 코드를 작성할 수 있습니다. 현재 사이트를 scss로 작성하였습니다."
			},
			{
				name: "JavaScript",
				icon: "/assets/skillsIcon/javascript.svg",
				star: "★★★☆☆",
				desc: "이벤트 처리, 비동기통신, DOM 조작 등 웹페이지에 필요한 기술들을 익혔으며, 동적 행동들을 처리할 수 있습니다. 이를 이용하여 커뮤니티 사이트를 구현한 경험이 있습니다."
			},
			{
				name: "React",
				icon: "/assets/skillsIcon/react.svg",
				star: "★★☆☆☆",
				desc: "React router등의 라이브러리와 컴포넌트 기반 아키텍쳐를 사용할 수 있으며, 상태관리와 훅을 활용한 동적 UI 경험이 있습니다. 더 능숙한 사용을 위하여 강의를 들으며 공부중이고, 현재 사이트를 react로 작성하였습니다."
			}
		]
	},
	{
		title: "Back-End",
		stack: [
			{
				name: "java",
				icon: "/assets/skillsIcon/java.svg",
				star: "★★★☆☆",                
				desc: " 객체지향 프로그래밍에 대한 이해가 되어있으며, 서버 사이드 로직을 구현할 수 있습니다. Spring 프레임워크와 함께 사용해 커뮤니티를 구현한 경험이 있습니다."
			},
			{
				name: "Spring",
				icon: "/assets/skillsIcon/spring.svg",
				star: "★★★☆☆",
				desc: "Spring 프레임워크를 사용한 커뮤니티 프로젝트를 진행한 경험이 있으며, 컨트롤러, 서비스, 레포지토리 구조를 이해하고 있습니다."
			},
			{
				name: "Tomcat",
				icon: "/assets/skillsIcon/tomcat.svg",
				star: "★★☆☆☆",
				desc: "Tomcat을 사용하여 웹 어플리케이션을 실행할 수 있습니다."
			},
		]
	},
	{
		title: "Database",
		stack: [
			{
				name: "MySQL",
				icon: "/assets/skillsIcon/mysql.svg",
				star: "★★★☆☆",
				desc: "ERD설계 및 테이블 생성을 할 수 있으며, 기본적인 CURD 쿼리문을 사용할 수 있습니다."
			},
		]
	},
	{
		title: "etc",
		stack: [
			{
				name: "Github",
				icon: "/assets/skillsIcon/github.svg",
				star: "★★☆☆☆",
				desc: "커밋, 푸쉬, 풀리퀘스트 기능을 활용해 팀 프로젝트를 진행한 경험이 있습니다."
			},
			{
				name: "Figma",
				icon: "/assets/skillsIcon/figma.svg",
				star: "★★★★☆",
				desc: "Figma를 활용하여 생각하는 디자인을 가시성 있게 표현할 수 있습니다. 팀 프로젝트 과정 중 Figma를 사용하여 구상한 디자인을 공유하고, 이를 바탕으로 구현한 경험이 있습니다."
			},
			{
				name:"python",
				icon: "/assets/skillsIcon/python.svg",
				star: "★★☆☆☆",
				desc: "Python의 기본 문법을 알고 있습니다. 학창시절 Python으로 작성된 Flask 웹 프레임워크를 이용하여 멘토링 웹사이트를 구현한 경험이 있습니다."
			},
		]
	}
]

export default function Skills() {
	// type obejct
	const [selectedSkill, setSelectedSkill] = useState(skills[0]);
	// type : index
	const [selectedStack, setSelectedStack] = useState(0);

	return (
		<Wrapper title="Skills">
			<div className="skillsJs">
				<div className="skills-category-container">
					{
						skills.map(({ title, stack }, index) => (
							<div
								key={index}
								className={
									`
											skills-category-container-item
											skills-category-${selectedSkill.title === title ? "selected" : ""}
										`
								}
								onClick={() => {
									setSelectedSkill({ title, stack });
									setSelectedStack(0);
								}}
							>
								<p className="title-list">{title}</p>
							</div>
						))
					}
				</div>
				<div className="skills-line"></div>
				<div className="skills-stack-container">
					<div className="skills-stack-icon">
						{
							selectedSkill.stack.map(({ name, icon, desc }, index) => (
								<div key={index}
									className={
										`
											skills-stack-icon-item
											skills-stack-icon-${selectedStack === index ? "selected" : ""}
										`
									}
									onClick={() => setSelectedStack(index)}
								>
									<img className="skills-stack-icon-item" src={icon} alt={name} />
								</div>
							))
						}
					</div>
					<div className="skills-stack-content">
						<p className="skills-stack-content-item">{selectedSkill.stack[selectedStack].star}</p>
						<p className="skills-stack-content-item">{selectedSkill.stack[selectedStack].desc}</p>
					</div>
				</div>
			</div>
		</Wrapper>
	)
}
