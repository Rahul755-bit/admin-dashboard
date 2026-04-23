export type NavItem = {
  href: string;
  label: string;
  badge?: string;
};

export type Metric = {
  label: string;
  value: string;
  change: string;
  tone: "success" | "warning";
};

export type RevenuePoint = {
  label: string;
  amount: number;
};

export type TeamMember = {
  name: string;
  role: string;
  region: string;
  status: "Active" | "Review" | "At Risk";
};

export type Order = {
  id: string;
  customer: string;
  amount: string;
  channel: string;
  status: "Fulfilled" | "Pending" | "Refund";
};

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/analytics", label: "Analytics" },
  { href: "/orders", label: "Orders" },
  { href: "/users", label: "Users" },
  { href: "/settings", label: "Settings" },
];

export const metrics: Metric[] = [
  { label: "Monthly revenue", value: "$128.4k", change: "+12.8%", tone: "success" },
  { label: "Active subscriptions", value: "2,481", change: "+6.2%", tone: "success" },
  { label: "Pending issues", value: "18", change: "-9.4%", tone: "success" },
  { label: "Refund rate", value: "1.8%", change: "+0.4%", tone: "warning" },
];

export const revenueSeries: RevenuePoint[] = [
  { label: "Mon", amount: 34 },
  { label: "Tue", amount: 46 },
  { label: "Wed", amount: 52 },
  { label: "Thu", amount: 41 },
  { label: "Fri", amount: 63 },
  { label: "Sat", amount: 58 },
  { label: "Sun", amount: 71 },
];

export const funnelStages = [
  { label: "Visitors", value: "24.8k", percent: 100 },
  { label: "Trials", value: "4.9k", percent: 72 },
  { label: "Qualified", value: "1.8k", percent: 48 },
  { label: "Paid", value: "812", percent: 29 },
];

export const teamMembers: TeamMember[] = [
  { name: "Ava Patel", role: "Growth Lead", region: "APAC", status: "Active" },
  { name: "Noah Reed", role: "Support Ops", region: "North America", status: "Review" },
  { name: "Mia Chen", role: "Finance Analyst", region: "EMEA", status: "Active" },
  { name: "Ethan Brooks", role: "Product Ops", region: "North America", status: "At Risk" },
];

export const recentOrders: Order[] = [
  { id: "#1042", customer: "Northstar Labs", amount: "$4,280", channel: "Web", status: "Fulfilled" },
  { id: "#1041", customer: "Acme Retail", amount: "$1,190", channel: "Sales", status: "Pending" },
  { id: "#1040", customer: "Delta Health", amount: "$2,460", channel: "Partner", status: "Fulfilled" },
  { id: "#1039", customer: "Marigold Co.", amount: "$380", channel: "Web", status: "Refund" },
];

export const alerts = [
  "Database latency remained below 120ms after the last deploy.",
  "Two enterprise renewals are due in the next 72 hours.",
  "Support backlog dropped below the team target for the first time this month.",
];
