import React, { useState, useContext } from "react";
import styled from "styled-components";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Icons
import { DarkMode } from "@styled-icons/material-rounded/DarkMode";
import { LightDown } from "@styled-icons/entypo/LightDown";

const ThemeSwitchWrapper = styled.button`
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: row;
	margin-left: 15px;
	cursor: pointer;
	background: ${(props) => props.theme.colors.backgroundSecondary};
	border: 1px solid transparent;
	border-radius: 6px;
	width: 36px;
	height: 36px;
	transition: all 0.2s ease;

	&:hover {
		border-color: ${(props) => props.theme.colors.branding};
	}

	svg {
		width: 22px;
		height: 22px;
		color: ${(props) => props.theme.colors.branding};
		transition: all 0.3s ease;
	}

	&:hover svg {
		transform: scale(1.1);
	}
`;

export default function SwitchThemeButton() {
	const { changeTheme } = useContext(SettingsContext);
	const [isLight, setIsLight] = useState(false);

	function handleToggleTheme() {
		const nextIsLight = !isLight;
		setIsLight(nextIsLight);
		changeTheme(nextIsLight ? "light" : "dark");
	}

	return (
		<ThemeSwitchWrapper type="button" onClick={handleToggleTheme} aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"} title={isLight ? "Dark mode" : "Light mode"}>
			{isLight ? <DarkMode /> : <LightDown />}
		</ThemeSwitchWrapper>
	);
}
