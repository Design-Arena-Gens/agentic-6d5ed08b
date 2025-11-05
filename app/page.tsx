export default function Page() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Pehla $1000 Online (Hinglish Guide)</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          No followers. No marketing. No selling. Sirf execution.
          Ye playbook practical hai ? micro-work + testing + gigs se first $1000 target.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <a className="px-4 py-2 rounded-md bg-brand-600 text-white" href="/plan">Start 30-Day Plan</a>
          <a className="px-4 py-2 rounded-md border border-gray-300" href="/calculator">Earnings Calculator</a>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card title="Reality Check" body={
          <ul className="list-disc ml-5 space-y-1 text-sm text-gray-700">
            <li>0 se start karoge to speed kaam, lekin possible hai.</li>
            <li>Focus: pay-per-task work jisme audience nahi chahiye.</li>
            <li>Goal: $30?$60/day avg, 30 din me ~$1000.</li>
          </ul>
        } />
        <Card title="Core Stack" body={
          <ul className="list-disc ml-5 space-y-1 text-sm text-gray-700">
            <li>User testing sites (high pay, screening tough).</li>
            <li>UHRS/Toloka/Clickworker micro-tasks (consistent).</li>
            <li>Captioning/Transcription entry gigs (steady).</li>
          </ul>
        } />
        <Card title="Automation Boost" body={
          <ul className="list-disc ml-5 space-y-1 text-sm text-gray-700">
            <li>Pre-made prompts for speed and quality.</li>
            <li>Checklists + timeboxing = higher pass rate.</li>
            <li>Daily tracker to avoid drop-offs.</li>
          </ul>
        } />
      </section>

      <section className="container-prose space-y-4">
        <h2>TL;DR Play</h2>
        <ol>
          <li>Daily 3?5 hours allocate. Sabse pehle qualification tests crack.</li>
          <li>User testing slots hunt karo; baaki time micro-tasks fill karo.</li>
          <li>Weekend me transcription/captioning backlog se top-up.</li>
        </ol>
        <p className="text-sm text-gray-500">Note: Results guaranteed nahi ? effort, region, screening depend. Par ye path audience/marketing ke bina best odds deta hai.</p>
      </section>
    </div>
  )
}

function Card({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <div className="rounded-lg border p-4 bg-white shadow-sm">
      <h3 className="font-semibold mb-2">{title}</h3>
      {body}
    </div>
  )
}
