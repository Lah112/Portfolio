import React from "react";

// Pages
import SobreMimPage from "./sobre-mim";
import PortfolioPage from "./portfolio";
import ExperienciaPage from "./experiencia";
import HomePage from "./homepage";
import Faq from "./faq";
import Contact from "./contact";

// Components
import ServicesOffer from "@/components/ServicesOffer";
import FooterPage from "@/components/FooterPage";
import CarrouselTechsDivContainer from "@/components/CarrouselTechsDivContainer";
import SatisfactionIndicators from "@/components/SatisfactionIndicators";

let flagMessage = false;
export default function Index() {
	function ConsoleMessage() {
		console.log(
			"%cLAHIRU KANISHKA — SOFTWARE ENGINEER",
			"font-family: Lato, sans-serif; font-size: 1.25rem; font-weight: 800; color: #FEC800;"
		);
		console.log(
			"%cColombo, Sri Lanka | Java/Spring Boot, Telecom OSS/BSS, Full-Stack & AI/ML\n" +
				"%cConnect: https://www.linkedin.com/in/kanishka-raterala-b12b00257",
			"font-family: Lato, sans-serif; font-size: 0.95rem; font-weight: 500;",
			"font-family: Lato, sans-serif; font-size: 0.95rem; font-weight: 600; color: #FEC800;"
		);
	}

	if (flagMessage == false && typeof window !== "undefined") {
		ConsoleMessage();
		flagMessage = true;
	}

	return (
		<>
			<HomePage />
			<ServicesOffer />
			<CarrouselTechsDivContainer />
			<SobreMimPage />
			<SatisfactionIndicators />
			<CarrouselTechsDivContainer direction="left" />
			<PortfolioPage />
			<ExperienciaPage />
			<Faq />
			<Contact />
			<FooterPage />
		</>
	);
}
