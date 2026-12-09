/* eslint-disable react/jsx-key */
import React, { useState, useContext, useMemo, useEffect } from "react";
import styled from "styled-components";
import ScrollAnimation from "react-animate-on-scroll";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Icons (verified available in @styled-icons)
import { Robot } from "@styled-icons/fa-solid/Robot";
import { Java } from "@styled-icons/fa-brands/Java";
import { Linux } from "@styled-icons/fa-brands/Linux";
import { Firebase } from "@styled-icons/boxicons-logos/Firebase";
import { Mongodb } from "@styled-icons/simple-icons/Mongodb";
import { Sqlite } from "@styled-icons/simple-icons/Sqlite";
import { Mysql } from "@styled-icons/simple-icons/Mysql";
import { Oracle } from "@styled-icons/simple-icons/Oracle";
import { Javascript } from "@styled-icons/boxicons-logos/Javascript";
import { ReactLogo } from "@styled-icons/boxicons-logos/ReactLogo";
import { Python } from "@styled-icons/boxicons-logos/Python";
import { Css3 } from "@styled-icons/boxicons-logos/Css3";
import { Html5 } from "@styled-icons/boxicons-logos/Html5";
import { Android } from "@styled-icons/boxicons-logos/Android";
import { Ios } from "@styled-icons/simple-icons/Ios";
import { Api } from "@styled-icons/material-rounded/Api";
import { CodeBlock } from "@styled-icons/boxicons-regular/CodeBlock";
import { Filter } from "@styled-icons/fa-solid/Filter";

// Custom components
import Tooltip from "@/components/Tooltip";
import TitleSection from "@/components/TitleSection";
import CardProject from "@/components/CardProject";

const ContainerGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	width: 60%;
	gap: 20px;
	transition: all 0.3s ease;
	grid-auto-rows: 1fr;
	align-items: stretch;

	@media (max-width: 1600px) {
		width: 85%;
	}

	@media (max-width: 1400px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (max-width: 900px) {
		grid-template-columns: repeat(1, 1fr);
	}
`;

const ChipTechOptions = styled.div`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-wrap: wrap;
	margin-top: 20px;
	margin-bottom: 20px;
	width: 60%;

	svg {
		min-width: 24px;
		min-height: 24px;
		width: 24px;
		height: 24px;
		color: ${(props) => props.theme.colors.branding};
		margin-right: 10px;

		@media (max-width: 601px) {
			min-width: 18px;
			min-height: 18px;
			width: 18px;
			height: 18px;
		}
	}

	@media (max-width: 1600px) {
		width: 85%;
	}
`;

const Chip = styled.span`
	color: ${(props) => (props.active == true ? props.theme.colors.background : props.theme.colors.inactiveTitle)};
	background-color: ${(props) => (props.active == true ? props.theme.colors.branding : props.theme.colors.backgroundSecondary)};
	border: 1px solid ${(props) => (props.active == true ? props.theme.colors.branding : props.theme.colors.inactiveTitle)};
	padding: 4px 12px;
	margin: 3px;
	border-radius: 224px;
	font-weight: 700;
	font-size: 13px;

	&:hover {
		cursor: pointer;
		color: ${(props) => props.active == false && props.theme.colors.branding};
		border: 1px solid ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 601px) {
		font-weight: 700;
		font-size: 11px;
	}
`;

const SectionPortifolio = styled.section`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-direction: column;
	width: 100%;
	min-height: 100vh;
	padding-top: 60px;
`;

const Modal = styled.div`
	display: ${(props) => (props.show ? "flex" : "none")};
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.65);
	justify-content: center;
	align-items: center;
	z-index: 1000;
`;

const ModalContent = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	flex-direction: column;
	background: ${(props) => props.theme.colors.backgroundSecondary};
	padding: 30px;
	border-radius: 8px;
	width: 90%;
	max-height: 90%;
	overflow-y: auto;
	max-width: 760px;
	border: 1px solid ${(props) => props.theme.colors.branding};

	h2 {
		color: ${(props) => props.theme.colors.title};
		margin-bottom: 8px;
	}

	.modal-meta {
		font-size: 13px;
		color: ${(props) => props.theme.colors.branding};
		font-weight: 700;
		margin-bottom: 12px;
	}

	p {
		margin: 12px 0 18px 0;
		text-align: left;
		line-height: 1.6;
		color: ${(props) => props.theme.colors.body};
	}

	.modal-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 10px;

		span {
			font-size: 12px;
			font-weight: 700;
			padding: 4px 10px;
			border-radius: 4px;
			background-color: ${(props) => props.theme.colors.backgroundTertiary};
			color: ${(props) => props.theme.colors.branding};
		}
	}
`;

