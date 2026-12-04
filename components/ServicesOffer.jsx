import React, { useContext } from "react";
import styled from "styled-components";
import ScrollAnimation from "react-animate-on-scroll";

// Styled icons
import { Robot } from "@styled-icons/fa-solid/Robot";
import { DesignServices } from "@styled-icons/material-rounded/DesignServices";
import { DesignIdeas } from "@styled-icons/fluentui-system-filled/DesignIdeas";
import { CodeBlock } from "@styled-icons/boxicons-regular/CodeBlock";
import { Api } from "@styled-icons/material-rounded/Api";
import { Amazonaws } from "@styled-icons/simple-icons/Amazonaws";
import { Oracle } from "@styled-icons/simple-icons/Oracle";
import { Linux } from "@styled-icons/fa-brands/Linux";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Components
import { FluidContainer } from "@/styles/ui";
import TitleSection from "@/components/TitleSection";

const SectionServices = styled.section`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-direction: column;
	width: 70%;
	padding: 60px 0;

	@media (max-width: 1500px) {
		width: 80%;
	}

	@media (max-width: 1200px) {
		width: 100%;
	}
`;

const ContainerGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	transition: all 0.3s ease;
	gap: 20px;
	justify-items: center;

	@media (max-width: 1200px) {
		grid-template-columns: repeat(2, 1fr);
		width: 85%;
	}

	@media (max-width: 600px) {
		grid-template-columns: repeat(1, 1fr);
		width: 100%;
		justify-items: left;
	}
`;

const CardService = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	flex-direction: column;
	width: 100%;
	transition: all 0.3s ease;

	.box {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 50px;
		height: 50px;
		border-radius: 8px;
		margin-bottom: 10px;
		background: linear-gradient(133deg, ${(props) => props.theme.colors.brandingDarker} 0%, ${(props) => props.theme.colors.branding} 100%);

		svg {
			color: ${(props) => props.theme.colors.background};
			width: 32px;
			height: 32px;
		}
	}

	h3 {
		color: ${(props) => props.theme.colors.title};
		font-size: 19px;
		font-weight: 900;
		margin-top: 5px;
		margin-bottom: 10px;

		@media (max-width: 900px) {
			font-size: 18px;
		}
	}

	p {
		color: ${(props) => props.theme.colors.body};
		font-size: 15.5px;
		line-height: 1.5;
		font-weight: 400;
		text-align: left;
		word-wrap: break-word;

		@media (max-width: 900px) {
			font-size: 14px;
		}
	}

	@media (max-width: 600px) {
		width: 100%;
		padding: 20px;
	}
`;

export default function ServicesOffer() {
	const { language } = useContext(SettingsContext);
	const cards = language.servicesOffer.cards;

	const items = [
		{ icon: <CodeBlock />, data: cards.development, delay: 100 },
		{ icon: <Api />, data: cards.seo, delay: 200 },
		{ icon: <Robot />, data: cards.ux, delay: 300 },
		{ icon: <DesignIdeas />, data: cards.branding, delay: 400 },
		{ icon: <Oracle />, data: cards.consultancy, delay: 500 },
		{ icon: <DesignServices />, data: cards.mobile_devlopment, delay: 600 },
		{ icon: <Amazonaws />, data: cards.chatbot, delay: 700 },
		{ icon: <Linux />, data: cards.support, delay: 800 },
	];

	return (
		<FluidContainer id="section-services">
			<SectionServices>
				<TitleSection title={language.servicesOffer.title} subtitle={language.servicesOffer.subtitle} hasMarginBottom />

				<ContainerGrid>
					{items.map((item, idx) => (
						<ScrollAnimation animateIn="fadeIn" animateOnce delay={item.delay} key={idx}>
							<CardService>
								<div className="box">{item.icon}</div>
								<h3>{item.data.title}</h3>
								<p>{item.data.contentText}</p>
							</CardService>
						</ScrollAnimation>
					))}
				</ContainerGrid>
			</SectionServices>
		</FluidContainer>
	);
}
