import { Link } from "react-router";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Input } from "./ui/input";
import { ModeToggle } from "./mode-toggle";
export function Header() {
	return (
		<header className="flex items-center justify-between">
			<Link to={"/"} className="shrink-0 flex-1">
				Ahmath's Radio
			</Link>
			<Field orientation={"horizontal"} className="max-w-md">
				<Input type="search" placeholder="Search..."></Input>
				<Button>Search</Button>
			</Field>
			<div className="flex justify-end flex-1">
				<ModeToggle />
			</div>
		</header>
	);
}
