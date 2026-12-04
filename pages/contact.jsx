import React, { useContext, useState } from "react";
import styled from "styled-components";
import ScrollAnimation from "react-animate-on-scroll";

// Context & Config
import { SettingsContext } from "@/context/SettingsContext";
import profile from "@/config/profile";

// Components
import TitleSection from "@/components/TitleSection";
import SocialNetworkRowStack from "@/components/SocialNetworkRowStack";

// Icons
import { Email } from "@styled-icons/material-rounded/Email";
import { Phone } from "@styled-icons/material-rounded/Phone";
import { LocationOn } from "@styled-icons/material-rounded/LocationOn";
import { ContentCopy } from "@styled-icons/material-rounded/ContentCopy";
import { Check } from "@styled-icons/material-rounded/Check";
import { Send } from "@styled-icons/material-rounded/Send";
import { LogoWhatsapp } from "@styled-icons/ionicons-solid/LogoWhatsapp";

const SectionContact = styled.section`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	flex-direction: column;
	width: 100%;
	padding: 80px 0 40px 0;
	scroll-margin-top: 64px;
`;

const ContactWrapper = styled.div`
	display: grid;
	grid-template-columns: 1fr 1.35fr;
	gap: 28px;
	width: 60%;
	align-items: stretch;

	@media (max-width: 1600px) {
		width: 85%;
	}

	@media (max-width: 960px) {
		grid-template-columns: 1fr;
	}
`;

const Panel = styled.div`
	background-color: ${(props) => props.theme.colors.backgroundSecondary};
	border-radius: 8px;
	padding: 28px;
	border-bottom: 4px solid ${(props) => props.theme.colors.branding};
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	height: 100%;

	h3 {
		color: ${(props) => props.theme.colors.title};
		font-size: 22px;
		font-weight: 800;
		margin-bottom: 10px;
	}

	.panel-desc {
		color: ${(props) => props.theme.colors.body};
		font-size: 15px;
		line-height: 1.55;
		margin-bottom: 24px;
	}
`;

const InfoList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 14px;
	margin-bottom: 24px;
`;

const InfoCard = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	padding: 14px 16px;
	border-radius: 6px;
	background-color: ${(props) => props.theme.colors.backgroundTertiary};
	border: 1px solid transparent;
	transition: border-color 0.2s ease;

	&:hover {
		border-color: ${(props) => props.theme.colors.branding};
	}

	.info-left {
		display: flex;
		align-items: center;
		gap: 14px;
		min-width: 0;
	}

	.icon-box {
		width: 40px;
		height: 40px;
		min-width: 40px;
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(133deg, ${(props) => props.theme.colors.brandingDarker} 0%, ${(props) => props.theme.colors.branding} 100%);

		svg {
			width: 22px;
			height: 22px;
			color: ${(props) => props.theme.colors.background};
		}
	}

	.info-text {
		display: flex;
		flex-direction: column;
		min-width: 0;

		span {
			font-size: 12px;
			font-weight: 700;
			text-transform: uppercase;
			color: ${(props) => props.theme.colors.branding};
			margin-bottom: 2px;
		}

		a,
		p {
			font-size: 14.5px;
			color: ${(props) => props.theme.colors.title};
			text-decoration: none;
			word-break: break-word;
			margin: 0;
		}

		a:hover {
			text-decoration: underline;
		}
	}
`;

const CopyButton = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 5px;
	padding: 6px 10px;
	border-radius: 4px;
	border: 1px solid ${(props) => props.theme.colors.branding};
	background-color: transparent;
	color: ${(props) => props.theme.colors.branding};
	font-size: 12px;
	font-weight: 700;
	cursor: pointer;
	flex-shrink: 0;
	transition: all 0.2s ease;

	svg {
		width: 14px;
		height: 14px;
	}

	&:hover {
		background-color: ${(props) => props.theme.colors.branding};
		color: ${(props) => props.theme.colors.background};
	}
`;

const SocialRowWrap = styled.div`
	display: flex;
	align-items: center;
	justify-content: flex-start;
	padding-top: 8px;
`;

const Form = styled.form`
	display: flex;
	flex-direction: column;
	gap: 16px;
`;

const FormRow = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 14px;

	@media (max-width: 600px) {
		grid-template-columns: 1fr;
	}
`;

