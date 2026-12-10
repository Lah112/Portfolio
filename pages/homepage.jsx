import React, { useContext } from "react";
import Link from "next/link";

//Third's librarys
import styled from "styled-components";
import Typed from "react-typed";
import { useTheme } from "styled-components";
import ProgressBar from "react-progressbar-on-scroll";

//Custom components
import Head from "@/components/Head";
import FloatNavigationBar from "@/components/FloatNavigationBar";
import ScrollDownAnimation from "@/components/ScrollDownAnimation";
//import SocialNetworkRowStack from "@/components/SocialNetworkRowStack";

//UI Components
import { FluidContainer } from "@/styles/ui";

// Context
import { SettingsContext } from "@/context/SettingsContext";
import profile from "@/config/profile";

// CV PDF
import cvPdf from "../public/pdf/Lahiru_Kanishka_CV.pdf";

const LandingPageContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	width: 100%;
	max-width: 1320px;
	gap: 56px;

	@media (max-width: 930px) {
		flex-direction: column;
		gap: 36px;
	}

	@media (max-width: 850px) {
		margin-bottom: 60px;
	}
`;

const TitleLandingContainer = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: center;
	flex-direction: column;
	padding: 10px;
	flex: 1;
	max-width: 720px;
	position: relative;
	z-index: 2;

	.type-string {
		font-family: Georgia, "Times New Roman", serif;
		font-size: clamp(54px, 5.2vw, 78px);
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -3.5px;
		color: ${(props) => props.theme.colors.title};

		@media (max-width: 1400px) {
			font-size: 62px;
		}

		@media (max-width: 1200px) {
			font-size: 54px;
		}

		@media (max-width: 601px) {
			font-size: 42px;
			text-align: center;
			width: 100%;
			letter-spacing: -2px;
		}
	}

	@media (max-width: 601px) {
		align-items: center;
	}
`;

const SubTitleLanding = styled.div`
	font-weight: 400;
	color: ${(props) => props.theme.colors.body};
	text-align: left;
	margin-top: 24px;
	margin-bottom: 18px;
	width: 92%;
	max-width: 620px;
	line-height: 1.75;

	span {
		font-weight: 800;
		color: ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 1980px) {
		font-size: ${(props) => props.theme.fontSizes.lg};
	}

	@media (max-width: 1200px) {
		font-size: ${(props) => props.theme.fontSizes.md};
	}

	@media (max-width: 900px) {
		font-size: ${(props) => props.theme.fontSizes.md};
	}

	@media (max-width: 600px) {
		text-align: center;
		width: 100%;
	}
`;

const ButtonSaibaMais = styled.button`
	z-index: 1;
	position: relative;
	min-width: 180px;
	height: 52px;
	transition: all 0.25s ease;
	font-size: 14px;
	border: none;
	color: ${(props) => props.theme.colors.background};
	border-radius: 2px;
	background-color: ${(props) => props.theme.colors.branding};
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 1.2px;

	&:hover {
		cursor: pointer;
		transform: translateY(-2px);
		box-shadow: 0 14px 30px rgba(254, 200, 0, 0.18);
	}

	@media (max-width: 601px) {
		width: 70%;
	}

	@media (max-width: 425px) {
		width: 100%;
	}
`;

const ButtonDownloadCV = styled.button`
	z-index: 1;
	position: relative;
	min-width: 180px;
	height: 52px;
	transition: all 0.25s ease;
	font-size: 14px;
	border: 1px solid ${(props) =>
		props.theme.name === "dark" ? "rgba(255,255,255,0.18)" : "rgba(54,47,47,0.18)"};
	color: ${(props) => props.theme.colors.branding};
	border-radius: 2px;
	background: transparent;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 1.2px;

	&:hover {
		cursor: pointer;
		transform: translateY(-2px);
		border-color: ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 601px) {
		width: 70%;
	}

	@media (max-width: 425px) {
		width: 100%;
	}
`;

