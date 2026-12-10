import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const ChatLauncher = styled.button`
	position: fixed;
	right: 28px;
	bottom: 28px;
	width: 84px;
	height: 84px;
	padding: 0;
	border: 0;
	border-radius: 50%;
	background: transparent;
	cursor: pointer;
	z-index: 10000;
	filter: drop-shadow(0 14px 22px rgba(0, 0, 0, 0.28));
	transition: transform 0.22s ease, filter 0.22s ease;

	&:hover {
		transform: translateY(-4px) scale(1.02);
		filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.34));
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		pointer-events: none;
	}

	@media (max-width: 601px) {
		right: 16px;
		bottom: 92px;
		width: 68px;
		height: 68px;
	}
`;

const ChatPanel = styled.section`
	position: fixed;
	right: 28px;
	bottom: 124px;
	width: 360px;
	height: 510px;
	display: flex;
	flex-direction: column;
	overflow: hidden;
	border-radius: 18px;
	border: 1px solid ${(props) =>
		props.theme.name === "dark" ? "rgba(255,255,255,0.12)" : "rgba(54,47,47,0.12)"};
	background: ${(props) => props.theme.colors.backgroundPage};
	box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
	z-index: 10001;

	@media (max-width: 601px) {
		right: 12px;
		bottom: 168px;
		width: calc(100vw - 24px);
		height: min(520px, calc(100vh - 190px));
	}
`;

const ChatHeader = styled.header`
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 64px;
	padding: 0 18px;
	border-bottom: 1px solid ${(props) =>
		props.theme.name === "dark" ? "rgba(255,255,255,0.08)" : "rgba(54,47,47,0.08)"};

	div {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	img {
		width: 38px;
		height: 38px;
		object-fit: contain;
	}

	strong {
		display: block;
		color: ${(props) => props.theme.colors.title};
		font-size: 14px;
	}

	span {
		display: block;
		margin-top: 2px;
		color: ${(props) => props.theme.colors.branding};
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1.2px;
	}

	button {
		width: 32px;
		height: 32px;
		border: 0;
		border-radius: 50%;
		background: ${(props) => props.theme.colors.backgroundSecondary};
		color: ${(props) => props.theme.colors.title};
		cursor: pointer;
		font-size: 20px;
		line-height: 1;
	}
`;

const Messages = styled.div`
	flex: 1;
	overflow-y: auto;
	padding: 16px;
`;

const Message = styled.div`
	max-width: 84%;
	margin-bottom: 10px;
	padding: 11px 13px;
	border-radius: 12px;
	font-size: 13px;
	line-height: 1.55;
	white-space: pre-wrap;

	&.user {
		margin-left: auto;
		background: ${(props) => props.theme.colors.branding};
		color: ${(props) => props.theme.colors.contrastText};
		border-bottom-right-radius: 3px;
	}

	&.assistant {
		background: ${(props) => props.theme.colors.backgroundSecondary};
		color: ${(props) => props.theme.colors.body};
		border-bottom-left-radius: 3px;
	}
`;

const ChatForm = styled.form`
	display: flex;
	gap: 8px;
	padding: 12px;
	border-top: 1px solid ${(props) =>
		props.theme.name === "dark" ? "rgba(255,255,255,0.08)" : "rgba(54,47,47,0.08)"};

	input {
		flex: 1;
		min-width: 0;
		height: 42px;
		border: 1px solid ${(props) =>
			props.theme.name === "dark" ? "rgba(255,255,255,0.12)" : "rgba(54,47,47,0.14)"};
		border-radius: 8px;
		padding: 0 12px;
		background: ${(props) => props.theme.colors.backgroundSecondary};
		color: ${(props) => props.theme.colors.title};
		font-family: inherit;
	}

	button {
		width: 42px;
		height: 42px;
		border: 0;
		border-radius: 8px;
		background: ${(props) => props.theme.colors.branding};
		color: ${(props) => props.theme.colors.contrastText};
		cursor: pointer;
		font-weight: 800;
	}

	button:disabled {
		opacity: 0.55;
		cursor: wait;
	}
`;

export default function PortfolioChatbot() {
	const [open, setOpen] = useState(false);
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(false);
	const [messages, setMessages] = useState([
		{
			role: "assistant",
			content: "Hi! Ask me about Lahiru's experience, skills, projects or contact details.",
		},
	]);
	const messagesEndRef = useRef(null);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, loading]);

	const sendMessage = async (event) => {
		event.preventDefault();
		const content = input.trim();
		if (!content || loading) return;

		const nextMessages = [...messages, { role: "user", content }];
		setMessages(nextMessages);
		setInput("");
		setLoading(true);

		try {
			const response = await fetch("/api/chat", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ messages: nextMessages }),
			});
			const data = await response.json();
			if (!response.ok) throw new Error(data.error || "Unable to send message.");
			setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
		} catch (error) {
			setMessages([
				...nextMessages,
				{
					role: "assistant",
					content: error.message || "I could not answer right now. Please try again.",
				},
			]);
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			{open && (
				<ChatPanel aria-label="Portfolio assistant">
					<ChatHeader>
						<div>
							<img src="/img/chatbot.png" alt="" />
							<p>
								<strong>LK Assistant</strong>
								<span>Online</span>
							</p>
						</div>
						<button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
							&times;
						</button>
					</ChatHeader>
					<Messages>
						{messages.map((message, index) => (
							<Message key={`${message.role}-${index}`} className={message.role}>
								{message.content}
							</Message>
						))}
						{loading && <Message className="assistant">Thinking...</Message>}
						<div ref={messagesEndRef} />
					</Messages>
					<ChatForm onSubmit={sendMessage}>
						<input
							value={input}
							onChange={(event) => setInput(event.target.value)}
							placeholder="Ask about my experience..."
							aria-label="Chat message"
							maxLength={2000}
						/>
						<button type="submit" disabled={loading} aria-label="Send message">
							&rarr;
						</button>
					</ChatForm>
				</ChatPanel>
			)}
			<ChatLauncher
				type="button"
				onClick={() => setOpen((current) => !current)}
				aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
				title="Chat with LK Assistant"
			>
				<img src="/img/chatbot.png" alt="LK portfolio assistant" />
			</ChatLauncher>
		</>
	);
}
