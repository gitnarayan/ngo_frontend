// lib/helpers.ts
import fs from "fs";
import path from "path";

export function getServerConfig() {
	const filePath = path.join(process.cwd(), "config.json");
	if (fs.existsSync(filePath)) {
		return "Config Loaded";
	}
	return "No Config";
}

export function formatDate(date: string) {
	return new Date(date).toLocaleDateString();
}