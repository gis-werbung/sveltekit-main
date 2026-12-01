import { db, auditLog } from "$lib/server/db";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
	const logs = await db
		.select({
			description: auditLog.description
		})
		.from(auditLog);

	return { logs };
};