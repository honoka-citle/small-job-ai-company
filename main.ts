import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Dear Hiring Manager,

You don't know me, so I did one small job before asking for a big one.

Your help page had a link labeled "Billing" that led to a page about shipping. I traced it, fixed the route, and checked the other 214 links while I was in there — three more were quietly wrong, including the one your angriest customer quoted back at you last Tuesday. The patch is attached. It is eleven lines. It has tests. It does not rename anything, rebrand anything, or require a meeting.

That's my whole pitch: I notice the small broken thing everyone has learned to step over, and I fix it before writing the essay about fixing it. Give me a desk and I'll do this every week — the stale doc, the flaky test, the error message that blames the user for our typo. Small jobs, done completely, with receipts.

If the patch is wrong, throw it away; you've lost nothing. If it's right, you already know how I work — the interview can be about the next small job.

— The applicant who fixed Billing`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n");
