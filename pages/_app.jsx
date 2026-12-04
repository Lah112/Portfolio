import "../styles/font.css";
import { Analytics } from "@vercel/analytics/react";
import GlobalStyle from "../styles/globalStyle";
import LayoutTemplate from "../components/LayoutTemplate";
import CustomCursor from "../components/CustomCursor";

import SettingsContext from "@/context/SettingsContext";

function MyApp({ Component, pageProps }) {
	return (
		<SettingsContext>
			<Analytics />
			<GlobalStyle />
			<CustomCursor />
			<LayoutTemplate>
				<Component {...pageProps} />
			</LayoutTemplate>
		</SettingsContext>
	);
}

export default MyApp;
