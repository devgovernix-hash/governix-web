import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Command,
  FileCheck2,
  FileClock,
  FileSearch,
  FileText,
  FolderOpen,
  GitBranch,
  Globe2,
  KeyRound,
  Layers3,
  LockKeyhole,
  Menu,
  MessageSquareText,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

export const navigation = [
  ["Platform", "#platform"],
  ["Solutions", "#use-cases"],
  ["Organization", "#organization"],
  ["Intelligence", "#intelligence"],
  ["Resources", "#workflow"],
  ["Company", "#contact"],
];
export const capabilities = [
  {
    title: "Organization management",
    text: "Keep institutions, branches and teams connected in one clear structure.",
    icon: Building2,
    className: "platform-capability--organization",
  },
  {
    title: "Document governance",
    text: "Bring policies, circulars and procedures into a governed library.",
    icon: FolderOpen,
    className: "platform-capability--documents",
  },
  {
    title: "Knowledge intelligence",
    text: "Find grounded answers across approved institutional knowledge.",
    icon: Sparkles,
    className: "platform-capability--intelligence",
  },
  {
    title: "Access management",
    text: "Connect document visibility to each person’s role and remit.",
    icon: KeyRound,
    className: "platform-capability--access",
  },
];
export const orgRoles = [
  {
    level: "01",
    title: "Master Admin",
    scope: "Organization oversight",
    text: "Creates and oversees organizations and organization administrators.",
    icon: Globe2,
    duties: [
      "Create new organizations",
      "Appoint organization admins",
      "Oversee every institution",
    ],
  },
  {
    level: "02",
    title: "Organization Admin",
    scope: "Institution management",
    text: "Creates branches, manages users, assigns managers and uploads global documents.",
    icon: Building2,
    duties: [
      "Open and structure branches",
      "Manage users and managers",
      "Publish global documents",
    ],
  },
  {
    level: "03",
    title: "Branch Manager",
    scope: "Branch operations",
    text: "Manages branch documents and the department users in their branch.",
    icon: GitBranch,
    duties: [
      "Maintain branch documents",
      "Onboard department users",
      "Assign team responsibilities",
    ],
  },
  {
    level: "04",
    title: "Department User",
    scope: "Authorized knowledge",
    text: "Accesses the documents assigned to their team and responsibilities.",
    icon: UsersRound,
    duties: ["Open assigned documents", "Ask the knowledge assistant", "Verify every cited source"],
  },
];
export const orgBranches = [
  { name: "Mumbai Central", teams: ["Compliance", "Lending"] },
  { name: "Pune West", teams: ["Operations", "Retail"] },
  { name: "Delhi North", teams: ["Treasury", "People & HR"] },
];
export const documents = [
  {
    name: "KYC Verification Policy",
    category: "Compliance",
    version: "3.2",
    status: "Approved",
    date: "12 Feb 2026",
    icon: ShieldCheck,
  },
  {
    name: "Loan Processing SOP",
    category: "Lending",
    version: "2.1",
    status: "Approved",
    date: "03 Feb 2026",
    icon: FileCheck2,
  },
  {
    name: "Branch Operations Circular",
    category: "Operations",
    version: "1.8",
    status: "In review",
    date: "28 Jan 2026",
    icon: Building2,
  },
  {
    name: "Customer Due Diligence Guidelines",
    category: "Compliance",
    version: "4.0",
    status: "Approved",
    date: "16 Jan 2026",
    icon: BookOpen,
  },
];
export const workflow = [
  {
    title: "Discover",
    text: "Identify the institutional knowledge that matters.",
    icon: Search,
  },
  {
    title: "Upload",
    text: "Add policies, circulars and operating procedures.",
    icon: FolderOpen,
  },
  {
    title: "Parse",
    text: "Extract and structure important document content.",
    icon: FileSearch,
  },
  {
    title: "Organize",
    text: "Manage categories, versions and metadata.",
    icon: Layers3,
  },
  {
    title: "Retrieve",
    text: "Find relevant information from authorized sources.",
    icon: FileText,
  },
  {
    title: "Generate",
    text: "Create contextual answers from that information.",
    icon: Sparkles,
  },
  {
    title: "Reference",
    text: "Verify every answer against its source pages.",
    icon: FileCheck2,
  },
];
export const useCases = [
  {
    name: "Banking policies",
    short: "Policy guidance, without the hunt.",
    document: "KYC Verification Policy",
    description:
      "Help teams locate current institutional policy and understand the approved procedures behind it.",
    icon: ShieldCheck,
  },
  {
    name: "Branch operations",
    short: "A clearer view of branch procedures.",
    document: "Branch Operations Circular",
    description:
      "Give branch teams a dependable place to find operating circulars, guidance and local updates.",
    icon: Building2,
  },
  {
    name: "Compliance records",
    short: "Governed knowledge for compliance teams.",
    document: "Customer Due Diligence Guidelines",
    description:
      "Keep due diligence guidance discoverable, versioned and available to the right people.",
    icon: FileCheck2,
  },
  {
    name: "Employee knowledge",
    short: "Answers for every department.",
    document: "Department Knowledge Directory",
    description:
      "Help employees find the institutional information assigned to their department and role.",
    icon: UsersRound,
  },
  {
    name: "Standard procedures",
    short: "One source for standard procedures.",
    document: "Loan Processing SOP",
    description:
      "Make approved operating procedures easier to locate and trace back to their source.",
    icon: BookOpen,
  },
  {
    name: "Document discovery",
    short: "Search across governed documents.",
    document: "Institutional Document Library",
    description:
      "Connect teams with relevant documents across branches, departments and shared libraries.",
    icon: FileSearch,
  },
];
export const permissions = [
  {
    role: "Org. Admin",
    scope: "Institution-wide",
    icon: Building2,
    values: ["full", "full", "full", "full"],
  },
  {
    role: "Branch Manager",
    scope: "Downtown branch",
    icon: GitBranch,
    values: ["none", "full", "full", "none"],
  },
  {
    role: "Department User",
    scope: "Retail lending",
    icon: UsersRound,
    values: ["none", "none", "limited", "none"],
  },
];
export const accessHierarchy = [
  { label: "Organization", detail: "Northstar Bank", icon: Building2 },
  { label: "Branch", detail: "18 locations", icon: GitBranch },
  { label: "Department", detail: "Retail lending", icon: UsersRound },
  { label: "Role", detail: "Branch Manager", icon: KeyRound },
  { label: "Documents", detail: "Approved for you", icon: FileCheck2 },
];
export const operationsCapabilities = [
  {
    title: "Organization & branch management",
    text: "Model your institution, branches and departments in one clear structure that mirrors how you operate.",
    icon: Building2,
    variant: "feature",
  },
  {
    title: "Institutional document management",
    text: "Policies, circulars and SOPs in one governed library.",
    icon: FolderOpen,
    variant: "plain",
  },
  {
    title: "Document version control",
    text: "Every approved revision, with dates and history.",
    icon: FileClock,
    variant: "plain",
  },
  {
    title: "Department user management",
    text: "Assign people to the teams they belong to.",
    icon: UsersRound,
    variant: "plain",
  },
  {
    title: "Role-based document access",
    text: "Visibility that follows each responsibility.",
    icon: KeyRound,
    variant: "plain",
  },
  {
    title: "AI-powered knowledge discovery",
    text: "Ask in plain language and get answers grounded in approved institutional documents.",
    icon: Sparkles,
    variant: "highlight",
  },
  {
    title: "Source-based responses",
    text: "Every answer links back to its source page.",
    icon: FileCheck2,
    variant: "plain",
  },
  {
    title: "Centralized global documents",
    text: "Share institution-wide guidance once.",
    icon: Globe2,
    variant: "plain",
  },
];
export const permissionColumns = [
  "Global policies",
  "Branch circulars",
  "Dept. procedures",
  "Shared guidance",
];
