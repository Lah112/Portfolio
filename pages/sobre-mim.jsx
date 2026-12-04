import React, { useEffect, useState, useContext } from "react";

// Context
import { SettingsContext } from "@/context/SettingsContext";
import profile from "@/config/profile";

// Third-party libraries
import styled from "styled-components";
import Image from "next/image";
import ScrollAnimation from "react-animate-on-scroll";

// Custom components
import SocialNetworkRowStack from "@/components/SocialNetworkRowStack";
import TitleSection from "@/components/TitleSection";

// CV PDF
import cvPdf from "../public/pdf/Lahiru_Kanishka_CV.pdf";

const WrapperAboutMe = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 60%;

	@media (max-width: 1600px) {
		width: 85%;
	}

	.container {
		display: flex;
		align-items: flex-start;
		justify-content: flex-start;
		flex-direction: row;
		width: 100%;

		@media (max-width: 900px) {
			align-items: center;
			justify-content: center;
			flex-direction: column;
			width: 100%;
			height: auto;
		}

		.left-view {
			display: flex;
			align-items: flex-start;
			justify-content: flex-start;
			flex-direction: column;
			width: 30%;
			height: 100%;

			@media (max-width: 1200px) {
				width: 45%;
			}

			@media (max-width: 900px) {
				width: 100%;
				align-items: center;
				justify-content: center;
				margin-top: 20px;
			}
		}

		.right-view {
			display: flex;
			align-items: flex-start;
			justify-content: flex-start;
			flex-direction: column;
			width: 70%;
			height: 100%;

			.tech-and-cv {
				display: flex;
				align-items: center;
				justify-content: space-between;

				@media (max-width: 601px) {
					flex-direction: column;
				}
			}

			@media (max-width: 1200px) {
				width: 55%;
			}

			@media (max-width: 900px) {
				width: 100%;
				align-items: flex-start;
				justify-content: flex-start;
				margin-top: 20px;
			}

			h3 {
				color: ${(props) => props.theme.colors.branding};
				font-size: 26px;

				@media (max-width: 900px) {
					font-size: 18px;
				}
			}

			p {
				color: ${(props) => props.theme.colors.body};
				font-size: ${(props) => props.theme.fontSizes.md};
				text-align: justify;
				margin-top: 15px;
				margin-bottom: 15px;

				strong {
					font-weight: 700;
					color: ${(props) => props.theme.colors.branding};
				}

				@media (max-width: 600px) {
					font-size: ${(props) => props.theme.fontSizes.sm};
				}
			}
		}
	}
`;

const GithubStatsCard = styled.div`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	width: 300px;
	height: 420px;
	//border: 2px solid ${(props) => props.theme.colors.backgroundSecondary};
	background-color: ${(props) => props.theme.colors.backgroundPage};
	border-radius: 8px;
	flex-direction: column;
	overflow: hidden;
	position: relative;

	@media (max-width: 601px) {
		width: 100%;
	}

	.image-rounded {
		border-radius: 50%;
	}

	.background {
		width: 100%;
		height: 150px;
		background-color: ${(props) => props.theme.colors.backgroundPage};
	}

	.img {
		width: 140px;
		height: 140px;
		border-radius: 50%;
		border: 5px solid ${(props) => props.theme.colors.branding};
		background-color: ${(props) => props.theme.colors.branding};
		position: absolute;
		top: 30px;
	}

	.content {
		display: flex;
		align-items: center;
		justify-content: flex-start;
		flex-direction: column;
		width: 100%;
		height: 100%;
		padding: 20px;

		h3 {
			color: ${(props) => props.theme.colors.title};
			margin-top: 60px;
		}

		a {
			color: ${(props) => props.theme.colors.body};
			margin-bottom: 20px;
			font-size: 14px;
			margin-top: 5px;
			font-weight: 300;
			text-decoration: none;

			&:hover {
				text-decoration: underline;
			}
		}

		p {
			text-align: center;
			color: ${(props) => props.theme.colors.body};
		}
	}

	.github-stats {
		display: flex;
		align-items: center;
		justify-content: space-evenly;
		width: 90%;
		height: 60px;
		//background: ${(props) => props.theme.colors.backgroundSecondary};
		border-radius: 8px;
		padding: 10px;
		position: absolute;
		bottom: 15px;

		.stats {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;

			p {
				font-size: 18px;
				font-weight: 900;
				color: ${(props) => props.theme.colors.title};
				margin-bottom: 5px;
			}

			span {
				font-size: 10px;
				color: ${(props) => props.theme.colors.body};
			}
		}
	}