const FieldGroup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 6px;

	label {
		font-size: 13px;
		font-weight: 700;
		color: ${(props) => props.theme.colors.title};
	}

	input,
	textarea {
		width: 100%;
		padding: 12px 14px;
		border-radius: 6px;
		border: 1px solid ${(props) => props.theme.colors.backgroundTertiary};
		background-color: ${(props) => props.theme.colors.backgroundPage};
		color: ${(props) => props.theme.colors.title};
		font-family: inherit;
		font-size: 14.5px;
		transition: border-color 0.2s ease;

		&::placeholder {
			color: ${(props) => props.theme.colors.inactiveTitle};
		}

		&:focus {
			border-color: ${(props) => props.theme.colors.branding};
		}
	}

	textarea {
		min-height: 128px;
		resize: vertical;
	}
`;

const ButtonRow = styled.div`
	display: flex;
	align-items: center;
	gap: 12px;
	flex-wrap: wrap;
	margin-top: 4px;
`;

const PrimaryButton = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	padding: 12px 22px;
	border-radius: 4px;
	border: none;
	background-color: ${(props) => props.theme.colors.branding};
	color: ${(props) => props.theme.colors.background};
	font-weight: 800;
	font-size: 15px;
	cursor: pointer;
	transition: opacity 0.2s ease;

	svg {
		width: 18px;
		height: 18px;
	}

	&:hover {
		opacity: 0.85;
	}
`;

const SecondaryButton = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	padding: 11px 20px;
	border-radius: 4px;
	border: 2px solid ${(props) => props.theme.colors.branding};
	background-color: transparent;
	color: ${(props) => props.theme.colors.branding};
	font-weight: 800;
	font-size: 15px;
	cursor: pointer;
	transition: all 0.2s ease;

	svg {
		width: 18px;
		height: 18px;
	}

	&:hover {
		background-color: ${(props) => props.theme.colors.branding};
		color: ${(props) => props.theme.colors.background};
	}
