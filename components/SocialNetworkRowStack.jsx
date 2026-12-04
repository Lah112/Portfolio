import styled from "styled-components";

import { MailSend } from "@styled-icons/boxicons-regular/MailSend";
import { LogoWhatsapp } from "@styled-icons/ionicons-solid/LogoWhatsapp";
import { LinkedinSquare } from "@styled-icons/boxicons-logos/LinkedinSquare";
import { Github } from "@styled-icons/bootstrap/Github";
import profile from "@/config/profile";

const SocialMediaContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: row;

	@media (max-width: 600px) {
		width: 100%;
		margin-bottom: 20px;
	}
`;

const ButtonSocialMediaIcon = styled.a`
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 8px;
	width: 36px;
	height: 36px;
	transition: all 0.15s ease;
	border-radius: 4px;
	background-color: ${(props) => props.theme.colors.backgroundSecondary};

	&:hover {
		cursor: pointer;
		border: 2px solid ${(props) => props.theme.colors.branding};
		transform: scale(1.1);
	}

	&:active {
		opacity: 0.5;
	}

	svg {
		color: ${(props) => props.theme.colors.branding};
		width: 20px;
		height: 20px;
		transition: all 0.3s ease;
	}

	@media (max-width: 600px) {
		margin-left: 3px;
		margin-right: 3px;
	}
`;

export default function SocialNetworkRowStack() {
	return (
		<SocialMediaContainer>
			<ButtonSocialMediaIcon href={`mailto:${profile.email}`} target="_blank" rel="noreferrer" aria-label="Email" title={profile.email}>
				<MailSend />
			</ButtonSocialMediaIcon>

			<ButtonSocialMediaIcon href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
				<LinkedinSquare />
			</ButtonSocialMediaIcon>

			<ButtonSocialMediaIcon
				href={`https://wa.me/${profile.whatsappNumber}?text=Hello%20Lahiru,%20I%20visited%20your%20portfolio!`}
				target="_blank"
				rel="noreferrer"
				aria-label="WhatsApp"
				title={profile.phone}>
				<LogoWhatsapp />
			</ButtonSocialMediaIcon>

			{profile.githubUsername && (
				<ButtonSocialMediaIcon href={`https://github.com/${profile.githubUsername}`} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
					<Github />
				</ButtonSocialMediaIcon>
			)}
		</SocialMediaContainer>
	);
}
