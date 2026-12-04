"use client";
import React, { useContext } from "react";
import styled from "styled-components";
import ScrollAnimation from "react-animate-on-scroll";

// Context
import { SettingsContext } from "@/context/SettingsContext";

const SectionSatisfactionIndicators = styled.section`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	padding: 60px 0;
	width: 100%;

	@media (max-width: 1600px) {
		width: 85%;
	}
`;

const WrapperStatistics = styled.div`
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	grid-template-rows: 1fr;
	grid-column-gap: 20px;
	gap: 24px;

	@media (max-width: 1200px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (max-width: 601px) {
		grid-template-columns: repeat(1, 1fr);
	}
`;

const NumberStatWrapper = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: flex-start;
	flex-direction: column;
	max-width: 300px;

	span {
		color: ${(props) => props.theme.colors.body};
		text-align: left;
		margin-top: 10px;
	}

	.number {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: row;

		.accent {
			font-size: 36px;
			font-weight: 900;
			color: ${(props) => props.theme.colors.branding};
			margin-left: 4px;
			margin-right: 4px;
		}

		.stat-number {
			color: ${(props) => props.theme.colors.title};
			font-size: 44px;
			font-weight: 900;
		}
	}
`;

export default function SatisfactionIndicators() {
	const { language } = useContext(SettingsContext);

	return (
		<SectionSatisfactionIndicators>
			<ScrollAnimation animateIn="fadeIn" animateOnce delay={200}>
				<WrapperStatistics>
					<NumberAnimated prefix="+" number={2} description={language.aboutMePage.stats.stat_1} />
					<NumberAnimated prefix="+" number={10} description={language.aboutMePage.stats.stat_2} />
					<NumberAnimated number={18} suffix="mo" description={language.aboutMePage.stats.stat_3} />
					<NumberAnimated prefix="+" number={6} description={language.aboutMePage.stats.stat_4} />
				</WrapperStatistics>
			</ScrollAnimation>
		</SectionSatisfactionIndicators>
	);
}

function NumberAnimated({ prefix, number, suffix, description }) {
	return (
		<NumberStatWrapper>
			<div className="number">
				{prefix && <span className="accent">{prefix}</span>}
				<span className="stat-number">{number}</span>
				{suffix && <span className="accent">{suffix}</span>}
			</div>

			<span>{description}</span>
		</NumberStatWrapper>
	);
}
