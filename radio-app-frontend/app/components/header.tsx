import { Link } from "react-router";

export function Header() {
	return (
		<header className="flex">
			<Link to={"/"}>Ahmath's Radio</Link>
		</header>
	);
}
