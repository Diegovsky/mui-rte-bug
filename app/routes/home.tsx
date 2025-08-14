import type { Route } from "./+types/home";
import PageContentWithEditor from "~/rte";
import { Box, Typography } from "@mui/material";

export function meta(_: Route.MetaArgs) {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export default function Home() {
	return (
		<Box>
			<PageContentWithEditor />
		</Box>
	);
}
