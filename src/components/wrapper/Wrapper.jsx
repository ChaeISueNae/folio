import "./wrapper.scss";

const Wrapper = ({
	title,
	children
}) => {
	return (
		<article className="wrapper">
			<header className="wrapper-header"> 
				<h1 className="wrapper-title">{title}</h1>
				<div className="wrapper-line"></div>
			</header>
			<main className="wrapper-main">
				{children}
			</main>
		</article>
	)
}

export default Wrapper;