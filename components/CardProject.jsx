import React, { useContext } from "react";
import styled from "styled-components";
import Image from "next/image";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Icons
import { GithubOutline, ExternalLinkOutline } from "@styled-icons/evaicons-outline";
import { TextboxMore } from "@styled-icons/fluentui-system-regular/TextboxMore";
import { CodeBlock } from "@styled-icons/boxicons-regular/CodeBlock";

const Card = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	flex-direction: column;
	width: 100%;
	height: 100%;
	background-color: ${(props) => props.theme.colors.backgroundSecondary};
	border-radius: 6px;
	border: 2px solid transparent;
	transition: all 0.3s ease;

	&:hover {
		border-color: ${(props) => props.theme.colors.branding};

		.image img,
		.image .fallback-banner svg {
			transition: transform 0.3s ease;
			transform: scale(1.12);
		}
	}

	.created-at {
		color: ${(props) => props.theme.colors.body};
		font-size: 13px;
		font-weight: 400;
		margin-top: 8px;
		display: block;
	}

	.project-type {
		display: flex;
		align-items: flex-start;
		justify-content: flex-start;
		flex-direction: row;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 5px;
		margin-bottom: 5px;

		span {
			color: ${(props) => props.theme.colors.background};
			background-color: ${(props) => props.theme.colors.branding};
			border-radius: 90px;
			padding: 2px 10px;
			font-size: 11px;
			font-weight: 900;
		}
	}

	.image {
		position: relative;
		width: 100%;
		height: 180px;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		border-top-left-radius: 4px;
		border-top-right-radius: 4px;
		background: linear-gradient(135deg, ${(props) => props.theme.colors.backgroundPage} 0%, ${(props) => props.theme.colors.backgroundTertiary} 100%);

		img {
			transition: transform 0.3s ease;
			transform: scale(1);
		}
	}

	.fallback-banner {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		gap: 10px;
		padding: 16px;
		background: radial-gradient(circle at top right, rgba(254, 200, 0, 0.16), transparent 60%),
			linear-gradient(135deg, ${(props) => props.theme.colors.backgroundPage} 0%, ${(props) => props.theme.colors.backgroundTertiary} 100%);

		svg {
			width: 48px;
			height: 48px;
			color: ${(props) => props.theme.colors.branding};
			transition: transform 0.3s ease;
		}

		.banner-tag {
			font-size: 12px;
			font-weight: 800;
			letter-spacing: 1.5px;
			text-transform: uppercase;
			color: ${(props) => props.theme.colors.subtitle};
		}
	}

	.content-padding {
		padding: 14px;
		width: 100%;
	}

	.hr {
		width: 100%;
		border-top: 1px solid ${(props) => props.theme.colors.backgroundTertiary};
	}

	.title {
		font-weight: 700;
		font-size: 17px;
		color: ${(props) => props.theme.colors.title};
		margin-bottom: 10px;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.description-wrapper {
		height: 112px;
		overflow: hidden;
		position: relative;
	}

	.description {
		font-size: 14.5px;
		line-height: 1.48;
		color: ${(props) => props.theme.colors.body};
		letter-spacing: 0.2px;
		display: -webkit-box;
		-webkit-line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.container-buttons {
		display: flex;
		align-items: flex-start;
		justify-content: space-around;
		flex-direction: row;
		width: 100%;
		gap: 10px;

		a,
		div {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 8px 10px;
			border-radius: 4px;
			color: ${(props) => props.theme.colors.branding};
			font-weight: bold;
			width: 100%;
			text-decoration: none;
			cursor: pointer;
			gap: 6px;
			font-size: 13px;
			background-color: ${(props) => props.theme.colors.backgroundTertiary};
			transition: all 0.2s ease;

			svg {
				width: 22px;
				height: 22px;
				color: ${(props) => props.theme.colors.branding};
			}

			&:hover {
				color: ${(props) => props.theme.colors.background};
				background-color: ${(props) => props.theme.colors.branding};

				svg {
					color: ${(props) => props.theme.colors.background};
				}
			}
		}
	}

	.tech-stack {
		display: flex;
		align-items: center;
		justify-content: flex-start;
		flex-wrap: wrap;
		min-height: 28px;

		svg {
			width: 22px;
			height: 22px;
			margin-right: 6px;
			color: ${(props) => props.theme.colors.inactiveTitle};
			transition: all 0.3s ease;
		}
	}
`;

export default function CardProject({ title, description, typeProject, techs, createdAt, liveDemoUrl, liveDemoLabel, sourceCodeLink, imageSourcePath, bannerIcon, handleModal }) {
	const { language } = useContext(SettingsContext);

	return (
		<Card>
			<div className="image">
				{imageSourcePath ? (
					<Image
						src={imageSourcePath}
						alt={`Project preview: ${title}`}
						layout="fill"
						objectFit="cover"
						unoptimized={imageSourcePath.endsWith(".svg")}
					/>
				) : (
					<div className="fallback-banner">
						{bannerIcon || <CodeBlock />}
						<span className="banner-tag">{typeProject?.join(" · ")}</span>
					</div>
				)}
			</div>

			<div className="content-padding">
				<h4 className="title" title={title}>
					{title}
				</h4>

				<div className="project-type">
					{typeProject?.map((chip, index) => (
						<span key={index}>{chip}</span>
					))}
				</div>

				<span className="created-at">
					{language.portifolioPage.createdLabel}: {createdAt}
				</span>
			</div>

			<div className="hr" />

			<div className="content-padding description-wrapper">
				<p className="description">{description}</p>
			</div>

			<div className="hr" />

			<div className="content-padding">
				<div className="tech-stack">
					{techs?.map((icone, i) => (
						<div key={i}>{icone}</div>
					))}
				</div>
			</div>

			<div className="hr" />

			<div className="content-padding">
				<div className="container-buttons">
					{liveDemoUrl != null && (
						<a href={liveDemoUrl} target="_blank" rel="noreferrer" aria-label={liveDemoLabel || language.portifolioPage.demoLabel}>
							<ExternalLinkOutline />
							<span>{liveDemoLabel || language.portifolioPage.demoLabel}</span>
						</a>
					)}

					{sourceCodeLink != null && (
						<a href={sourceCodeLink} target="_blank" rel="noreferrer" aria-label="Source code">
							<GithubOutline />
							<span>{language.portifolioPage.sourceCodeLabel}</span>
						</a>
					)}

					<div onClick={handleModal} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && handleModal()}>
						<TextboxMore />
						<span>Details</span>
					</div>
				</div>
			</div>
		</Card>
	);
}
