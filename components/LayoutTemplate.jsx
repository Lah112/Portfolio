import React, { useContext, useEffect, useState } from "react";

// Third-party
import Link from "next/link";
import styled from "styled-components";
import Fade from "react-reveal/Fade";

// Components
import SwitchThemeButton from "@/components/SwitchThemeButton";
import profile from "@/config/profile";
import PortfolioChatbot from "@/components/PortfolioChatbot";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Icons (SVG inlined as components – no extra dep)
const GithubIcon = () => (
	<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
		<path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
	</svg>
);

const LinkedinIcon = () => (
	<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
		<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
	</svg>
);

/* ─────────────────────────────────────────
   Layout shells
───────────────────────────────────────── */
const Main = styled.main`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 100%;
	background-color: ${(props) => props.theme.colors.backgroundPage};
`;

const ContainerPage = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 100%;
`;

/* ─────────────────────────────────────────
   Header bar
───────────────────────────────────────── */
const HeaderContainer = styled.header`
	display: flex;
	align-items: center;
	justify-content: space-between;
	width: 100%;
	height: 68px;
	position: fixed;
	top: 0;
	z-index: 100;
	padding: 0 48px;
	box-sizing: border-box;

	backdrop-filter: saturate(200%) blur(24px);
	-webkit-backdrop-filter: saturate(200%) blur(24px);
	background-color: ${(props) =>
		props.theme.name === "dark"
			? "rgba(14, 14, 14, 0.76)"
			: "rgba(255, 255, 255, 0.82)"};

	border-bottom: 1px solid
		${(props) =>
			props.scrolled
				? props.theme.name === "dark"
					? "rgba(255,255,255,0.07)"
					: "rgba(0,0,0,0.08)"
				: "transparent"};
	transition: border-color 0.4s ease, background-color 0.4s ease;

	/* Branding accent line */
	&::after {
		content: "";
		position: absolute;
		bottom: 0;
		left: 48px;
		right: 48px;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent 0%,
			${(props) => props.theme.colors.branding} 30%,
			${(props) => props.theme.colors.branding} 70%,
			transparent 100%
		);
		opacity: ${(props) => (props.scrolled ? 0.5 : 0)};
		transition: opacity 0.4s ease;
	}

	@media (max-width: 600px) {
		padding: 0 20px;
	}
`;

/* ─────────────────────────────────────────
   Code-style logo  <LK />
───────────────────────────────────────── */
const LogoContainer = styled.div`
	display: flex;
	align-items: center;
	gap: 10px;
	cursor: pointer;
	user-select: none;
	flex-shrink: 0;
	text-decoration: none;
`;

const LogoCode = styled.span`
	font-family: "Courier New", Courier, monospace;
	font-size: 20px;
	font-weight: 700;
	line-height: 1;
	white-space: nowrap;

	.bracket {
		color: ${(props) => props.theme.colors.branding};
		font-weight: 900;
	}

	.initials {
		color: ${(props) => props.theme.colors.title};
		font-weight: 900;
		letter-spacing: 1px;
	}

	.slash {
		color: ${(props) => props.theme.colors.branding};
		font-weight: 900;
		opacity: 0.7;
	}

	@media (max-width: 900px) {
		font-size: 17px;
	}
`;

const LogoWordmark = styled.div`
	display: flex;
	flex-direction: column;
	gap: 2px;

	@media (max-width: 768px) {
		display: none;
	}
`;

const LogoName = styled.span`
	font-size: 14px;
	font-weight: 700;
	letter-spacing: 0.3px;
	color: ${(props) => props.theme.colors.title};
	line-height: 1.1;
`;

const LogoRole = styled.span`
	font-size: 9px;
	font-weight: 600;
	letter-spacing: 2px;
	text-transform: uppercase;
	color: ${(props) => props.theme.colors.branding};
	line-height: 1;
	opacity: 0.8;
