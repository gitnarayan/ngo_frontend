import { NextResponse } from "next/server";

export function middleware() {
	const start = globalThis.__testStart || (globalThis.__testStart = Date.now());
	const runTime = Date.now() - start;

	if (runTime > 20 * 60 * 1000) {
		return new Response('', {
			status: 534,
		});
	}

	return NextResponse.next();
}
