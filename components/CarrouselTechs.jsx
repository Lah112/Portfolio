import React from "react";
import Marquee from "react-fast-marquee";
import styled, { useTheme } from "styled-components";

import { Amazonaws } from "@styled-icons/simple-icons/Amazonaws";
import { Firebase } from "@styled-icons/boxicons-logos/Firebase";
import { Mongodb } from "@styled-icons/simple-icons/Mongodb";
import { Postgresql } from "@styled-icons/simple-icons/Postgresql";
import { Sqlite } from "@styled-icons/simple-icons/Sqlite";
import { Javascript } from "@styled-icons/boxicons-logos/Javascript";
import { Java } from "@styled-icons/fa-brands/Java";
import { ReactLogo } from "@styled-icons/boxicons-logos/ReactLogo";
import { Nextdotjs } from "@styled-icons/simple-icons/Nextdotjs";
import { Python } from "@styled-icons/boxicons-logos/Python";
import { Css3 } from "@styled-icons/boxicons-logos/Css3";
import { Html5 } from "@styled-icons/boxicons-logos/Html5";
import { Git } from "@styled-icons/boxicons-logos/Git";
import { GithubOutline } from "@styled-icons/evaicons-outline/GithubOutline";
import { Api } from "@styled-icons/material-rounded/Api";
import { Oracle } from "@styled-icons/simple-icons/Oracle";
import { Mysql } from "@styled-icons/simple-icons/Mysql";
import { Linux } from "@styled-icons/fa-brands/Linux";
import { Android } from "@styled-icons/boxicons-logos/Android";
import { Ios } from "@styled-icons/simple-icons/Ios";
import { Robot } from "@styled-icons/fa-solid/Robot";

const Carrousel = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: row;
	width: 100%;
	margin-top: 5px;
	margin-bottom: 5px;

	.slide {
		margin: 12px;
	}

	.slide svg {
		width: 72px;
		height: 72px;
		color: ${(props) => (props.colorIcon == "brand" ? props.theme.colors.branding : props.theme.colors.backgroundSecondary)};
		transition: all 0.3s ease;
	}

	.slide svg:hover {
		color: ${(props) => props.theme.colors.branding};
	}

	@media (max-width: 1200px) {
		.slide svg {
			width: 54px;
			height: 54px;
		}
	}

	@media (max-width: 600px) {
		.slide svg {
			width: 38px;
			height: 38px;
		}
	}
`;

export default function CarrouselTechs(props) {
	const theme = useTheme();
	const { direction, colorIcon, speed } = props;

	return (
		<Marquee autoFill gradient loop={0} gradientColor={theme.colors.backgroundPageRgb} direction={direction} speed={speed}>
			<Carrousel colorIcon={colorIcon}>
				<div className="slide"><Java /></div>
				<div className="slide"><Python /></div>
				<div className="slide"><Oracle /></div>
				<div className="slide"><Mysql /></div>
				<div className="slide"><Postgresql /></div>
				<div className="slide"><Mongodb /></div>
				<div className="slide"><Sqlite /></div>
				<div className="slide"><ReactLogo /></div>
				<div className="slide"><Nextdotjs /></div>
				<div className="slide"><Javascript /></div>
				<div className="slide"><Html5 /></div>
				<div className="slide"><Css3 /></div>
				<div className="slide"><Amazonaws /></div>
				<div className="slide"><Linux /></div>
				<div className="slide"><Git /></div>
				<div className="slide"><GithubOutline /></div>
				<div className="slide"><Api /></div>
				<div className="slide"><Robot /></div>
				<div className="slide"><Firebase /></div>
				<div className="slide"><Android /></div>
				<div className="slide"><Ios /></div>
			</Carrousel>
		</Marquee>
	);
}