`;

const FeedbackMessage = styled.div`
	padding: 12px 14px;
	border-radius: 6px;
	font-size: 14px;
	line-height: 1.45;
	background-color: ${(props) => (props.isError ? "rgba(229, 62, 62, 0.14)" : "rgba(254, 200, 0, 0.12)")};
	border: 1px solid ${(props) => (props.isError ? "#e53e3e" : props.theme.colors.branding)};
	color: ${(props) => props.theme.colors.title};
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	flex-wrap: wrap;
`;

export default function Contact() {
	const { language } = useContext(SettingsContext);
	const copy = language.contactPage;

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});
	const [copiedField, setCopiedField] = useState("");
	const [status, setStatus] = useState({ type: "", text: "" });

	const handleCopy = async (value, fieldKey) => {
		try {
			await navigator.clipboard.writeText(value);
			setCopiedField(fieldKey);
			setTimeout(() => setCopiedField(""), 2000);
		} catch {
			// Ignore clipboard permission errors in restricted browsers
		}
	};

	const validateForm = () => {
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!formData.name.trim() || !emailPattern.test(formData.email.trim()) || !formData.message.trim()) {
			setStatus({ type: "error", text: copy.validationError });
			return false;
		}
		return true;
	};

	const buildFormattedBody = () => {
		const subjectLine = formData.subject.trim() || `Portfolio inquiry from ${formData.name.trim()}`;
		const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nSubject: ${subjectLine}\n\n${formData.message.trim()}`;
		return { subjectLine, bodyText };
	};

	const handleEmailSubmit = (e) => {
		e.preventDefault();
		if (!validateForm()) return;

		const { subjectLine, bodyText } = buildFormattedBody();
		const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
		window.location.href = mailtoUrl;
		setStatus({ type: "success", text: copy.successBanner });
	};

	const handleWhatsappSubmit = () => {
		if (!validateForm()) return;

		const { subjectLine, bodyText } = buildFormattedBody();
		const waText = `Hello Lahiru,\n\n*${subjectLine}*\n${bodyText}`;
		const waUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(waText)}`;
		window.open(waUrl, "_blank", "noopener,noreferrer");
		setStatus({ type: "success", text: copy.successBanner });
	};

	return (
		<SectionContact id="section-contact">
			<TitleSection title={copy.title} subtitle={copy.subtitle} hasMarginBottom />

			<ContactWrapper>
				<ScrollAnimation animateIn="fadeIn" animateOnce delay={100}>
					<Panel>
						<div>
							<h3>{copy.infoTitle}</h3>
							<p className="panel-desc">{copy.infoDescription}</p>

							<InfoList>
								<InfoCard>
									<div className="info-left">
										<div className="icon-box">
											<Email />
										</div>
										<div className="info-text">
											<span>{copy.emailLabel}</span>
											<a href={`mailto:${profile.email}`}>{profile.email}</a>
										</div>
									</div>
									<CopyButton type="button" onClick={() => handleCopy(profile.email, "email")}>
										{copiedField === "email" ? <Check /> : <ContentCopy />}
										{copiedField === "email" ? copy.copiedLabel : copy.copyLabel}
									</CopyButton>
								</InfoCard>

								<InfoCard>
									<div className="info-left">
										<div className="icon-box">
											<Phone />
										</div>
										<div className="info-text">
											<span>{copy.phoneLabel}</span>
											<a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
										</div>
									</div>
									<CopyButton type="button" onClick={() => handleCopy(profile.phone, "phone")}>
										{copiedField === "phone" ? <Check /> : <ContentCopy />}
										{copiedField === "phone" ? copy.copiedLabel : copy.copyLabel}
									</CopyButton>
								</InfoCard>

								<InfoCard>
									<div className="info-left">
										<div className="icon-box">
											<LocationOn />
										</div>
										<div className="info-text">
											<span>{copy.locationLabel}</span>
											<p>{profile.location}</p>
										</div>
									</div>
								</InfoCard>
							</InfoList>
						</div>

						<SocialRowWrap>
							<SocialNetworkRowStack />
						</SocialRowWrap>
					</Panel>
				</ScrollAnimation>

				<ScrollAnimation animateIn="fadeIn" animateOnce delay={200}>
					<Panel>
						<div>
							<h3>{copy.formTitle}</h3>
							<Form onSubmit={handleEmailSubmit} noValidate>
								<FormRow>
									<FieldGroup>
										<label htmlFor="contact-name">{copy.nameLabel}</label>
										<input
											id="contact-name"
											type="text"
											placeholder={copy.namePlaceholder}
											value={formData.name}
											onChange={(e) => setFormData({ ...formData, name: e.target.value })}
											required
										/>
									</FieldGroup>

									<FieldGroup>
										<label htmlFor="contact-email">{copy.emailFieldLabel}</label>
										<input
											id="contact-email"
											type="email"
											placeholder={copy.emailPlaceholder}
											value={formData.email}
											onChange={(e) => setFormData({ ...formData, email: e.target.value })}
											required
										/>
									</FieldGroup>
								</FormRow>

								<FieldGroup>
									<label htmlFor="contact-subject">{copy.subjectLabel}</label>
									<input
										id="contact-subject"
										type="text"
										placeholder={copy.subjectPlaceholder}
										value={formData.subject}
										onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
									/>
								</FieldGroup>

								<FieldGroup>
									<label htmlFor="contact-message">{copy.messageLabel}</label>
									<textarea
										id="contact-message"
										placeholder={copy.messagePlaceholder}
										value={formData.message}
										onChange={(e) => setFormData({ ...formData, message: e.target.value })}
										required
									/>
								</FieldGroup>

								{status.text && (
									<FeedbackMessage isError={status.type === "error"}>
										<span>{status.text}</span>
										{status.type === "success" && (
											<CopyButton type="button" onClick={() => handleCopy(buildFormattedBody().bodyText, "draft")}>
												{copiedField === "draft" ? <Check /> : <ContentCopy />}
												{copiedField === "draft" ? copy.copiedLabel : copy.copyLabel}
											</CopyButton>
										)}
									</FeedbackMessage>
								)}

								<ButtonRow>
									<PrimaryButton type="submit">
										<Send />
										<span>{copy.sendEmailButton}</span>
									</PrimaryButton>
									<SecondaryButton type="button" onClick={handleWhatsappSubmit}>
										<LogoWhatsapp />
										<span>{copy.sendWhatsappButton}</span>
									</SecondaryButton>
								</ButtonRow>
							</Form>
						</div>
					</Panel>
				</ScrollAnimation>
			</ContactWrapper>
		</SectionContact>
	);
}
