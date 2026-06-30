import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Decon AI" },
		{ name: "description", content: "Decon AIのホームページへようこそ" },
	];
}

export default function Home() {
	return (
		<div style={{
			fontFamily: "sans-serif",
			backgroundColor: "#f4f7f6",
			color: "#333",
			margin: 0,
			display: "flex",
			justifyContent: "center",
			WebkitBoxAlign: "center",
			msFlexAlign: "center",
			alignItems: "center",
			height: "100vh"
		}}>
			<div style={{
				textAlign: "center",
				background: "white",
				padding: "50px",
				borderRadius: "12px",
				boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
			}}>
				<h1 style={{ color: "#2c3e50", marginBottom: "20px" }}>Decon AI</h1>
				<p style={{ color: "#7f8c8d", fontSize: "1.1rem" }}>
					現在、新しいWebサイトを準備中です。しばらくお待ちください。
				</p>
			</div>
		</div>
	);
}
