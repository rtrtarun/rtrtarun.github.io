// Services content. The Services section and the chat assistant's knowledge base both read this file.

export interface Plan { name: string; title: string; color: string; price: string; points: string[] }

export const SERVICES = {
  intro: 'I build AI assistants that answer questions from your customers and your team with your own documents. An assistant can also do a repetitive task for you, for example sort support tickets or write draft replies. Then I operate the assistants for you each month, so they stay accurate.',
  plans: [
    {
      name: 'Starter',
      title: 'Docs Assistant',
      color: 'var(--accent)',
      price: 'from ₹8,000 or $300 a month',
      points: ['One assistant that answers from your documents', 'Monitoring and error alerts', '2 content updates a month', 'Monthly quality report'],
    },
    {
      name: 'Growth',
      title: 'Workflow Agent',
      color: 'var(--sky)',
      price: 'from ₹20,000 or $750 a month',
      points: ['Everything in Starter', 'One automated workflow, with your approval on risky steps', 'Tests run before every change', 'Monthly review call'],
    },
    {
      name: 'Partner',
      title: 'Agent Ops',
      color: 'var(--violet)',
      price: 'from ₹45,000 or $1,500 a month',
      points: ['Several agents and integrations, with MCP servers', 'Tracing dashboard', 'Priority response in one business day', 'Quarterly roadmap'],
    },
  ] as Plan[],
  why: [
    ['Tested before every change', 'each assistant has its own test suite, and you get a monthly quality report.'],
    ['You can see what it did', 'we trace each answer, so we can see why it said what it said.'],
    ['A person approves anything risky', 'refunds, emails to customers or data changes wait for your OK.'],
  ] as [string, string][],
  pilot: 'Every plan starts with a 2-week pilot at a fixed price. Write to me below and choose "Project or freelance work".',
  demo: 'support-demo/',
}