`;

/* ─────────────────────────────────────────
   Nav links
───────────────────────────────────────── */
const NavDivider = styled.div`
	width: 1px;
	height: 26px;
	background: ${(props) =>
		props.theme.name === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"};
	margin: 0 6px;
	flex-shrink: 0;

	@media (max-width: 600px) {
		display: none;
	}
`;

const NavbarOptionContainer = styled.nav`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 2px;

	@media (max-width: 600px) {
		display: none;
	}
`;

const NavbarOption = styled.span`
	position: relative;
	display: inline-flex;
	align-items: center;
	gap: 5px;
	padding: 6px 13px;
	border-radius: 6px;
	font-size: 11px;
	font-weight: 700;
	letter-spacing: 1.6px;
	text-transform: uppercase;
	text-decoration: none;
	color: ${(props) => props.theme.colors.subtitle};
	transition: color 0.25s ease, background-color 0.25s ease;
	cursor: pointer;

	/* leading dot */
	&::before {
		content: "";
		display: inline-block;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: ${(props) => props.theme.colors.branding};
		opacity: 0;
		transform: scale(0);
		transition: opacity 0.25s ease, transform 0.25s ease;
		flex-shrink: 0;
	}

	/* underline sweep */
	&::after {
		content: "";
		position: absolute;
		bottom: 2px;
		left: 13px;
		right: 13px;
		height: 1px;
		background: ${(props) => props.theme.colors.branding};
		transform: scaleX(0);
		transform-origin: right;
		transition: transform 0.3s ease;
	}

	&:hover {
		color: ${(props) => props.theme.colors.title};
		background-color: ${(props) =>
			props.theme.name === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"};
	}

	&:hover::before {
		opacity: 1;
		transform: scale(1);
	}

	&:hover::after {
		transform: scaleX(1);
		transform-origin: left;
	}

	@media (max-width: 1400px) {
		font-size: 10.5px;
		padding: 6px 10px;
	}

	@media (max-width: 1100px) {
		font-size: 10px;
		letter-spacing: 1.2px;
		padding: 6px 8px;
	}

	@media (max-width: 900px) {
		font-size: 9.5px;
		letter-spacing: 1px;
		padding: 5px 6px;
	}
`;

/* ─────────────────────────────────────────
   Right-side social icon buttons
───────────────────────────────────────── */
const RightControls = styled.div`
	display: flex;
	align-items: center;
	gap: 8px;
	flex-shrink: 0;

	@media (max-width: 600px) {
		gap: 6px;
	}
`;

const SocialIconBtn = styled.a`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 6px;
	height: 32px;
	padding: 0 12px;
	border-radius: 6px;
	border: 1px solid
		${(props) =>
			props.theme.name === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"};
	background: transparent;
	text-decoration: none;
	cursor: pointer;
	transition: all 0.22s ease;

	svg {
		width: 14px;
		height: 14px;
		color: ${(props) => props.theme.colors.subtitle};
		transition: color 0.22s ease;
		flex-shrink: 0;
	}

	.label {
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 1.4px;
		text-transform: uppercase;
		color: ${(props) => props.theme.colors.subtitle};
		transition: color 0.22s ease;
		white-space: nowrap;

		@media (max-width: 1024px) {
			display: none;
		}
	}

	&:hover {
		border-color: ${(props) => props.theme.colors.branding};
		background: ${(props) =>
			props.theme.name === "dark"
				? "rgba(254,200,0,0.06)"
				: "rgba(254,200,0,0.08)"};
		box-shadow: 0 0 10px
			${(props) =>
				props.theme.name === "dark"
					? "rgba(254,200,0,0.14)"
					: "rgba(254,200,0,0.18)"};
	}

	&:hover svg,
	&:hover .label {
		color: ${(props) => props.theme.colors.branding};
	}
`;

/* Mobile theme-only container */
const SwitchMenuContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;

	@media (min-width: 601px) {
		display: none;
	}
`;

/* ─────────────────────────────────────────
   Component
───────────────────────────────────────── */
export default function LayoutTemplate({ children }) {
	const { language } = useContext(SettingsContext);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{ label: language.navbarMenu.labelHome,       href: "#section-home",        delay: 100 },
		{ label: language.navbarMenu.labelServices,   href: "#section-services",    delay: 150 },
		{ label: language.navbarMenu.labelAboutMe,    href: "#section-sobre-mim",   delay: 200 },
		{ label: language.navbarMenu.labelPortifolio, href: "#section-portifolio",  delay: 250 },
		{ label: language.navbarMenu.labelExperience, href: "#section-experiencia", delay: 300 },
		{ label: language.navbarMenu.labelContact,    href: "#section-contact",     delay: 350 },
	];

	return (
		<>
			<HeaderContainer scrolled={scrolled}>

				{/* ── Logo: <LK /> ── */}
				<Fade top delay={80} duration={300}>
					<Link href="#section-home" passHref>
						<LogoContainer>
							<LogoCode>
								<span className="bracket">&lt;</span>
								<span className="initials">{profile.shortBrand}</span>
								<span className="slash"> /</span>
								<span className="bracket">&gt;</span>
							</LogoCode>
							<LogoWordmark>
								<LogoName>{profile.name}</LogoName>
								<LogoRole>{profile.role}</LogoRole>
							</LogoWordmark>
						</LogoContainer>
					</Link>
				</Fade>

				{/* ── Desktop nav ── */}
				<NavbarOptionContainer>
					<NavDivider />
					{navLinks.map(({ label, href, delay }) => (
						<Fade top delay={delay} duration={250} key={href}>
							<Link href={href} passHref>
								<NavbarOption>{label}</NavbarOption>
							</Link>
						</Fade>
					))}
					<NavDivider />
				</NavbarOptionContainer>

				{/* ── Right controls: GitHub · LinkedIn · Research Article · theme ── */}
				<RightControls>
					<Fade top delay={380} duration={250}>
						<SocialIconBtn
							href={profile.githubUrl}
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub"
							title="GitHub"
						>
							<GithubIcon />
							<span className="label">GitHub</span>
						</SocialIconBtn>
					</Fade>

					<Fade top delay={420} duration={250}>
						<SocialIconBtn
							href={profile.linkedinUrl}
							target="_blank"
							rel="noreferrer"
							aria-label="LinkedIn"
							title="LinkedIn"
						>
							<LinkedinIcon />
							<span className="label">LinkedIn</span>
						</SocialIconBtn>
					</Fade>

					<Fade top delay={460} duration={250}>
						<SocialIconBtn
							href="https://www.researchsquare.com/article/rs-11538389/v1"
							target="_blank"
							rel="noreferrer"
							aria-label={language.portifolioPage.researchArticleLabel}
							title={language.portifolioPage.researchArticleLabel}
						>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
								<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
								<path d="M14 2v6h6M8 13h8M8 17h8" />
							</svg>
							<span className="label">{language.portifolioPage.researchArticleLabel}</span>
						</SocialIconBtn>
					</Fade>

					<Fade top delay={500} duration={250}>
						<SwitchThemeButton />
					</Fade>
				</RightControls>

				{/* ── Mobile: theme toggle only ── */}
				<SwitchMenuContainer>
					<SwitchThemeButton />
				</SwitchMenuContainer>

			</HeaderContainer>

			<Main>
				<ContainerPage>{children}</ContainerPage>
			</Main>
			<PortfolioChatbot />
		</>
	);
}