`;

const ButtonCV = styled.button`
	z-index: 1;
	position: relative;
	width: 200px;
	height: 44px;
	margin-top: 15px;
	margin-bottom: 15px;
	font-size: ${(props) => props.theme.fontSizes.lg};
	transition: all 0.3s ease;
	border: none;
	text-decoration: none;
	color: ${(props) => props.theme.colors.background};
	border-radius: 4px;
	background-color: ${(props) => props.theme.colors.branding};
	font-weight: 700;
	display: flex;
	align-items: center;
	justify-content: center;

	&:hover {
		cursor: pointer;
		opacity: 0.8;
	}

	@media (max-width: 601px) {
		width: 100%;
	}

	@media (max-width: 425px) {
		width: 100%;
	}
`;

const SectionSobreMim = styled.section`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-direction: column;
	width: 100%;
	scroll-margin-top: 80px;
`;

export default function SobreMim() {
	const { language } = useContext(SettingsContext);
	const [githubUserData, setGithubUserData] = useState(null);

	useEffect(() => {
		if (!profile.githubUsername) return;
		async function fetchGithubStats() {
			try {
				const response = await fetch(`https://api.github.com/users/${profile.githubUsername}`);
				if (!response.ok) return;
				const json = await response.json();
				if (json?.login) {
					setGithubUserData(json);
				}
			} catch {
				// Keep local fallback card on network failure
			}
		}
		fetchGithubStats();
	}, []);

	const handleDownload = () => {
		const link = document.createElement("a");
		link.href = cvPdf;
		link.download = profile.cvFileName;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	const hasGithubStats = Boolean(githubUserData?.login);

	return (
		<SectionSobreMim id="section-sobre-mim">
			<WrapperAboutMe>
				<div className="container">
					<div className="left-view">
						<ScrollAnimation animateIn="fadeIn" animateOnce delay={200}>
							<GithubStatsCard>
								<div className="background" />
								<div className="img">
									<Image src={profile.avatarPath} alt={language.aboutMePage.alt_dev_img} layout="fill" objectFit="cover" objectPosition="top center" className="image-rounded" />
								</div>
								<div className="content">
									<h3>{githubUserData?.name || profile.name}</h3>
									<a href={hasGithubStats ? githubUserData.html_url : profile.linkedinUrl} target="_blank" rel="noreferrer">
										{hasGithubStats ? `@${githubUserData.login}` : profile.location}
									</a>
									<p>{language.aboutMePage.github_card.bio}</p>
									<div className="github-stats">
										<div className="stats">
											<p>{hasGithubStats ? githubUserData.followers : "2+"}</p>
											<span>{hasGithubStats ? language.aboutMePage.github_card.followers : language.aboutMePage.github_card.experienceLabel}</span>
										</div>
										<div className="stats">
											<p>{hasGithubStats ? githubUserData.following : "10+"}</p>
											<span>{hasGithubStats ? language.aboutMePage.github_card.following : language.aboutMePage.github_card.projectsLabel}</span>
										</div>
										<div className="stats">
											<p>{hasGithubStats ? githubUserData.public_repos : "6+"}</p>
											<span>{hasGithubStats ? language.aboutMePage.github_card.repos : language.aboutMePage.github_card.certsLabel}</span>
										</div>
									</div>
								</div>
							</GithubStatsCard>
						</ScrollAnimation>
					</div>
					<div className="right-view">
						<ScrollAnimation animateIn="fadeIn" animateOnce delay={200}>
							<TitleSection title={language.aboutMePage.title} alignTitle="left" />
							<p>{language.aboutMePage.paragraph_one}</p>
							<p>{language.aboutMePage.paragraph_two}</p>
							<p>{language.aboutMePage.paragraph_three}</p>
							<div className="tech-and-cv">
								<SocialNetworkRowStack />
								<ButtonCV onClick={handleDownload}>
									Download CV
								</ButtonCV>
							</div>
						</ScrollAnimation>
					</div>
				</div>
			</WrapperAboutMe>
		</SectionSobreMim>
	);
}