const CloseButton = styled.button`
	background: ${(props) => props.theme.colors.branding};
	color: ${(props) => props.theme.colors.background};
	border: none;
	padding: 10px 20px;
	border-radius: 4px;
	cursor: pointer;
	font-weight: 700;
	font-size: ${(props) => props.theme.fontSizes.md};
	margin-top: 20px;

	&:hover {
		opacity: 0.85;
	}
`;

const FILTER_CATEGORIES = ["ALL", "AI / ML", "BACKEND", "WEB", "MOBILE", "TELECOM"];

export default function Portifolio() {
	const { language } = useContext(SettingsContext);
	const [stack, setStack] = useState("ALL");
	const [showModal, setShowModal] = useState(false);
	const [selectedProject, setSelectedProject] = useState(null);

	useEffect(() => {
		const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

		if (showModal) {
			document.body.style.overflow = "hidden";
			document.documentElement.style.overflow = "hidden";
			document.body.style.paddingRight = `${scrollbarWidth}px`;
		} else {
			document.body.style.overflow = "auto";
			document.documentElement.style.overflow = "auto";
			document.body.style.paddingRight = "0px";
		}

		return () => {
			document.body.style.overflow = "auto";
			document.documentElement.style.overflow = "auto";
			document.body.style.paddingRight = "0px";
		};
	}, [showModal]);

	const handleCardClick = (project) => {
		setSelectedProject(project);
		setShowModal(true);
	};

	const handleCloseModal = () => {
		setShowModal(false);
		setSelectedProject(null);
	};

	const projects = useMemo(
		() => [
			{
				id: 1,
				title: language.portifolioPage.projects.id_1.title,
				description: language.portifolioPage.projects.id_1.description,
				liveDemoUrl: "https://suvana.help/",
				liveDemoLabel: language.portifolioPage.deployedProjectLabel,
				imageSourcePath: "/img/portfolio-projects/suwana.png",
				bannerIcon: <Robot />,
				techs: [
					<Tooltip toolTipText="Python">
						<Python />
					</Tooltip>,
					<Tooltip toolTipText="AI / Deep Learning">
						<Robot />
					</Tooltip>,
				],
				techNames: ["Python", "TensorFlow", "MediaPipe", "OpenCV", "LSTM", "Whisper", "LoRA", "ONNX", "Deep Learning"],
				sourceCodeLink: null,
				typeProject: ["AI / ML", "BACKEND"],
				created_at: "ICAC 2026 & COMDEM",
			},
			{
				id: 2,
				title: language.portifolioPage.projects.id_2.title,
				description: language.portifolioPage.projects.id_2.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/telecharge.jpeg",
				bannerIcon: <Oracle />,
				techs: [
					<Tooltip toolTipText="Java 21 & Spring Boot">
						<Java />
					</Tooltip>,
					<Tooltip toolTipText="Oracle 21c & PL/SQL">
						<Oracle />
					</Tooltip>,
					<Tooltip toolTipText="Python & FastAPI">
						<Python />
					</Tooltip>,
					<Tooltip toolTipText="React">
						<ReactLogo />
					</Tooltip>,
					<Tooltip toolTipText="MongoDB">
						<Mongodb />
					</Tooltip>,
					<Tooltip toolTipText="Linux & Bash">
						<Linux />
					</Tooltip>,
				],
				techNames: ["Java 21", "Spring Boot", "Oracle 21c", "PL/SQL", "Python", "FastAPI", "React", "MongoDB", "Linux", "Bash", "Diameter Gy", "Docker"],
				sourceCodeLink: null,
				typeProject: ["TELECOM", "BACKEND", "WEB"],
				created_at: "Sep 2026",
			},
			{
				id: 3,
				title: language.portifolioPage.projects.id_3.title,
				description: language.portifolioPage.projects.id_3.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/ai-radiologist.jpeg",
				bannerIcon: <Robot />,
				techs: [
					<Tooltip toolTipText="Python">
						<Python />
					</Tooltip>,
					<Tooltip toolTipText="PyTorch / Grad-CAM">
						<Robot />
					</Tooltip>,
				],
				techNames: ["Python", "PyTorch", "TorchVision", "OpenCV", "Grad-CAM", "Pillow", "Streamlit"],
				sourceCodeLink: null,
				typeProject: ["AI / ML", "WEB"],
				created_at: "AI / Deep Learning",
			},
			{
				id: 4,
				title: language.portifolioPage.projects.id_4.title,
				description: language.portifolioPage.projects.id_4.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/bank-churn.jpeg",
				bannerIcon: <Python />,
				techs: [
					<Tooltip toolTipText="Python">
						<Python />
					</Tooltip>,
					<Tooltip toolTipText="SHAP & Scikit-learn">
						<Robot />
					</Tooltip>,
					<Tooltip toolTipText="CSS">
						<Css3 />
					</Tooltip>,
				],
				techNames: ["Python", "Streamlit", "Scikit-learn", "SHAP", "Plotly", "Pandas", "NumPy", "CSS"],
				sourceCodeLink: null,
				typeProject: ["AI / ML", "WEB"],
				created_at: "Jun 2025 – Present",
			},
			{
				id: 5,
				title: language.portifolioPage.projects.id_5.title,
				description: language.portifolioPage.projects.id_5.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/smart-resume.svg",
				bannerIcon: <Robot />,
				techs: [
					<Tooltip toolTipText="Python">
						<Python />
					</Tooltip>,
					<Tooltip toolTipText="NLP / Scikit-learn">
						<Robot />
					</Tooltip>,
					<Tooltip toolTipText="MySQL">
						<Mysql />
					</Tooltip>,
				],
				techNames: ["Python", "NLP", "Scikit-learn", "Flask", "MySQL"],
				sourceCodeLink: null,
				typeProject: ["AI / ML", "BACKEND", "WEB"],
				created_at: "AI / NLP",
			},
			{
				id: 6,
				title: language.portifolioPage.projects.id_6.title,
				description: language.portifolioPage.projects.id_6.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/terraquest.jpeg",
				bannerIcon: <ReactLogo />,
				techs: [
					<Tooltip toolTipText="React Native">
						<ReactLogo />
					</Tooltip>,
					<Tooltip toolTipText="Firebase">
						<Firebase />
					</Tooltip>,
					<Tooltip toolTipText="OpenAI API">
						<Robot />
					</Tooltip>,
					<Tooltip toolTipText="Android">
						<Android />
					</Tooltip>,
					<Tooltip toolTipText="iOS">
						<Ios />
					</Tooltip>,
				],
				techNames: ["React Native", "Firebase", "OpenAI API", "Context API", "iOS", "Android"],
				sourceCodeLink: null,
				typeProject: ["MOBILE", "AI / ML"],
				created_at: "iOS & Android",
			},
			{
				id: 7,
				title: language.portifolioPage.projects.id_7.title,
				description: language.portifolioPage.projects.id_7.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/credit-card-validator.jpeg",
				bannerIcon: <Api />,
				techs: [
					<Tooltip toolTipText="ASP.NET Core REST API">
						<Api />
					</Tooltip>,
					<Tooltip toolTipText="Web Application">
						<CodeBlock />
					</Tooltip>,
				],
				techNames: ["ASP.NET Core", "C#", "REST API", "Luhn Algorithm"],
				sourceCodeLink: null,
				typeProject: ["BACKEND", "WEB"],
				created_at: "Web Application",
			},
			{
				id: 8,
				title: language.portifolioPage.projects.id_8.title,
				description: language.portifolioPage.projects.id_8.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/thanuwa.jpeg",
				bannerIcon: <Java />,
				techs: [
					<Tooltip toolTipText="Java / JSP / Servlets">
						<Java />
					</Tooltip>,
					<Tooltip toolTipText="HTML5">
						<Html5 />
					</Tooltip>,
					<Tooltip toolTipText="CSS3">
						<Css3 />
					</Tooltip>,
					<Tooltip toolTipText="JavaScript">
						<Javascript />
					</Tooltip>,
				],
				techNames: ["Java", "JSP", "Servlets", "HTML", "CSS", "JavaScript"],
				sourceCodeLink: null,
				typeProject: ["WEB", "BACKEND"],
				created_at: "Web Application",
			},
			{
				id: 9,
				title: language.portifolioPage.projects.id_9.title,
				description: language.portifolioPage.projects.id_9.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/parkx.jpeg",
				bannerIcon: <Mysql />,
				techs: [
					<Tooltip toolTipText="MySQL">
						<Mysql />
					</Tooltip>,
					<Tooltip toolTipText="HTML5">
						<Html5 />
					</Tooltip>,
					<Tooltip toolTipText="CSS3">
						<Css3 />
					</Tooltip>,
					<Tooltip toolTipText="JavaScript">
						<Javascript />
					</Tooltip>,
				],
				techNames: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
				sourceCodeLink: null,
				typeProject: ["WEB", "BACKEND"],
				created_at: "Web Application",
			},
			{
				id: 10,
				title: language.portifolioPage.projects.id_10.title,
				description: language.portifolioPage.projects.id_10.description,
				liveDemoUrl: null,
				imageSourcePath: "/img/portfolio-projects/buynow.svg",
				bannerIcon: <Android />,
				techs: [
					<Tooltip toolTipText="Android">
						<Android />
					</Tooltip>,
					<Tooltip toolTipText="Java">
						<Java />
					</Tooltip>,
					<Tooltip toolTipText="SQLite">
						<Sqlite />
					</Tooltip>,
				],
				techNames: ["Android", "Kotlin", "Java", "SQLite"],
				sourceCodeLink: null,
				typeProject: ["MOBILE"],
				created_at: "Android Application",
			},
		],
		[language]
	);

	const array_projects = useMemo(() => {
		if (stack === "ALL") {
			return projects;
		}
		return projects.filter((item) => item.typeProject.includes(stack));
	}, [stack, projects]);

	return (
		<SectionPortifolio id="section-portifolio">
			<TitleSection title={language.portifolioPage.title} subtitle={language.portifolioPage.subtitle} hasMarginBottom />

			<ChipTechOptions>
				<Filter className="svg" />
				{FILTER_CATEGORIES.map((category) => (
					<Chip key={category} onClick={() => setStack(category)} active={stack === category}>
						{category === "ALL" ? language.portifolioPage.labelFilter : category}
					</Chip>
				))}
			</ChipTechOptions>

			<ContainerGrid>
				{array_projects.map((project) => (
					<ScrollAnimation animateIn="fadeIn" animateOnce key={project.id}>
						<CardProject
							title={project.title}
							description={project.description}
							typeProject={project.typeProject}
							techs={project.techs}
							createdAt={project.created_at}
							liveDemoUrl={project.liveDemoUrl}
							liveDemoLabel={project.liveDemoLabel}
							imageSourcePath={project.imageSourcePath}
							bannerIcon={project.bannerIcon}
							sourceCodeLink={project.sourceCodeLink}
							handleModal={() => handleCardClick(project)}
						/>
					</ScrollAnimation>
				))}
			</ContainerGrid>

			<Modal show={showModal} onClick={handleCloseModal}>
				<ModalContent onClick={(e) => e.stopPropagation()}>
					<h2>{selectedProject?.title}</h2>
					<div className="modal-meta">
						{selectedProject?.typeProject?.join(" · ")} {selectedProject?.created_at ? `| ${selectedProject.created_at}` : ""}
					</div>
					<p>{selectedProject?.description}</p>
					{selectedProject?.techNames && (
						<div className="modal-tags">
							{selectedProject.techNames.map((tech) => (
								<span key={tech}>{tech}</span>
							))}
						</div>
					)}
					<CloseButton onClick={handleCloseModal}>{language.portifolioPage.closeLabel}</CloseButton>
				</ModalContent>
			</Modal>
		</SectionPortifolio>
	);
}