const SectionHomePage = styled.section`
	display: flex;
	align-items: center;
	justify-content: center;
	width: 80%;
	min-height: 100vh;
	position: relative;
	padding-top: 68px;

	&::before {
		content: "";
		position: absolute;
		inset: 68px 0 0 0;
		pointer-events: none;
		opacity: ${(props) => (props.theme.name === "dark" ? 0.16 : 0.08)};
		background-image:
			linear-gradient(to right, ${(props) => props.theme.colors.title} 1px, transparent 1px),
			linear-gradient(to bottom, ${(props) => props.theme.colors.title} 1px, transparent 1px);
		background-size: 72px 72px;
		mask-image: radial-gradient(circle at 72% 46%, black 0%, transparent 62%);
		-webkit-mask-image: radial-gradient(circle at 72% 46%, black 0%, transparent 62%);
	}

	@media (max-width: 930px) {
		width: 90%;
		min-height: auto;
		padding: 120px 0 100px;
	}
`;

const TextBrandingDev = styled.span`
	font-weight: 700;
	color: ${(props) => props.theme.colors.branding};
	font-size: 12px;
	letter-spacing: 2.8px;
	text-transform: uppercase;
	margin-bottom: 22px;
	display: flex;
	align-items: center;
	gap: 12px;

	&::before {
		content: "";
		width: 36px;
		height: 1px;
		background: ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 601px) {
		text-align: center;
		width: 100%;
	}
`;

const ChipTechWrapper = styled.span`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	gap: 8px;
	margin-top: 4px;
	flex-wrap: wrap;

	@media (max-width: 601px) {
		justify-content: center;
	}

	.chip-tech {
		font-size: 11px;
		padding: 7px 10px;
		border-radius: 2px;
		color: ${(props) => props.theme.colors.subtitle};
		border: 1px solid ${(props) =>
			props.theme.name === "dark" ? "rgba(255,255,255,0.10)" : "rgba(54,47,47,0.12)"};
		background: ${(props) =>
			props.theme.name === "dark" ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.60)"};
	}
`;

const WrapperButtons = styled.div`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-direction: row;
	gap: 12px;
	width: 100%;
	margin-top: 28px;

	@media (max-width: 601px) {
		flex-direction: column;
	}
`;

export default function HomePage() {
	const theme = useTheme();
	const { language } = useContext(SettingsContext);

	const handleDownload = () => {
		const link = document.createElement("a");
		link.href = cvPdf;
		link.download = profile.cvFileName;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return (
		<FluidContainer id="section-home" hasMinHeight>
			<SectionHomePage>
				<FloatNavigationBar />
				<ProgressBar color={theme.colors.branding} height={5} />
				<Head
					title="Lahiru Kanishka | Software Engineer"
					metaDescription="Portfolio of Lahiru Kanishka — Software Engineer in Colombo, Sri Lanka experienced in Java/Spring Boot, Telecom OSS/BSS, Oracle 21c/PL-SQL, Full-Stack, and AI/ML."
					keywords="Lahiru Kanishka, Software Engineer, Java, Spring Boot, Oracle 21c, PL/SQL, Python, FastAPI, React, TensorFlow, PyTorch, Telecom OSS/BSS, Diameter Gy, Sri Lanka"
				/>
				<LandingPageContainer>
					<TitleLandingContainer>
						<TextBrandingDev>{profile.headlineRole}</TextBrandingDev>
						<Typed strings={[language.landingPage.firstTypeText]} typeSpeed={30} className="type-string " />
						<SubTitleLanding>{language.landingPage.resumeText}</SubTitleLanding>
						<ChipTechWrapper>
							<span className="chip-tech">Java 21</span>
							<span className="chip-tech">Spring Boot</span>
							<span className="chip-tech">Oracle 21c / PL-SQL</span>
							<span className="chip-tech">Python</span>
							<span className="chip-tech">FastAPI</span>
							<span className="chip-tech">React.js</span>
							<span className="chip-tech">TensorFlow / PyTorch</span>
							<span className="chip-tech">Docker</span>
						</ChipTechWrapper>

						<WrapperButtons>
							<Link href="#section-sobre-mim" passHref>
								<ButtonSaibaMais>{language.landingPage.buttonText}</ButtonSaibaMais>
							</Link>
							<ButtonDownloadCV onClick={handleDownload}>
								Download CV
							</ButtonDownloadCV>
						</WrapperButtons>
					</TitleLandingContainer>
				</LandingPageContainer>
				<ScrollDownAnimation />
			</SectionHomePage>
		</FluidContainer>
	);
}
