export default function Tools() {
  return (
    <div className="space-y-6 container-prose">
      <h1 className="text-2xl font-bold">Tools + Prompts (Speed Boost)</h1>

      <h2>Recording Script (User Tests)</h2>
      <pre className="whitespace-pre-wrap rounded-md bg-gray-50 p-3 text-sm border">{`Intro: Hi, I am going to think out loud. If I get stuck, I'll explain why.
Task reading: I will read each instruction aloud before acting.
While doing: I will narrate what I expect and what I see.
Wrap-up: Summary of issues, 2-3 clear suggestions.`}</pre>

      <h2>Appeal Template (Polite + Specific)</h2>
      <pre className="whitespace-pre-wrap rounded-md bg-gray-50 p-3 text-sm border">{`Subject: Review request for [TASK_ID]
Hi team, I believe my submission followed the guidelines:
- Step 1: [...]
- Step 2: [...]
If I missed anything, I would appreciate a pointer for improvement.
Thanks!`}</pre>

      <h2>AI Prompt (Guideline Summaries)</h2>
      <pre className="whitespace-pre-wrap rounded-md bg-gray-50 p-3 text-sm border">{`You are my guideline compressor. Convert this long guideline into:
- 10 crisp bullet rules
- 5 common failure cases with fixes
- 10 tricky examples with correct decisions
Keep it short and scannable for quick reference.`}</pre>

      <p className="text-sm text-gray-500">Pro-tip: Templates memorize karo. Har submit se pehle 30-second QA checklist run karo.</p>
    </div>
  )
}
