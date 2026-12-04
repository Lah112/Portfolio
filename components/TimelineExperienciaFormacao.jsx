import React, { useContext } from "react";
import styled, { useTheme } from "styled-components";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

// Context
import { SettingsContext } from "@/context/SettingsContext";

// Icons
import { School } from "@styled-icons/ionicons-outline/School";
import { LearningApp } from "@styled-icons/fluentui-system-filled/LearningApp";
import { Work } from "@styled-icons/material-rounded/Work";

const LearningAppIcon = styled(LearningApp)`
	color: ${(props) => props.theme.colors.background};
	width: 34px;
	height: 34px;
`;

const SchoolIcon = styled(School)`
	color: ${(props) => props.theme.colors.background};
	width: 34px;
	height: 34px;
`;

const WorkIcon = styled(Work)`
	color: ${(props) => props.theme.colors.background};
	width: 34px;
	height: 34px;
`;

const TimelineContent = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: center;
	flex-direction: column;
	gap: 6px;
`;

const DateBadge = styled.h3`
	color: ${(props) => props.theme.colors.branding};
	padding: 2px 10px;
	border-radius: 4px;
	border: 2px solid ${(props) => props.theme.colors.branding};
	margin-bottom: 6px;
	font-size: 14px;
`;

const BoldText = styled.h4`
	color: ${(props) => props.theme.colors.title};
	font-weight: 800;
	margin: 2px 0;
	font-size: 15px;
	line-height: 1.45;
	span {
		font-weight: 400;
		color: ${(props) => props.theme.colors.body};
	}
`;

const BulletList = styled.ul`
	margin: 4px 0 6px 18px;
	color: ${(props) => props.theme.colors.body};
	font-size: 14px;
	line-height: 1.5;

	li {
		margin-bottom: 4px;
	}
`;

export default function TimelineExperienciaFormacao() {
	const { language } = useContext(SettingsContext);
	const theme = useTheme();
	const tl = language.experiencePage.timeline;

	const cardStyle = {
		borderBottom: `4px solid ${theme.colors.branding}`,
		boxShadow: "none",
		backgroundColor: theme.colors.backgroundSecondary,
	};
	const iconStyle = {
		background: theme.colors.branding,
		color: theme.colors.background,
		boxShadow: "none",
	};
	const arrowStyle = {
		borderRight: `7px solid ${theme.colors.backgroundSecondary}`,
	};

	return (
		<VerticalTimeline lineColor={theme.colors.branding}>
			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<SchoolIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>2026</DateBadge>
					<BoldText>
						{tl.labelCategory}: <span>{tl.labelResearch}</span>
					</BoldText>
					<BoldText>
						{tl.labelTitle}: <span>Transformer-Based AI System for Real-Time Two-Way Deaf–Hearing Communication</span>
					</BoldText>
					<BoldText>
						{tl.labelInstitution}: <span>Accepted at ICAC 2026 International Conference &amp; COMDEM International Journal</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<WorkIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>Feb 2025 – Aug 2025</DateBadge>
					<BoldText>
						{tl.labelCompany}: <span>Gamage Recruiters (Pvt) Ltd, Colombo</span>
					</BoldText>
					<BoldText>
						{tl.labelPosition}: <span>Trainee Software Engineer</span>
					</BoldText>
					<BulletList>
						<li>Built Python data preprocessing pipelines and performed exploratory data analysis and feature engineering.</li>
						<li>Developed, trained, and evaluated ML models with Scikit-learn and TensorFlow using appropriate evaluation metrics.</li>
						<li>Carried out functional and integration testing, investigated issues, and documented workflows in Git/GitHub.</li>
					</BulletList>
					<BoldText>
						{tl.labelTech}: <span>Python, Pandas, NumPy, Scikit-learn, TensorFlow, SQL, Git/GitHub</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<WorkIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>Feb 2023 – Aug 2024</DateBadge>
					<BoldText>
						{tl.labelCompany}: <span>Mobitel (Pvt) Ltd, Colombo</span>
					</BoldText>
					<BoldText>
						{tl.labelPosition}: <span>Trainee Software Engineer</span>
					</BoldText>
					<BulletList>
						<li>Built and enhanced Java/Spring Boot backend features for messaging and account-management systems with RBAC and encryption.</li>
						<li>Integrated and troubleshot REST and SOAP web services across enterprise systems.</li>
						<li>Monitored alarms and logs, performed production incident RCA, and resolved mSMS Premier monthly billing discrepancies via SQL.</li>
						<li>Deployed and maintained applications on Linux staging/production servers using Git and Jenkins CI/CD.</li>
					</BulletList>
					<BoldText>
						{tl.labelTech}: <span>Java, Spring Boot, SQL, MySQL, Linux, Bash, REST, SOAP, JSP, Servlets, Git, Jenkins, Tomcat/WebLogic</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<SchoolIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>Education</DateBadge>
					<BoldText>
						{tl.labelInstitution}: <span>Sri Lanka Institute of Information Technology (SLIIT), Sri Lanka</span>
					</BoldText>
					<BoldText>
						{tl.labelCategory}: <span>{tl.labelBachelorDegree}</span>
					</BoldText>
					<BoldText>
						{tl.labelTitle}: <span>BSc (Hons) in Information Technology – Specialisation in Software Engineering (Second Class Division)</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<LearningAppIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>Cloud &amp; Telecom Certs</DateBadge>
					<BoldText>
						{tl.labelCategory}: <span>{tl.labelCertification}</span>
					</BoldText>
					<BulletList>
						<li>AWS Certified Cloud Practitioner (CLF-C02)</li>
						<li>AWS for SAP Cloud ERP Learning Plan</li>
						<li>LFS111: Open Source and the 5G Transition (Linux Foundation)</li>
						<li>IBM Process Controls</li>
					</BulletList>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement className="vertical-timeline-element--work" contentStyle={cardStyle} iconStyle={iconStyle} icon={<LearningAppIcon />} contentArrowStyle={arrowStyle}>
				<TimelineContent>
					<DateBadge>Networking &amp; Security Certs</DateBadge>
					<BoldText>
						{tl.labelInstitution}: <span>Cisco Networking Academy</span>
					</BoldText>
					<BulletList>
						<li>Endpoint Security &amp; Network Defense</li>
						<li>Networking Devices and Initial Configuration</li>
						<li>Network Support and Security</li>
						<li>Network Addressing and Basic Troubleshooting</li>
					</BulletList>
				</TimelineContent>
			</VerticalTimelineElement>
		</VerticalTimeline>
	);
}
