import React, { useState, createContext } from "react";
import { ThemeProvider } from "styled-components";

// Themes
import { darkTheme, lightTheme } from "@/styles/Theme";

// English localization
import enusJson from "@/config/localization/enus.json";

export const SettingsContext = createContext({});

const themesMap = {
	dark: darkTheme,
	light: lightTheme,
};

export default function SettingsProvider({ children }) {
	const [theme, setTheme] = useState(darkTheme);

	function changeTheme(newTheme) {
		setTheme(themesMap[newTheme] || darkTheme);
	}

	const language = enusJson;

	return (
		<SettingsContext.Provider value={{ changeTheme, theme, language }}>
			<ThemeProvider theme={theme}>{children}</ThemeProvider>
		</SettingsContext.Provider>
	);
}
