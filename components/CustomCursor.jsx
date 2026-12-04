import React, { useEffect, useRef, useCallback } from "react";
import styled from "styled-components";

/* ── Styled elements ── */
const CursorDot = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: ${(props) => props.theme.colors.branding};
	pointer-events: none;
	z-index: 99999;
	transform: translate(-50%, -50%);
	transition: opacity 0.2s ease, transform 0.1s ease;
	will-change: transform;
`;

const CursorRing = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	width: 36px;
	height: 36px;
	border-radius: 50%;
	border: 1.5px solid ${(props) => props.theme.colors.branding};
	pointer-events: none;
	z-index: 99998;
	transform: translate(-50%, -50%);
	opacity: 0.55;
	transition: opacity 0.3s ease, width 0.25s ease, height 0.25s ease,
		border-color 0.25s ease;
	will-change: transform;
`;

export default function CustomCursor() {
	const dotRef = useRef(null);
	const ringRef = useRef(null);

	/* Ring trails the mouse with a lerp */
	const ring = useRef({ x: 0, y: 0 });
	const mouse = useRef({ x: 0, y: 0 });
	const rafId = useRef(null);

	const lerp = (a, b, t) => a + (b - a) * t;

	const animate = useCallback(() => {
		ring.current.x = lerp(ring.current.x, mouse.current.x, 0.14);
		ring.current.y = lerp(ring.current.y, mouse.current.y, 0.14);

		if (dotRef.current) {
			dotRef.current.style.left = `${mouse.current.x}px`;
			dotRef.current.style.top = `${mouse.current.y}px`;
		}
		if (ringRef.current) {
			ringRef.current.style.left = `${ring.current.x}px`;
			ringRef.current.style.top = `${ring.current.y}px`;
		}

		rafId.current = requestAnimationFrame(animate);
	}, []);

	useEffect(() => {
		/* Hide native cursor globally */
		document.documentElement.style.cursor = "none";

		const onMove = (e) => {
			mouse.current.x = e.clientX;
			mouse.current.y = e.clientY;
		};

		/* Scale up ring over buttons / links / interactive elements */
		const onEnter = () => {
			if (ringRef.current) {
				ringRef.current.style.width = "56px";
				ringRef.current.style.height = "56px";
				ringRef.current.style.opacity = "0.75";
				ringRef.current.style.borderColor = "currentColor"; /* inherits branding */
			}
			if (dotRef.current) {
				dotRef.current.style.transform = "translate(-50%, -50%) scale(0.4)";
			}
		};

		const onLeave = () => {
			if (ringRef.current) {
				ringRef.current.style.width = "36px";
				ringRef.current.style.height = "36px";
				ringRef.current.style.opacity = "0.55";
			}
			if (dotRef.current) {
				dotRef.current.style.transform = "translate(-50%, -50%) scale(1)";
			}
		};

		window.addEventListener("mousemove", onMove, { passive: true });

		/* Delegate: any button, a, [role=button], input, textarea, select */
		const selector = 'a, button, [role="button"], input, textarea, select, label';
		const targets = () => document.querySelectorAll(selector);

		let attached = [];

		const attach = () => {
			attached.forEach(({ el }) => {
				el.removeEventListener("mouseenter", onEnter);
				el.removeEventListener("mouseleave", onLeave);
			});
			attached = [];
			targets().forEach((el) => {
				el.addEventListener("mouseenter", onEnter, { passive: true });
				el.addEventListener("mouseleave", onLeave, { passive: true });
				attached.push({ el });
			});
		};

		/* Re-attach when DOM changes (filtered re-renders add new elements) */
		const observer = new MutationObserver(attach);
		observer.observe(document.body, { childList: true, subtree: true });
		attach();

		rafId.current = requestAnimationFrame(animate);

		return () => {
			document.documentElement.style.cursor = "";
			window.removeEventListener("mousemove", onMove);
			observer.disconnect();
			attached.forEach(({ el }) => {
				el.removeEventListener("mouseenter", onEnter);
				el.removeEventListener("mouseleave", onLeave);
			});
			cancelAnimationFrame(rafId.current);
		};
	}, [animate]);

	/* Don't render on touch devices */
	if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
		return null;
	}

	return (
		<>
			<CursorDot ref={dotRef} />
			<CursorRing ref={ringRef} />
		</>
	);
}
