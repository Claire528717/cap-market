const TENANT = "卡奥斯";
const CURRENT_USER = {
  id: "u001",
  name: "周方正",
  tenant: TENANT,
  roles: ["集团员工", "产业管理员", "平台管理员"],
};

const MANAGED_APPS = [
  { id: "app-iot", name: "卡奥斯工业互联网平台", tenant: TENANT },
  { id: "app-fin", name: "财务共享服务平台", tenant: TENANT },
  { id: "app-contract", name: "合同全生命周期系统", tenant: TENANT },
  { id: "app-office", name: "协同办公门户", tenant: TENANT },
];

const BUSINESS_DOMAINS = ["研发", "财务", "合同", "法务", "办公", "人资", "采购", "供应链", "制造", "质量", "销售", "营销", "客服", "售后", "物流", "仓储", "安全", "环保", "设备", "能源", "IT", "数据", "审计", "风控", "合规", "战略", "经营分析", "项目管理", "知识管理"];
const ABILITY_CATEGORIES = ["技术通用能力", "业务通用能力", "业务专业能力"];
const SERVICE_METHODS = ["API", "MCP", "CLI", "Skill"];
const TENANT_OPTIONS = ["卡奥斯", "海尔智家", "海尔生物医疗", "日日顺供应链", "盈康一生", "海尔能源", "集团IT"];
const SHOW_ABILITY_SERVICE_SUBSCRIPTION_ACTION = false;

const ABILITY_OVERVIEW_SECTIONS = {
  "a-auth-001": {
    scenarios: ["业务系统统一登录接入", "移动端与 Web 端单点登录", "账号生命周期与离职状态校验"],
    outputs: ["登录态校验结果", "用户基础身份信息", "组织与岗位上下文", "账号可用性与风险提示"],
    boundaries: ["不承载业务系统自身的菜单权限判断", "不返回敏感身份凭据明文", "高风险登录策略需结合安全运营平台配置"],
    value: "减少各业务系统重复建设登录、账号校验和 SSO 对接逻辑，让身份链路按集团统一规范治理。",
  },
  "a-perm-001": {
    scenarios: ["业务应用角色权限初始化", "流程节点权限判断", "数据范围与组织范围校验"],
    outputs: ["角色列表", "操作权限判断结果", "数据范围表达式", "权限策略变更记录"],
    boundaries: ["不直接替代业务系统内的审批规则", "跨租户权限策略需按治理流程配置", "敏感权限变更需保留人工复核"],
    value: "复用集团权限模型，避免多系统权限口径不一致，降低后续审计和治理成本。",
  },
  "a-hr-001": {
    scenarios: ["员工信息查询", "组织架构同步", "岗位与任职关系校验", "流程审批人员选择"],
    outputs: ["员工主数据", "组织与岗位信息", "在职状态", "任职关系变更结果"],
    boundaries: ["不提供薪酬、绩效等敏感字段", "批量同步需遵守调用频率限制", "历史数据以人资主数据平台归档口径为准"],
    value: "让人资、权限、流程和协同应用使用同一套人员数据源，减少同步偏差和重复维护。",
  },
  "a-fin-001": {
    scenarios: ["报销单提交前校验", "差旅标准匹配", "预算占用前置判断", "财务共享审核辅助"],
    outputs: ["费用合规结论", "缺失材料清单", "预算占用提示", "异常科目与规则命中说明"],
    boundaries: ["不替代财务最终审批", "特殊费用政策需以租户最新制度为准", "跨组织费用需补充成本中心信息"],
    value: "把费用规则前置到业务提交环节，减少退单和重复沟通，提升共享审核效率。",
  },
  "a-legal-001": {
    scenarios: ["合同初审材料解析", "合同归档结构化", "风险扫描前要素抽取", "法务问答上下文补全"],
    outputs: ["主体、金额、期限等合同要素", "条款位置", "缺失要素提示", "结构化 JSON 结果"],
    boundaries: ["不输出最终法律意见", "扫描件识别质量受原文清晰度影响", "重大合同需法务人员复核"],
    value: "为合同审查、归档和风险识别提供稳定的结构化底座，减少人工摘录和重复录入。",
  },
};

const initialSkills = [
  {
    id: "s-common-001",
    name: "合同审查规则 Skill",
    type: "common",
    version: "1.2.0",
    intro: "供智能体加载的合同审查规则包，定义审查范围、风险分级、证据引用和修订建议输出格式。",
    tags: ["法务", "合同", "风险识别"],
    category: "法务",
    org: "集团通用能力市场",
    owner: "陈晓辉",
    status: "已上架",
    subscribed: true,
    subscribedVersion: "1.1.0",
    subscriptions: 186,
    calls: 12840,
    updatedAt: "2026-04-18",
    publishedAt: "2026-04-20",
    skillMd: "# 合同审查规则 Skill\n\n## Skill 目标\n让智能体按集团合同审查口径完成条款定位、风险分级和修订建议生成。\n\n## 触发场景\n合同初审、补充协议复核、供应商合同风险扫描。\n\n## 输入要求\n合同文本、合同类型、交易背景、业务关注点。\n\n## 执行步骤\n1. 识别主体、金额、期限、付款、交付、违约、保密和争议解决条款。\n2. 按高/中/低标记风险，并说明判断依据。\n3. 输出可直接替换的建议条款，保留需要法务复核的问题。\n\n## 输出格式\n风险摘要、条款位置、风险等级、修改建议、复核提示。\n\n## 边界\n重大交易、涉外合同和争议处理结论必须提示法务人员复核。",
    resources: [{ name: "合同风险条款示例.xlsx", size: "128 KB" }],
    versions: [
      { version: "1.2.0", date: "2026-04-20", status: "当前上架", note: "补充采购合同条款审查规则" },
      { version: "1.1.0", date: "2026-03-11", status: "历史版本", note: "新增保密条款检查项" },
    ],
  },
  {
    id: "s-ent-001",
    name: "设备采购合规 Skill",
    type: "enterprise",
    version: "1.0.3",
    intro: "把设备采购准入、询比价、审批节点和合同流转规则封装为智能体可执行的合规检查 Skill。",
    tags: ["采购", "合规", "流程检查"],
    category: "采购",
    org: TENANT,
    owner: "丛一",
    status: "已上架",
    subscribed: false,
    subscriptions: 42,
    calls: 2360,
    updatedAt: "2026-04-22",
    publishedAt: "2026-04-23",
    skillMd: "# 设备采购合规 Skill\n\n## Skill 目标\n让智能体在设备采购场景中按产业制度检查准入、采购方式、审批链路和合同风险。\n\n## 输入要求\n采购品类、预算金额、供应商信息、需求说明、合同草案。\n\n## 执行步骤\n1. 判断供应商是否满足准入与黑名单检查要求。\n2. 根据预算金额和采购类型建议询价、招标或定向采购路径。\n3. 检查合同中的付款、验收、质保和违约条款是否缺失。\n\n## 输出格式\n准入结论、采购方式建议、缺失材料、风险条款、下一步动作。\n\n## 边界\n不得替代审批系统流转；金额阈值不确定时提示采购管理人员确认。",
    resources: [{ name: "供应商准入清单.pdf", size: "246 KB" }],
    versions: [
      { version: "1.0.3", date: "2026-04-23", status: "当前上架", note: "更新大额采购阈值说明" },
      { version: "1.0.0", date: "2026-03-28", status: "历史版本", note: "首次上架" },
    ],
  },
  {
    id: "s-ent-002",
    name: "车间安全培训 Skill",
    type: "enterprise",
    version: "0.9.0",
    intro: "为培训智能体提供车间安全制度问答、应急处置口径和考试题生成规则。",
    tags: ["培训", "安全", "制度问答"],
    category: "培训",
    org: TENANT,
    owner: "陈晓辉",
    status: "已上架",
    subscribed: true,
    subscribedVersion: "0.9.0",
    subscriptions: 68,
    calls: 5190,
    updatedAt: "2026-04-12",
    publishedAt: "2026-04-13",
    skillMd: "# 车间安全培训 Skill\n\n## Skill 目标\n让智能体按车间安全制度回答培训问题，并生成可用于测验的题目。\n\n## 触发场景\n新员工培训、班前会问答、应急处置演练、安全考试出题。\n\n## 输入要求\n岗位、作业区域、设备类型、员工问题或制度原文。\n\n## 执行步骤\n1. 先判断问题对应的安全主题和适用岗位。\n2. 引用制度依据，区分强制要求、禁止事项和建议做法。\n3. 生成题目时给出答案和解析。\n\n## 输出格式\n简明回答、制度依据、风险提示、可追问问题。\n\n## 边界\n涉及事故现场处置时只给初步建议，并提示立即按应急预案上报。",
    resources: [],
    versions: [{ version: "0.9.0", date: "2026-04-13", status: "当前上架", note: "首次上架" }],
  },
  {
    id: "s-personal-001",
    name: "个人周报生成 Skill",
    type: "personal",
    version: "0.2.0",
    intro: "把个人周报写作习惯沉淀成可复用 Skill，约束智能体按项目进展、风险和下周计划生成草稿。",
    tags: ["办公", "周报", "个人沉淀"],
    category: "办公",
    org: "个人工作台",
    owner: CURRENT_USER.name,
    status: "可用",
    subscribed: false,
    subscriptions: 0,
    calls: 96,
    authCount: 2,
    updatedAt: "2026-04-28",
    publishedAt: "",
    skillMd: "# 个人周报生成 Skill\n\n## Skill 目标\n让智能体按照个人固定口径整理周报，减少重复排版和遗漏。\n\n## 输入要求\n本周事项、会议纪要、待办列表、项目名称、需要突出的成果。\n\n## 执行步骤\n1. 合并同类事项，按项目归档。\n2. 提炼完成结果，避免只罗列动作。\n3. 单独标出风险、依赖和需要协同的事项。\n\n## 输出格式\n本周完成、关键进展、风险问题、下周计划。\n\n## 边界\n不虚构完成情况；缺少结果数据时用待确认标记。",
    resources: [{ name: "周报模板.docx", size: "42 KB" }],
    versions: [{ version: "0.2.0", date: "2026-04-28", status: "当前版本", note: "增加风险项摘要" }],
  },
];

const initialAbilities = [
  {
    id: "a-auth-001",
    name: "统一账号认证能力",
    type: "platform",
    version: "2.4.0",
    intro: "提供集团统一登录、身份校验、单点登录和账号生命周期校验能力，支持业务系统快速接入认证链路。",
    tags: ["账号认证", "SSO", "身份校验"],
    category: "技术通用能力",
    domain: "IT",
    provider: "数字平台部",
    sourceApp: "统一身份认证平台",
    tenant: "集团IT",
    owner: "陈晓辉",
    serviceScope: "全集团",
    scopeTenants: TENANT_OPTIONS,
    serviceMethods: ["API", "MCP", "CLI", "Skill"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/iam/sso", auth: "OAuth2", specFile: "openapi-iam.yaml" },
      MCP: { serverUrl: "mcp://identity-auth", tools: "register_account - 注册新账号并返回账号ID，自动写入IAM\nauthenticate_user - 用户名密码认证，返回会话Token\nverify_mfa - 多因子验证，支持TOTP/短信/邮箱\nget_profile - 获取账号完整信息（含角色/标签）", auth: "租户令牌" },
      CLI: { command: "iam --help", runtime: "Node.js / Python", args: "--action <action> --format json", packageFile: "iam-cli-package.zip" },
      Skill: { skillName: "统一账号认证 Skill", version: "1.0.0", packageFile: "identity-auth-skill.zip" },
    },
    docs: { mode: "link", markdown: "", file: "", link: "https://docs.example.com/iam" },
    status: "已开放",
    calls: 28640,
    updatedAt: "2026-05-01",
    publishedAt: "2026-05-02",
  },
  {
    id: "a-auth-002",
    name: "多因子认证能力",
    type: "platform",
    version: "1.6.2",
    intro: "封装短信、邮箱、动态口令和设备可信校验，适用于高风险操作、敏感数据访问和远程登录场景。",
    tags: ["账号认证", "MFA", "安全"],
    category: "技术通用能力",
    domain: "安全",
    provider: "安全运营中心",
    sourceApp: "安全运营平台",
    tenant: "集团IT",
    owner: "丛一",
    serviceScope: "全集团",
    scopeTenants: TENANT_OPTIONS,
    serviceMethods: ["API"],
    serviceConfigs: { API: { endpoint: "https://api.example.com/security/mfa", auth: "应用 AK/SK", specFile: "mfa-openapi.yaml" } },
    docs: { mode: "markdown", markdown: "# 多因子认证能力\n\n用于敏感操作二次认证，支持短信、邮箱、动态口令和可信设备校验。", file: "", link: "" },
    status: "已开放",
    calls: 12890,
    updatedAt: "2026-04-26",
    publishedAt: "2026-04-27",
  },
  {
    id: "a-perm-001",
    name: "权限策略管理能力",
    type: "platform",
    version: "3.1.0",
    intro: "提供角色、组织、岗位、数据范围和操作权限的统一策略配置能力，帮助业务应用复用标准权限模型。",
    tags: ["权限管理", "角色", "数据权限"],
    category: "技术通用能力",
    domain: "IT",
    provider: "数字平台部",
    sourceApp: "权限中心",
    tenant: "集团IT",
    owner: "周方正",
    serviceScope: "全集团",
    scopeTenants: TENANT_OPTIONS,
    serviceMethods: ["API", "MCP"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/permission/policy", auth: "OAuth2", specFile: "permission-openapi.yaml" },
      MCP: { serverUrl: "mcp://permission-policy", tools: "queryRole,checkPermission,listDataScope", auth: "租户令牌" },
    },
    docs: { mode: "markdown", markdown: "# 权限策略管理能力\n\n复用集团角色、组织、岗位和数据范围模型。", file: "", link: "" },
    status: "已开放",
    calls: 34210,
    updatedAt: "2026-05-03",
    publishedAt: "2026-05-04",
  },
  {
    id: "a-process-001",
    name: "流程编排能力",
    type: "business",
    version: "2.0.5",
    intro: "支持审批流、任务流、状态流和跨系统回调编排，用于沉淀可复用的流程规则与节点处理能力。",
    tags: ["流程管理", "审批", "编排"],
    category: "业务通用能力",
    domain: "办公",
    provider: "流程中台",
    sourceApp: "流程中台",
    tenant: TENANT,
    owner: "周方正",
    serviceScope: "部分租户",
    scopeTenants: [TENANT, "海尔智家", "日日顺供应链"],
    serviceMethods: ["API", "CLI"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/workflow/instance", auth: "应用 AK/SK", specFile: "workflow-openapi.yaml" },
      CLI: { command: "workflow-instance --help", runtime: "Node.js / Python / Shell", args: "--input <file> --format json", packageFile: "workflow-instance-cli.zip" },
    },
    docs: { mode: "link", markdown: "", file: "", link: "https://docs.example.com/workflow" },
    status: "已开放",
    calls: 19630,
    updatedAt: "2026-04-25",
    publishedAt: "2026-04-26",
  },
  {
    id: "a-hr-001",
    name: "员工主数据能力",
    type: "business",
    version: "1.8.4",
    intro: "提供员工、组织、岗位、任职关系和状态变更查询能力，支撑人资、权限和流程系统统一使用人员数据。",
    tags: ["人资", "组织", "员工"],
    category: "业务通用能力",
    domain: "人资",
    provider: "人资共享中心",
    sourceApp: "人资主数据平台",
    tenant: "集团IT",
    owner: "陈晓辉",
    serviceScope: "全集团",
    scopeTenants: TENANT_OPTIONS,
    serviceMethods: ["API", "CLI"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/hr/employee", auth: "OAuth2", specFile: "hr-openapi.yaml" },
      CLI: { command: "hr-employee --help", runtime: "Node.js / Python / Shell", args: "--input <file> --format json", packageFile: "hr-employee-cli.zip" },
    },
    docs: { mode: "markdown", markdown: "# 员工主数据能力\n\n提供员工、组织、岗位、任职关系和状态变更查询。", file: "", link: "" },
    status: "已开放",
    calls: 24880,
    updatedAt: "2026-04-29",
    publishedAt: "2026-04-30",
  },
  {
    id: "a-fin-001",
    name: "费用校验能力",
    type: "business",
    version: "1.3.1",
    intro: "封装预算占用、费用标准、报销单据和科目合规校验规则，帮助财务场景减少重复规则开发。",
    tags: ["财务", "费用", "预算"],
    category: "业务专业能力",
    domain: "财务",
    provider: "财务共享中心",
    sourceApp: "财务共享服务平台",
    tenant: TENANT,
    owner: CURRENT_USER.name,
    serviceScope: "当前租户",
    scopeTenants: [TENANT],
    serviceMethods: ["API", "Skill"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/finance/expense-check", auth: "应用 AK/SK", specFile: "expense-openapi.yaml" },
      Skill: { skillName: "费用报销政策 Skill", version: "1.3.0", packageFile: "expense-policy-skill.zip" },
    },
    docs: { mode: "file", markdown: "", file: "费用校验能力接入说明.md", link: "" },
    status: "审核中",
    calls: 8940,
    updatedAt: "2026-05-07",
    publishedAt: "",
  },
  {
    id: "a-legal-001",
    name: "合同要素识别能力",
    type: "business",
    version: "1.1.0",
    intro: "识别合同主体、金额、期限、付款、违约和争议解决等要素，为法务审查、归档和风险扫描提供基础能力。",
    tags: ["法务", "合同", "要素识别"],
    category: "业务专业能力",
    domain: "合同",
    provider: "法务运营中心",
    sourceApp: "合同全生命周期系统",
    tenant: TENANT,
    owner: CURRENT_USER.name,
    serviceScope: "当前租户",
    scopeTenants: [TENANT],
    serviceMethods: ["API", "MCP"],
    serviceConfigs: {
      API: { endpoint: "https://api.example.com/contract/elements", auth: "OAuth2", specFile: "contract-openapi.yaml" },
      MCP: { serverUrl: "mcp://contract-elements", tools: "extractElements,compareClauses", auth: "租户令牌" },
    },
    docs: { mode: "markdown", markdown: "# 合同要素识别能力\n\n上传合同文本后识别主体、金额、期限、付款和争议解决条款。", file: "", link: "" },
    status: "已开放",
    calls: 7620,
    updatedAt: "2026-04-24",
    publishedAt: "2026-04-25",
  },
  {
    id: "a-procure-001",
    name: "供应商准入能力",
    type: "business",
    version: "1.5.3",
    intro: "提供供应商资质、黑名单、品类准入和合作状态校验能力，支撑采购、合同和履约环节统一判断。",
    tags: ["采购", "供应商", "准入"],
    category: "业务专业能力",
    domain: "采购",
    provider: "采购共享中心",
    sourceApp: "供应商管理平台",
    tenant: TENANT,
    owner: "丛一",
    serviceScope: "部分租户",
    scopeTenants: [TENANT, "日日顺供应链"],
    serviceMethods: ["API"],
    serviceConfigs: { API: { endpoint: "https://api.example.com/procure/supplier/admission", auth: "应用 AK/SK", specFile: "supplier-openapi.yaml" } },
    docs: { mode: "link", markdown: "", file: "", link: "https://docs.example.com/supplier-admission" },
    status: "已开放",
    calls: 15320,
    updatedAt: "2026-04-21",
    publishedAt: "2026-04-22",
  },
];

let state = {
  route: getInitialRoute(),
  sharedSkillId: getInitialSharedSkillId(),
  detailSkillId: null,
  detailAbilityId: null,
  detailAbilityAppId: "",
  detailTab: "resources",
  detailAbilityTab: "overview",
  workbenchTab: "subscribed",
  assetSkillTab: "personal",
  subscriptionTab: "skills",
  subscriptionSkillType: "all",
  operationRange: "last7",
  operationCustomStart: "2026-05-01",
  operationCustomEnd: "2026-05-22",
  industryContributionMetric: "contributed",
  businessCoverageMetric: "total",
  callDetailAbilityId: null,
  callDrawerTab: "overview",
  callRecordPage: 1,
  adminTab: "enterprise",
  adminStatusFilter: "pending",
  marketFilter: "all",
  abilityCategoryFilter: "all",
  activeAbilityGroup: "",
  search: "",
  expandedGroups: {},
  skills: loadSkills(),
  abilities: loadAbilities(),
  modal: null,
  wizard: null,
  abilityWizard: null,
  subscriptionDraft: null,
  toast: "",
  openApiExpanded: false,
  reviewItem: null,
  reviewSelectedTenants: [],
  reviewResult: null,
  selectedFile: "skill.md",
};

function getInitialSharedSkillId() {
  return new URLSearchParams(window.location.search).get("shareSkill") || "";
}

function getInitialRoute() {
  return getInitialSharedSkillId() ? "shared-skill" : "abilities";
}

function loadSkills() {
  let skills;
  const saved = localStorage.getItem("capability-market-skills");
  if (!saved) {
    skills = seedSkills(initialSkills);
    localStorage.setItem("capability-market-skills", JSON.stringify(skills));
    return skills;
  }
  try {
    skills = seedSkills(JSON.parse(saved));
    localStorage.setItem("capability-market-skills", JSON.stringify(skills));
    return skills;
  } catch {
    skills = seedSkills(initialSkills);
    localStorage.setItem("capability-market-skills", JSON.stringify(skills));
    return skills;
  }
}

function seedSkills(skills) {
  const existing = new Set(skills.map((skill) => skill.id));
  const demoUpdateSkill = {
    id: "s-common-update-demo-001",
    name: "合同条款风险升级 Skill",
    type: "common",
    version: "2.0.0",
    subscribedVersion: "1.8.0",
    intro: "面向已订阅用户的合同风险识别升级 Skill，补充高风险条款清单、分级规则和改写模板。",
    tags: ["法务", "合同", "风险"],
    category: "法务",
    org: "集团通用能力市场",
    owner: "陈晓辉",
    status: "已上架",
    subscribed: true,
    subscriptions: 96,
    calls: 4820,
    updatedAt: "2026-05-06",
    publishedAt: "2026-05-06",
    skillMd: "# 合同条款风险升级 Skill\n\n## Skill 目标\n升级合同风险识别口径，让智能体优先定位高风险条款并给出可替换文本。\n\n## 输入要求\n合同文本、合同类型、交易背景、关注条款。\n\n## 执行步骤\n1. 按主体资格、付款、交付、验收、违约、保密、争议解决扫描条款。\n2. 使用高/中/低风险分级，并说明触发原因。\n3. 对高风险条款输出推荐改写文本和复核提示。\n\n## 输出格式\n风险清单、条款原文摘录、风险等级、建议条款、复核人建议。",
    resources: [{ name: "合同条款风险清单.xlsx", size: "156 KB" }],
    versions: [
      { version: "2.0.0", date: "2026-05-06", status: "当前上架", note: "新增风险分级和修订建议模板" },
      { version: "1.8.0", date: "2026-04-16", status: "历史版本", note: "补充常见风险条款识别规则" },
    ],
  };
  const additions = [
    ["s-common-hr-001", "入职材料核验 Skill", "common", "1.0.0", "HR", "定义入职材料核验规则，指导智能体检查身份证明、劳动合同、学历证明和缺失补正项。"],
    ["s-common-hr-002", "绩效面谈提纲 Skill", "common", "1.1.0", "HR", "把绩效面谈流程封装为可加载 Skill，约束智能体按结果、事实、反馈和改进计划生成提纲。"],
    ["s-common-hr-003", "招聘 JD 优化 Skill", "common", "0.8.0", "HR", "提供岗位描述优化规则，指导智能体校准职责、任职要求、筛选问题和合规表达。"],
    ["s-common-tax-001", "发票合规检查 Skill", "common", "1.0.2", "财税", "封装发票要素与报销规则检查口径，指导智能体识别抬头、税号、金额、税率和附件异常。"],
    ["s-ent-tax-002", "费用报销政策 Skill", "enterprise", "1.3.0", "财税", "把卡奥斯差旅、招待和采购报销政策整理为问答 Skill，输出适用规则、材料要求和退回原因。"],
    ["s-ent-tax-003", "月结关账清单 Skill", "enterprise", "0.9.1", "财税", "定义月结关账资料清单生成规则，指导智能体按科目、责任人、截止时间和风险项整理待办。"],
    ["s-ent-proc-003", "供应商准入问答 Skill", "enterprise", "1.0.0", "采购", "把供应商准入制度封装为问答 Skill，指导智能体解释资料要求、黑名单检查和审批节点。"],
    ["s-common-proc-004", "采购需求书优化 Skill", "common", "0.7.0", "采购", "提供采购需求书改写规则，指导智能体完善需求范围、验收标准、技术参数和风险约束。"],
    ["s-common-law-002", "保密协议审查 Skill", "common", "1.0.0", "法务", "封装 NDA 审查清单，指导智能体检查保密范围、期限、违约责任、例外情形和返还义务。"],
    ["s-ent-law-003", "授权委托书生成 Skill", "enterprise", "0.6.0", "法务", "定义授权委托书生成规则，指导智能体按办理事项输出授权范围、期限、材料清单和注意事项。"],
    ["s-common-office-002", "会议纪要结构化 Skill", "common", "1.2.1", "办公", "把会议纪要整理方法封装为 Skill，指导智能体提取结论、待办、责任人、截止时间和风险事项。"],
    ["s-ent-office-003", "项目复盘报告 Skill", "enterprise", "0.8.4", "办公", "提供项目复盘写作规则，指导智能体按目标、过程、亮点、问题和改进动作生成报告框架。"],
    ["s-common-safe-002", "安全事故应急 Skill", "common", "1.0.0", "安全", "封装安全事故初步处置口径，指导智能体按事故类型输出应急步骤、上报要求和禁忌事项。"],
    ["s-ent-safe-003", "隐患排查清单 Skill", "enterprise", "0.9.0", "安全", "把车间隐患排查方法封装为 Skill，指导智能体按区域、设备、人员行为和整改责任生成清单。"],
    ["s-common-train-002", "制度考试出题 Skill", "common", "1.0.0", "培训", "定义制度考试出题规则，指导智能体从制度原文生成单选、多选、判断和问答题并附解析。"],
    ["s-ent-train-003", "新人培训路径 Skill", "enterprise", "0.5.0", "培训", "封装岗位新人培养路径规则，指导智能体生成学习阶段、培训任务、资料清单和考核节点。"],
  ];
  const governanceSamples = [
    ["s-ent-review-001", "招标文件校验 Skill", "1.1.0", "采购", "待审核", "定义招标文件一致性校验规则，指导智能体检查资质条款、评分规则、废标条件和风险表述。", "2026-05-07"],
    ["s-ent-review-002", "售后工单分派 Skill", "0.8.2", "服务", "审核驳回", "封装售后工单分派规则，指导智能体识别问题类型、紧急程度、建议班组和升级条件。", "2026-05-06"],
    ["s-ent-review-003", "质量异常复盘 Skill", "1.0.1", "质量", "已下架", "提供质量异常复盘提纲规则，指导智能体收集事实记录、原因分析、整改动作和追踪口径。", "2026-05-05"],
  ];
  const personalSamples = [
    ["s-personal-002", "项目例会待办追踪 Skill", "0.3.1", "办公", "沉淀个人项目跟进规则，指导智能体从例会纪要中抽取待办、责任人、截止时间和风险提醒。", 5, 148, "组织：财务共享中心；员工：王岚、赵敏"],
    ["s-personal-003", "客户拜访纪要 Skill", "0.1.8", "服务", "把个人客户拜访记录方法沉淀为 Skill，指导智能体按背景、诉求、承诺事项和下次动作整理纪要。", 3, 76, "员工：陈航、刘悦、何思"],
    ["s-personal-004", "经营分析提纲 Skill", "0.4.0", "财税", "封装个人经营分析提纲写法，指导智能体从经营数据和会议材料中生成异常项、追问清单和汇报结构。", 8, 213, "组织：卡奥斯经营管理部"],
  ];
  const governanceSampleIds = new Set(governanceSamples.map(([id]) => id));
  const personalSampleIds = new Set(personalSamples.map(([id]) => id));
  const seeded = additions
    .map(([id, name, type, version, tag, intro], index) => ({
      id,
      name,
      type,
      version,
      intro,
      tags: [tag, tag === "法务" ? "合同" : tag === "采购" ? "合规" : tag === "培训" ? "制度题库" : "规则包"],
      org: type === "common" ? "集团通用能力市场" : TENANT,
      owner: ["周方正", "丛一", "陈晓辉"][index % 3],
      category: tag,
      status: "已上架",
      subscribed: index % 4 === 0,
      subscribedVersion: index % 4 === 0 ? version : "",
      subscriptions: 18 + index * 7,
      calls: 420 + index * 318,
      updatedAt: "2026-05-02",
      publishedAt: "2026-05-03",
      skillMd: `# ${name}\n\n## Skill 目标\n${intro}\n\n## 输入要求\n业务背景、原始材料、适用制度、期望输出目标。\n\n## 执行步骤\n1. 先识别材料所属场景和关键信息是否完整。\n2. 按本 Skill 的规则清单逐项检查或生成内容。\n3. 对不确定项标记待确认，并给出下一步动作建议。\n\n## 输出格式\n结论摘要、结构化明细、风险提示、后续动作。\n\n## 边界\n不得编造制度依据；材料缺失时必须提示补充。`,
      resources: [],
      versions: [{ version, date: "2026-05-03", status: "当前上架", note: "示例 Skill 上架" }],
    }));
  const governanceSeeded = governanceSamples
    .map(([id, name, version, tag, status, intro, updatedAt], index) => ({
      id,
      name,
      type: "enterprise",
      version,
      tags: [tag, "治理"],
      org: TENANT,
      owner: ["周方正", "丛一", "陈晓辉"][index % 3],
      category: tag,
      status,
      subscribed: false,
      subscribedVersion: "",
      subscriptions: status === "已下架" ? 24 : 0,
      calls: status === "已下架" ? 860 : 0,
      updatedAt,
      publishedAt: status === "已下架" ? "2026-04-28" : "",
      skillMd: `# ${name}\n\n## Skill 目标\n${intro}\n\n## 审核关注点\n1. 是否包含明确的输入、执行步骤和输出格式。\n2. 是否引用当前租户有效制度或流程口径。\n3. 是否声明数据安全、人工复核和适用边界。\n\n## 输出格式\n审核结论、需补充内容、风险说明、处理建议。\n\n## 治理说明\n该示例用于当前租户企业 Skill 的上架管理筛选与审核操作演示。`,
      resources: [],
      versions: [{ version, date: updatedAt, status, note: "当前租户企业 Skill 治理示例" }],
    }));
  const personalSeeded = personalSamples
    .map(([id, name, version, tag, intro, authCount, calls, authScope], index) => ({
      id,
      name,
      type: "personal",
      version,
      intro,
      tags: [tag, "个人沉淀"],
      category: tag,
      org: "个人工作台",
      owner: CURRENT_USER.name,
      status: "可用",
      subscribed: false,
      subscribedVersion: "",
      subscriptions: 0,
      authCount,
      authScope,
      calls,
      updatedAt: `2026-05-0${5 + index}`,
      publishedAt: "",
      skillMd: `# ${name}\n\n## Skill 目标\n${intro}\n\n## 输入要求\n个人记录、会议纪要、业务材料、期望输出对象。\n\n## 执行步骤\n1. 保留个人常用表达和结构偏好。\n2. 提炼事实、结论和下一步动作。\n3. 对需要他人确认的信息标记待确认。\n\n## 输出格式\n结构化草稿、待确认项、后续动作。\n\n## 分享建议\n可生成分享链接给协作对象，对方打开链接确认责任声明后可订阅该 Skill。`,
      resources: [],
      versions: [{ version, date: `2026-05-0${5 + index}`, status: "当前版本", note: "个人 Skill 示例数据" }],
    }));
  const builtinSkillCopy = new Map([demoUpdateSkill, ...seeded, ...governanceSeeded, ...personalSeeded].map((skill) => [skill.id, skill]));
  return [
    ...skills.filter((skill) => skill.id !== demoUpdateSkill.id && !governanceSampleIds.has(skill.id) && !personalSampleIds.has(skill.id)),
    demoUpdateSkill,
    ...seeded.filter((skill) => !existing.has(skill.id)),
    ...governanceSeeded,
    ...personalSeeded,
  ].map((skill) => {
    const copy = builtinSkillCopy.get(skill.id);
    if (!copy) return skill;
    return {
      ...skill,
      name: copy.name,
      intro: copy.intro,
      tags: copy.tags,
      category: copy.category,
      skillMd: copy.skillMd,
      versions: skill.versions?.map((version) => ({ ...version, note: version.note === "示例 Skill 上架" ? "示例 Skill 规则包上架" : version.note })) || copy.versions,
    };
  }).map((skill) => ({
    ...skill,
    category: skill.category || skill.tags?.[0] || "其他",
    subscribedVersion: skill.subscribed ? skill.subscribedVersion || skill.version : "",
    owner: ["平台管理员", "王岚", "赵敏", "陈航", "林一"].includes(skill.owner) ? ["周方正", "丛一", "陈晓辉"][Math.abs(hashCode(skill.id)) % 3] : skill.owner,
    linkedAbilityId: skill.linkedAbilityId || "",
    linkedAbilityName: skill.linkedAbilityName || "",
  })).map((skill) => {
    const demoManagedIds = new Set(["s-ent-tax-002", "s-ent-office-003", "s-ent-review-001", "s-ent-review-002", "s-ent-review-003"]);
    if (!demoManagedIds.has(skill.id)) return skill;
    const demoStatuses = {
      "s-ent-tax-002": "已上架",
      "s-ent-office-003": "未上架",
      "s-ent-review-001": "审核中",
      "s-ent-review-002": "已驳回",
      "s-ent-review-003": "已下架",
    };
    return {
      ...skill,
      owner: CURRENT_USER.name,
      manager: CURRENT_USER.name,
      status: demoStatuses[skill.id] || skill.status,
    };
  }).map((skill) => {
    if (skill.id !== "s-common-proc-004") return skill;
    return {
      ...skill,
      status: "已下架",
    };
  });
}

function hashCode(value) {
  return String(value).split("").reduce((hash, char) => ((hash << 5) - hash + char.charCodeAt(0)) | 0, 0);
}

function saveSkills() {
  localStorage.setItem("capability-market-skills", JSON.stringify(state.skills));
}

function loadAbilities() {
  const saved = localStorage.getItem("capability-market-abilities");
  if (!saved) {
    const abilities = seedAbilities(initialAbilities);
    localStorage.setItem("capability-market-abilities", JSON.stringify(abilities));
    return abilities;
  }
  try {
    const abilities = seedAbilities(JSON.parse(saved));
    localStorage.setItem("capability-market-abilities", JSON.stringify(abilities));
    return abilities;
  } catch {
    const abilities = seedAbilities(initialAbilities);
    localStorage.setItem("capability-market-abilities", JSON.stringify(abilities));
    return abilities;
  }
}

function seedAbilities(abilities) {
  const existing = new Set(abilities.map((ability) => ability.id));
  const baseSamples = [
    ["a-rd-001", "代码质量扫描能力", "技术通用能力", "研发", "研发效能平台", "提供代码规范、依赖风险、重复代码和单测覆盖率扫描能力，支撑研发流水线质量门禁。", ["API", "MCP"], "已开放", "王岚", 18460, 42],
    ["a-quality-001", "质量异常归因能力", "业务专业能力", "质量", "质量管理平台", "基于生产、检验和售后数据识别质量异常模式，输出疑似原因、影响范围和处置建议。", ["API", "CLI"], "已开放", "赵敏", 9360, 27],
    ["a-office-001", "会议纪要结构化能力", "业务通用能力", "办公", "协同办公门户", "将会议音视频、转写文本和议题材料整理为结论、待办、责任人和截止时间。", ["API", "Skill"], "已开放", "陈航", 22140, 58],
    ["a-review-001", "能源用量预测能力", "业务专业能力", "能源", "能源管理平台", "面向园区、产线和设备预测电、水、气用量，支持异常预警和节能策略建议。", ["API", "CLI"], "审核中", CURRENT_USER.name, 0, 0],
    ["a-offline-001", "售后工单分派能力", "业务专业能力", "售后", "客户服务平台", "识别工单问题类型、紧急程度、产品线和服务区域，推荐处理班组与升级路径。", ["API"], "已下架", CURRENT_USER.name, 860, 6],
  ];
  const generatedSamples = buildCatalogAbilitySamples();
  const seeded = baseSamples.map(([id, name, category, domain, sourceApp, intro, serviceMethods, status, owner, calls, subscriptions], index) => ({
    id,
    name,
    type: category === "技术通用能力" ? "platform" : "business",
    version: index === 0 ? "1.2.0" : "1.0.0",
    intro,
    tags: [domain, category.replace("能力", ""), serviceMethods[0]],
    category,
    domain,
    provider: sourceApp,
    sourceApp,
    tenant: owner === CURRENT_USER.name ? TENANT : "集团IT",
    owner,
    serviceScope: owner === CURRENT_USER.name ? "当前租户" : "全集团",
    scopeTenants: owner === CURRENT_USER.name ? [TENANT] : TENANT_OPTIONS,
    serviceMethods,
    serviceConfigs: buildDefaultServiceConfigs(serviceMethods, name),
    docs: { mode: "markdown", markdown: `# ${name}\n\n${intro}\n\n## 接入说明\n按服务方式申请授权后接入。`, file: "", link: "" },
    overview: { mode: "markdown", markdown: "", file: "" },
    status,
    calls,
    subscriptions,
    updatedAt: `2026-05-${String((index % 9) + 1).padStart(2, "0")}`,
    publishedAt: status === "已开放" ? `2026-05-${String((index % 9) + 2).padStart(2, "0")}` : "",
    subscribed: false,
    subscribedVersion: "",
    subscribedMethods: [],
    downloadRecords: [],
  }));
  const normalized = abilities.map(normalizeAbility);
  const builtinAbilityCopy = new Map([...seeded, ...generatedSamples].map((ability) => [ability.id, ability]));
  return [
    ...normalized.filter((ability) => !builtinAbilityCopy.has(ability.id)),
    ...seeded,
    ...generatedSamples,
  ].map((ability) => {
    const copy = builtinAbilityCopy.get(ability.id);
    return normalizeAbility(copy ? { ...ability, ...copy } : ability);
  });
}

function buildCatalogAbilitySamples() {
  const methodCycle = [["API"], ["MCP"], ["CLI"], ["API", "CLI"], ["API"], ["API", "Skill"]];
  const ownerCycle = ["周方正", "丛一", "陈晓辉", "王岚", "赵敏", "陈航"];
  return abilityCatalog().flatMap(([category, module, items], moduleIndex) => {
    const sourceApp = abilitySourceApp(category, module);
    return items.map((item, itemIndex) => {
      const sequence = moduleIndex * 10 + itemIndex;
      const id = `a-catalog-${pinyinLike(category)}-${pinyinLike(module)}-${pinyinLike(item)}`;
      const name = `${item}能力`;
      const methods = methodCycle[sequence % methodCycle.length];
      const serviceMethods = methods.filter((method) => SERVICE_METHODS.includes(method));
      const owner = ownerCycle[sequence % ownerCycle.length];
      const tenant = owner === CURRENT_USER.name ? TENANT : TENANT_OPTIONS[(sequence + 2) % TENANT_OPTIONS.length];
      const domain = abilityModuleDomain(module) || BUSINESS_DOMAINS[sequence % BUSINESS_DOMAINS.length];
      const broadScope = sequence % 4 === 0;
      const serviceScope = owner === CURRENT_USER.name ? "当前租户" : broadScope ? "全集团" : "部分租户";
      const scopeTenants = owner === CURRENT_USER.name
        ? [TENANT]
        : broadScope
          ? TENANT_OPTIONS
          : [tenant, TENANT_OPTIONS[(sequence + 1) % TENANT_OPTIONS.length], TENANT_OPTIONS[(sequence + 3) % TENANT_OPTIONS.length]].filter((value, index, arr) => arr.indexOf(value) === index);
      const status = sequence % 23 === 0
        ? "已下架"
        : sequence % 17 === 0
          ? "审核中"
          : sequence % 19 === 0
            ? "未上架"
            : "已开放";
      const coldStart = status === "已开放" && (itemIndex === items.length - 1 || sequence % 7 === 0 || sequence % 11 === 0);
      const calls = status === "未上架" || status === "审核中" || coldStart
        ? 0
        : status === "已下架"
          ? 320 + (sequence % 7) * 180
          : Math.round(6800 / (1 + sequence * 0.075) + ((sequence * 97) % 1700));
      const subscriptions = status === "未上架" || status === "审核中"
        ? 0
        : status === "已下架"
          ? 3 + (sequence % 5)
          : Math.max(2, Math.round(calls / 430) + (sequence % 9));
      const intro = `面向${domain}业务域的${module}场景提供${item}能力，支持标准化接入、权限控制和治理留痕，帮助业务减少重复建设。`;
      const date = `2026-05-${String((sequence % 9) + 1).padStart(2, "0")}`;
      const publishedAt = status === "已开放" || status === "已下架" ? `2026-05-${String((sequence % 9) + 2).padStart(2, "0")}` : "";
      return {
        id,
        name,
        type: category === "技术通用能力" ? "platform" : "business",
        version: "1.0.0",
        intro,
        tags: [domain, module, category.replace("能力", ""), serviceMethods[0]],
        category,
        domain,
        provider: sourceApp,
        sourceApp,
        tenant,
        owner,
        serviceScope,
        scopeTenants,
        serviceMethods,
        serviceConfigs: buildDefaultServiceConfigs(serviceMethods, name),
        docs: { mode: "markdown", markdown: `# ${name}\n\n${intro}\n\n## 接入说明\n按服务方式申请授权后接入。`, file: "", link: "" },
        overview: { mode: "markdown", markdown: "", file: "" },
        status,
        calls,
        subscriptions,
        updatedAt: date,
        publishedAt,
        subscribed: false,
        subscribedVersion: "",
        subscribedMethods: [],
        downloadRecords: [],
      };
    });
  });
}

function abilityModuleDomain(module) {
  const map = {
    身份认证: "IT",
    权限控制: "IT",
    "API 网关": "IT",
    服务编排: "IT",
    消息事件: "IT",
    数据连接: "数据",
    数据治理: "数据",
    "AI 能力": "数据",
    安全风控: "安全",
    研发运维: "研发",
    流程审批: "办公",
    组织人员: "人资",
    办公协同: "办公",
    通知触达: "办公",
    表单采集: "办公",
    电子签章: "法务",
    文件管理: "知识管理",
    客户主数据: "销售",
    供应商主数据: "采购",
    经营分析: "经营分析",
    费用报销: "财务",
    发票税务: "财务",
    预算资金: "财务",
    月结关账: "财务",
    合同审查: "合同",
    合规法务: "法务",
    采购寻源: "采购",
    订单履约: "供应链",
    招聘入职: "人资",
    绩效培训: "人资",
    生产制造: "制造",
    设备质量: "质量",
    仓储物流: "仓储",
    销售营销: "营销",
    客服售后: "客服",
    安全环保: "环保",
  };
  return map[module] || "";
}

function abilitySourceApp(category, module) {
  const appMap = {
    技术通用能力: {
      身份认证: "统一身份认证平台",
      权限控制: "权限中心",
      "API 网关": "开放接口网关",
      服务编排: "服务编排平台",
      消息事件: "事件总线平台",
      数据连接: "数据集成平台",
      数据治理: "数据治理平台",
      "AI 能力": "智能能力平台",
      安全风控: "安全运营平台",
      研发运维: "研发效能平台",
    },
    业务通用能力: {
      流程审批: "流程中台",
      组织人员: "人资主数据平台",
      办公协同: "协同办公门户",
      通知触达: "消息通知中心",
      表单采集: "低代码表单平台",
      电子签章: "电子签章平台",
      文件管理: "企业文件中心",
      客户主数据: "客户数据平台",
      供应商主数据: "供应商管理平台",
      经营分析: "经营分析平台",
    },
    业务专业能力: {
      费用报销: "财务共享服务平台",
      发票税务: "税务管理平台",
      预算资金: "预算资金平台",
      月结关账: "财务关账平台",
      合同审查: "合同全生命周期系统",
      合规法务: "法务合规平台",
      采购寻源: "采购寻源平台",
      订单履约: "订单履约平台",
      招聘入职: "招聘入职平台",
      绩效培训: "人才发展平台",
      生产制造: "制造执行平台",
      设备质量: "设备质量平台",
      仓储物流: "仓储物流平台",
      销售营销: "销售营销平台",
      客服售后: "客户服务平台",
      安全环保: "安全环保平台",
    },
  };
  return appMap[category]?.[module] || MANAGED_APPS[0].name;
}

function pinyinLike(value) {
  return String(value).split("").map((char) => char.charCodeAt(0).toString(36)).join("-");
}

function normalizeAbility(ability) {
  const category = ABILITY_CATEGORIES.includes(ability.category) ? ability.category : inferAbilityCategory(ability);
  const domain = ability.domain || ability.tags?.[0] || ability.category || "IT";
  const demoMethods = ability.id === "a-auth-001" ? ["API", "MCP", "CLI", "Skill"] : null;
  const serviceMethods = demoMethods || normalizeAbilityServiceMethods(ability.serviceMethods);
  const hasExistingConfigs = ability.serviceConfigs && Object.keys(ability.serviceConfigs).length;
  const serviceConfigs = hasExistingConfigs ? sanitizeAbilityServiceConfigs(ability.serviceConfigs, serviceMethods) : buildDefaultServiceConfigs(serviceMethods, ability.name);
  const normalizedConfigs = demoMethods ? {
    ...buildDefaultServiceConfigs(serviceMethods, ability.name),
    ...serviceConfigs,
  } : serviceConfigs;
  return {
    ...ability,
    type: ability.type || (category === "技术通用能力" ? "platform" : "business"),
    category,
    domain,
    sourceApp: ability.sourceApp || ability.provider || MANAGED_APPS[0].name,
    tenant: normalizeTenantName(ability.tenant || (ability.owner === CURRENT_USER.name ? TENANT : "集团IT")),
    owner: normalizeAbilityOwner(ability.owner || ability.provider || "能力发布人"),
    provider: ability.provider || ability.sourceApp || "能力提供方",
    serviceScope: ability.serviceScope || "当前租户",
    scopeTenants: ability.scopeTenants?.length ? ability.scopeTenants.map(normalizeTenantName) : [TENANT],
    serviceMethods,
    serviceConfigs: normalizedConfigs,
    overview: buildNormalizedAbilityOverview(ability),
    docs: ability.docs || { mode: "markdown", markdown: `# ${ability.name}\n\n${ability.intro || ""}`, file: "", link: "" },
    status: ability.status === "治理中" ? "审核中" : ability.status || "未上架",
    calls: ability.calls || 0,
    subscribed: Boolean(ability.subscribed),
    subscribedVersion: ability.subscribedVersion || (ability.subscribed ? ability.version : ""),
    subscribedMethods: Array.isArray(ability.subscribedMethods) ? ability.subscribedMethods : [],
    downloadRecords: normalizeAbilityDownloadRecords(ability),
    versions: ability.versions?.length ? ability.versions : buildDefaultAbilityVersions(ability),
    updatedAt: ability.updatedAt || "2026-05-01",
    publishedAt: ability.publishedAt || "",
  };
}

function normalizeTenantName(value) {
  return value === "集团职能平台" ? "集团IT" : value;
}

function normalizeAbilityOwner(value) {
  return {
    研发效能中心: "丛一",
    质量运营中心: "丛一",
    协同办公中心: "丛一",
    能力运营中心: "丛一",
    能力发布人: "丛一",
  }[value] || value;
}

function normalizeAbilityDownloadRecords(ability) {
  const records = Array.isArray(ability.downloadRecords) ? ability.downloadRecords : [];
  const seen = new Set();
  return records.filter((record) => {
    if (!normalizeAbilityServiceMethods(ability.serviceMethods).includes(record.method) && record.method !== "使用文档") return false;
    const key = abilityDownloadRecordKey(record.userId, ability.id, record.method, record.version, record.appId);
    if (seen.has(key)) return false;
    seen.add(key);
    return record.userId && record.method && record.version;
  });
}

function abilityDownloadRecordKey(userId, abilityId, method, version, appId = "") {
  return `${userId || CURRENT_USER.id}::${abilityId}::${method}::${normalizeVersionText(version)}::${appId || "user"}`;
}

function buildDefaultAbilityVersions(ability) {
  const version = ability.version || "1.0.0";
  const date = ability.publishedAt || ability.updatedAt || "2026-05-01";
  return [
    {
      version,
      date,
      status: ability.status === "已开放" || ability.status === "已上架" ? "当前开放" : ability.status || "未上架",
      note: `${ability.name || "能力"}当前服务配置版本，包含${normalizeAbilityServiceMethods(ability.serviceMethods).join(" / ")}接入方式。`,
    },
    {
      version: previousMinorVersion(version),
      date: shiftDate(date, -21),
      status: "历史版本",
      note: "优化服务配置、文档说明和示例参数，保持向下兼容。",
    },
  ];
}

function previousMinorVersion(version) {
  const parts = String(version || "1.0.0").split(".").map((item) => Number(item) || 0);
  while (parts.length < 3) parts.push(0);
  if (parts[1] > 0) parts[1] -= 1;
  else if (parts[0] > 1) {
    parts[0] -= 1;
    parts[1] = 9;
  }
  parts[2] = 0;
  return parts.join(".");
}

function shiftDate(date, offsetDays) {
  const parsed = new Date(`${date || "2026-05-01"}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "2026-04-10";
  parsed.setDate(parsed.getDate() + offsetDays);
  return parsed.toISOString().slice(0, 10);
}

function normalizeAbilityServiceMethods(methods) {
  const allowed = new Set(SERVICE_METHODS);
  const normalized = (methods?.length ? methods : ["API"]).filter((method) => allowed.has(method));
  return normalized.length ? normalized : ["API"];
}

function inferAbilityCategory(ability) {
  if (ability.type === "platform") return "技术通用能力";
  if (["财务", "法务", "采购", "合同", "质量", "售后", "能源"].includes(ability.category)) return "业务专业能力";
  return "业务通用能力";
}

function saveAbilities() {
  localStorage.setItem("capability-market-abilities", JSON.stringify(state.abilities));
}

function setState(patch) {
  state = { ...state, ...patch };
  render();
}

function showToast(message) {
  state.toast = message;
  render();
  window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function typeLabel(type) {
  return { personal: "个人 Skill", enterprise: "企业 Skill", common: "通用 Skill" }[type] || "Skill";
}

function typeClass(type) {
  return { personal: "orange", enterprise: "blue", common: "green" }[type] || "";
}

function typeIcon(type) {
  return { personal: "个", enterprise: "企", common: "通" }[type] || "S";
}

function visibleMarketSkills() {
  const visible = state.skills.filter((skill) => {
    if (skill.type === "personal") return false;
    if (skill.type === "enterprise" && skill.org !== TENANT) return false;
    if (skill.status !== "已上架") return false;
    const keyword = state.search.trim().toLowerCase();
    if (!keyword) return true;
    return [skill.name, skill.intro, skill.tags.join(","), skill.org].join(" ").toLowerCase().includes(keyword);
  });
  if (state.marketFilter === "hot") {
    return [...visible].sort((a, b) => (b.subscriptions || 0) - (a.subscriptions || 0)).slice(0, 10);
  }
  if (state.marketFilter === "latest") {
    return [...visible]
      .filter((skill) => skill.type === "enterprise" || skill.type === "common")
      .sort((a, b) => String(b.publishedAt || b.updatedAt).localeCompare(String(a.publishedAt || a.updatedAt)))
      .slice(0, 10);
  }
  return visible;
}

function markdownToHtml(markdown) {
  return markdown
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .split("\n")
    .map((line) => {
      if (line.startsWith("### ")) return `<h3>${line.slice(4)}</h3>`;
      if (line.startsWith("## ")) return `<h2>${line.slice(3)}</h2>`;
      if (line.startsWith("# ")) return `<h1>${line.slice(2)}</h1>`;
      if (!line.trim()) return "";
      return `<p>${line.replace(/`([^`]+)`/g, "<code>$1</code>")}</p>`;
    })
    .join("");
}

function render() {
  document.getElementById("app").innerHTML = `
    <div class="app-shell">
      ${renderTopbar()}
      <main class="main">
        <section class="content">${renderPage()}</section>
      </main>
    </div>
    ${renderModal()}
    ${renderOverlays()}
    <div class="toast ${state.toast ? "show" : ""}">${state.toast}</div>
  `;
  bindEvents();
  bindAbilityDomainObserver();
}

function renderKeepingDrawerScroll() {
  const drawerBody = document.querySelector(".drawer-body");
  const scrollTop = drawerBody?.scrollTop || 0;
  render();
  const nextDrawerBody = document.querySelector(".drawer-body");
  if (nextDrawerBody) nextDrawerBody.scrollTop = scrollTop;
}

function renderTopbar() {
  const marketItems = [
    ["abilities", "能力", "nav-logo-ability"],
    ["skills", "Skills", "nav-logo-skill"],
    ["solutions", "解决方案", "nav-logo-solution"],
  ];
  const activeRoute = state.route === "ability-detail" ? "abilities" : state.route;
  return `
    <header class="topbar">
      <div class="topbar-left">
        <div class="brand" style="margin:0;padding:0;"><span class="brand-mark">市</span><span>通用能力市场</span></div>
        <nav class="top-nav">
          ${marketItems.map(([route, label, logo]) => `<button class="top-nav-item ${activeRoute === route ? "active" : ""}" data-route="${route}"><span class="nav-logo ${logo}"></span><span>${label}</span></button>`).join("")}
        </nav>
      </div>
      <div class="topbar-actions">
        <span class="tenant-chip">${CURRENT_USER.tenant}</span>
        <button class="workbench-link ${state.route === "workbench" ? "active" : ""}" data-route="workbench"><span>▦</span><span>工作台</span></button>
        <span class="avatar">${CURRENT_USER.name.slice(0, 1)}</span>
      </div>
    </header>
  `;
}

function renderPage() {
  if (state.route === "shared-skill") return renderSharedSkillPage();
  if (state.route === "skill-detail") return renderSkillMarket();
  if (state.route === "skills") return renderSkillMarket();
  if (state.route === "abilities") return renderAbilityMarket();
  if (state.route === "solutions") return renderPlaceholder("解决方案", "解决方案将组合能力与 Skill，支撑员工入职、合同审查、采购合规等场景化复用。V1 先完成展示占位。", "查看规划");
  if (state.route === "workbench") return renderWorkbench();
  return "";
}

function renderHome() {
  const market = visibleMarketSkills();
  const enterpriseCount = state.skills.filter((s) => s.type === "enterprise").length;
  const personalCount = state.skills.filter((s) => s.type === "personal").length;
  const commonCount = state.skills.filter((s) => s.type === "common").length;
  const calls = state.skills.reduce((sum, s) => sum + s.calls, 0);
  return `
    <div class="hero">
      <div>
        <h1>通用能力市场</h1>
        <p>统一管理集团 Skill、能力与解决方案资产。V1 聚焦 Skill 从创建、安全扫描、上架、订阅、授权到版本治理的完整闭环。</p>
        <div class="button-row" style="justify-content:flex-start;margin-top:18px;">
          <button class="btn btn-lg" data-route="skills">浏览 Skill</button>
          <button class="btn btn-lg btn-primary" data-open-wizard="enterprise">新 建</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="hero-stat"><strong>${commonCount}</strong><span>通用 Skill</span></div>
        <div class="hero-stat"><strong>${enterpriseCount}</strong><span>企业 Skill</span></div>
        <div class="hero-stat"><strong>${personalCount}</strong><span>个人 Skill</span></div>
        <div class="hero-stat"><strong>${calls.toLocaleString()}</strong><span>累计调用</span></div>
      </div>
    </div>
    <div class="grid grid-4" style="margin-bottom:16px;">
      ${renderMetric("可订阅 Skill", market.length, "S")}
      ${renderMetric("我的订阅", getPersonalSkillSubscriptions().length, "订")}
      ${renderMetric("待审核", state.skills.filter((s) => s.status.includes("待审核")).length, "审")}
      ${renderMetric("安全扫描通过率", "96%", "安")}
    </div>
    <div class="page-head">
      <div>
        <h2 class="page-title">推荐 Skill</h2>
        <p class="page-desc">展示当前用户权限范围内可公开订阅的通用 Skill 与本产业企业 Skill。</p>
      </div>
      <button class="btn" data-route="skills">查看全部</button>
    </div>
    <div class="grid grid-3">${market.slice(0, 3).map(renderSkillCard).join("")}</div>
    <div class="grid grid-2" style="margin-top:16px;">
      ${renderAssetTeaser("能力市场", "API Key / MCP Server / CLI 工具包", "统一能力目录与接入申请占位", "abilities")}
      ${renderAssetTeaser("解决方案", "能力 + Skill 场景组合", "沉淀跨域业务复用方案占位", "solutions")}
    </div>
  `;
}

function renderMetric(label, value, icon) {
  return `
    <div class="card metric">
      <div><span>${label}</span><strong>${value}</strong></div>
      <div class="metric-icon">${icon}</div>
    </div>
  `;
}

function renderAssetTeaser(title, subtitle, desc, route) {
  return `
    <div class="card">
      <div class="card-title"><span>${title}</span><span class="tag blue">V1 占位</span></div>
      <p style="margin:0 0 8px;color:var(--title);font-weight:600;">${subtitle}</p>
      <p class="muted" style="margin:0 0 16px;line-height:22px;">${desc}</p>
      <div class="button-row"><button class="btn" data-route="${route}">查 看</button></div>
    </div>
  `;
}

function renderSkillMarket() {
  const skills = visibleMarketSkills();
  const filterTabs = [
    ["all", "全部"],
    ["hot", "热门"],
    ["latest", "最新"],
  ];
  return `
    ${renderSkillBanner()}
    <section class="market-list-section">
      <div class="market-list-head">
        <div class="segmented">
          ${filterTabs.map(([key, label]) => `<button class="${state.marketFilter === key ? "active" : ""}" data-market-filter="${key}">${label}</button>`).join("")}
        </div>
        <span class="muted">${state.marketFilter === "hot" ? "按订阅量前 10 展示" : state.marketFilter === "latest" ? "展示权限范围内最新上架的 10 个企业或通用 Skill" : `共 ${skills.length} 个可订阅 Skill`}</span>
      </div>
      <div class="market-skill-grid">
        ${skills.map(renderMarketSkillCard).join("") || renderEmpty("暂无可订阅 Skill")}
      </div>
    </section>
  `;
}

function renderSkillBanner() {
  return `
    <section class="skill-banner">
      <div class="skill-banner-main">
        <div class="skill-banner-copy">
          <span class="skill-banner-eyebrow">通用能力市场</span>
          <h1>Skill：把执行规则交给智能体</h1>
          <p>发现、订阅和管理集团内已治理的 Skill，让智能体快速加载业务规则、工具方法和场景经验。</p>
        </div>
        <div class="skill-banner-search">
          <div class="search-box-line">
            <input class="market-search-input" data-search value="${state.search}" placeholder="搜索 Skill、业务场景或关键词" />
            <button class="market-search-btn"><span>⌕</span><span>搜 索</span></button>
            <button class="market-create-btn" data-workbench="personal">去创建 Skill</button>
          </div>
          <div class="hot-keywords">
            <strong>热门：</strong>
            ${["合同审查", "采购合规", "HR", "财税", "会议纪要", "安全培训", "发票"].map((word) => `<button data-keyword="${word}">${word}</button>`).join("")}
          </div>
        </div>
      </div>
      <div class="skill-banner-visual">
        <div class="banner-orbit">
          <div class="banner-node node-main"><strong>skill.md</strong><span>执行规则</span></div>
          <div class="banner-node node-a">安全扫描</div>
          <div class="banner-node node-b">上架治理</div>
          <div class="banner-node node-c">订阅调用</div>
        </div>
      </div>
    </section>
  `;
}

function renderAbilityMarket() {
  const abilities = visibleMarketAbilities();
  const groups = buildAbilityGroups(abilities);
  const showAxis = state.abilityCategoryFilter !== "all";
  const filterTabs = [
    ["all", "全部"],
    ["技术通用能力", "技术通用能力"],
    ["业务通用能力", "业务通用能力"],
    ["业务专业能力", "业务专业能力"],
  ];
  return `
    ${renderAbilityBanner()}
    <section class="market-list-section">
      <div class="market-list-head">
        <div class="segmented">
          ${filterTabs.map(([key, label]) => `<button class="${state.abilityCategoryFilter === key ? "active" : ""}" data-ability-category-filter="${key}">${label}</button>`).join("")}
        </div>
        <span class="muted">共 ${abilities.length} 个可用能力</span>
      </div>
    </section>
    ${groups.length ? showAxis ? `
      <section class="ability-domain-layout">
        ${renderAbilityDomainAxis(groups)}
        <div class="scenario-content">
          ${groups.map(renderAbilityGroup).join("")}
        </div>
      </section>
    ` : `
      <section class="scenario-content">
        ${groups.map(renderAbilityGroup).join("")}
      </section>
    ` : renderEmpty("暂无可用能力")}
  `;
}

function renderAbilityDomainAxis(groups) {
  const activeKey = state.activeAbilityGroup && groups.some((group) => group.key === state.activeAbilityGroup)
    ? state.activeAbilityGroup
    : groups[0]?.key;
  return `
    <aside class="ability-domain-axis" aria-label="业务域定位轴">
      ${groups.map((group) => `
        <button class="domain-axis-item ${activeKey === group.key ? "active" : ""}" data-scroll-group="${group.key}">
          <span class="domain-axis-dot"></span>
          <span class="domain-axis-label">${group.label}</span>
        </button>
      `).join("")}
    </aside>
  `;
}

function renderAbilityBanner() {
  return `
    <section class="skill-banner">
      <div class="skill-banner-main">
        <div class="skill-banner-copy">
          <span class="skill-banner-eyebrow">能力市场</span>
          <h1>能力：把可复用能力接入业务</h1>
          <p>汇聚集团内可复用的技术能力与业务能力，覆盖账号认证、权限管理、流程管理，以及人财法采等领域能力。</p>
        </div>
        <div class="skill-banner-search">
          <div class="search-box-line ability-search-line">
            <input class="market-search-input" data-search value="${state.search}" placeholder="搜索能力、领域或关键词" />
            <button class="market-search-btn"><span>⌕</span><span>搜 索</span></button>
            <button class="market-create-btn" data-open-ability-wizard>创建能力</button>
          </div>
          <div class="hot-keywords">
            <strong>热门：</strong>
            ${["账号认证", "权限管理", "流程管理", "人资", "财务", "法务", "采购"].map((word) => `<button data-keyword="${word}">${word}</button>`).join("")}
          </div>
        </div>
      </div>
      <div class="skill-banner-visual">
        <div class="banner-orbit">
          <div class="banner-node node-main"><strong>Ability</strong><span>能力服务</span></div>
          <div class="banner-node node-a">接入规范</div>
          <div class="banner-node node-b">统一治理</div>
          <div class="banner-node node-c">业务复用</div>
        </div>
      </div>
    </section>
  `;
}

function buildScenarioGroups(skills) {
  const preferred = ["法务", "采购", "HR", "财税", "培训", "安全", "制造", "办公", "合规", "合同", "问答"];
  const tagMap = new Map();
  skills.forEach((skill) => {
    const category = skill.category || skill.tags[0] || "其他";
    if (!tagMap.has(category)) tagMap.set(category, []);
    tagMap.get(category).push(skill);
  });
  const tags = Array.from(tagMap.keys()).sort((a, b) => {
    const ai = preferred.indexOf(a);
    const bi = preferred.indexOf(b);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return tagMap.get(b).length - tagMap.get(a).length;
  });
  return tags.map((tag) => ({
    key: tag,
    label: tag,
    desc: scenarioDesc(tag),
    skills: tagMap.get(tag),
  }));
}

function scenarioDesc(tag) {
  const map = {
    法务: "封装合同审查、风险识别和合规输出规则，让智能体按统一口径完成条款检查与建议生成。",
    采购: "提供供应商准入、询比价、合同流转和采购合规的可加载规则包，减少重复咨询。",
    培训: "面向员工培训、制度问答和考试生成，沉淀智能体可执行的学习与出题规则。",
    安全: "承载安全制度、应急处置和风险提醒规则，帮助智能体按规范输出可追溯答案。",
    制造: "服务设备、车间、供应链等制造流程，把产业实践转成可订阅、可调用的 Skill。",
    办公: "覆盖周报、材料整理、会议纪要等办公提效场景，沉淀稳定的输入、步骤和输出格式。",
    合规: "提供流程合规、材料检查、风险提示等规则包，辅助员工按制度办事。",
    合同: "聚焦合同文本理解、条款定位、风险等级和修订建议输出规范。",
    问答: "适合加载制度、手册、FAQ 后，为智能体提供稳定问答边界和引用口径。",
  };
  return map[tag] || `围绕${tag}场景沉淀可复用规则包，帮助员工快速找到可订阅、可加载的 Skill。`;
}

function visibleMarketAbilities() {
  return state.abilities.filter((ability) => {
    if (!["已开放", "已上架"].includes(ability.status)) return false;
    if (ability.serviceScope === "当前租户" && ability.tenant !== TENANT) return false;
    if (ability.serviceScope === "部分租户" && !(ability.scopeTenants || []).includes(TENANT)) return false;
    if (state.abilityCategoryFilter !== "all" && ability.category !== state.abilityCategoryFilter) return false;
    const keyword = state.search.trim().toLowerCase();
    if (!keyword) return true;
    return [ability.name, ability.intro, ability.tags.join(","), ability.category, ability.domain, ability.provider, ability.sourceApp].join(" ").toLowerCase().includes(keyword);
  });
}

function buildAbilityGroups(abilities) {
  const filteredCategory = state.abilityCategoryFilter;
  const preferred = filteredCategory === "all"
    ? BUSINESS_DOMAINS
    : ABILITY_SUBCATEGORIES[filteredCategory] || [];
  const groupMap = new Map();
  abilities.forEach((ability) => {
    const category = filteredCategory === "all"
      ? ability.domain || ability.category || ability.tags[0] || "其他"
      : resolveAbilitySubcategory(ability, filteredCategory);
    if (!groupMap.has(category)) groupMap.set(category, []);
    groupMap.get(category).push(ability);
  });
  const categories = filteredCategory === "all" ? Array.from(groupMap.keys()).sort((a, b) => {
    const ai = preferred.indexOf(a);
    const bi = preferred.indexOf(b);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return groupMap.get(b).length - groupMap.get(a).length;
  }) : preferred;
  return categories.map((category) => ({
    key: `ability-${category}`,
    label: category,
    desc: filteredCategory === "all" ? abilityScenarioDesc(category) : abilitySubcategoryDesc(category, filteredCategory),
    items: filteredCategory === "all" ? [] : abilitySubcategoryItems(category),
    abilities: groupMap.get(category) || [],
  }));
}

const ABILITY_SUBCATEGORIES = {
  技术通用能力: ["身份认证", "权限控制", "API 网关", "服务编排", "消息事件", "数据连接", "数据治理", "AI 能力", "安全风控", "研发运维"],
  业务通用能力: ["流程审批", "组织人员", "办公协同", "通知触达", "表单采集", "电子签章", "文件管理", "客户主数据", "供应商主数据", "经营分析"],
  业务专业能力: ["费用报销", "发票税务", "预算资金", "月结关账", "合同审查", "合规法务", "采购寻源", "订单履约", "招聘入职", "绩效培训", "生产制造", "设备质量", "仓储物流", "销售营销", "客服售后", "安全环保"],
};

function abilityCatalog() {
  return [
    ["技术通用能力", "身份认证", ["统一登录", "SSO", "多因子认证", "账号生命周期"]],
    ["技术通用能力", "权限控制", ["角色权限", "数据权限", "组织权限", "操作权限"]],
    ["技术通用能力", "API 网关", ["接口代理", "流量控制", "鉴权", "限流", "灰度"]],
    ["技术通用能力", "服务编排", ["流程编排", "服务聚合", "任务调度", "规则路由"]],
    ["技术通用能力", "消息事件", ["消息队列", "事件总线", "Webhook", "订阅通知"]],
    ["技术通用能力", "数据连接", ["数据源接入", "数据同步", "数据连接器", "数据映射"]],
    ["技术通用能力", "数据治理", ["数据质量", "主数据", "指标口径", "元数据管理"]],
    ["技术通用能力", "AI 能力", ["模型调用", "知识检索", "文本解析", "智能推荐"]],
    ["技术通用能力", "安全风控", ["安全扫描", "敏感信息识别", "风险校验", "审计留痕"]],
    ["技术通用能力", "研发运维", ["代码扫描", "日志监控", "告警", "配置中心", "CI/CD"]],
    ["业务通用能力", "流程审批", ["审批流", "任务流", "待办", "状态流转"]],
    ["业务通用能力", "组织人员", ["员工主数据", "组织架构", "岗位", "通讯录"]],
    ["业务通用能力", "办公协同", ["会议纪要", "文档解析", "材料生成", "知识问答"]],
    ["业务通用能力", "通知触达", ["短信", "邮件", "站内信", "企业微信 / 钉钉通知"]],
    ["业务通用能力", "表单采集", ["表单配置", "问卷收集", "材料上传", "信息核验"]],
    ["业务通用能力", "电子签章", ["电子签", "印章申请", "用印流转", "签署归档"]],
    ["业务通用能力", "文件管理", ["文件上传", "预览", "转码", "归档", "权限控制"]],
    ["业务通用能力", "客户主数据", ["客户档案", "联系人", "客户标签", "客户画像"]],
    ["业务通用能力", "供应商主数据", ["供应商档案", "资质", "黑名单", "合作状态"]],
    ["业务通用能力", "经营分析", ["指标查询", "报表生成", "异常提醒", "趋势分析"]],
    ["业务专业能力", "费用报销", ["费用校验", "差旅规则", "报销材料审核"]],
    ["业务专业能力", "发票税务", ["发票识别", "税率校验", "发票合规检查"]],
    ["业务专业能力", "预算资金", ["预算占用", "付款计划", "资金预测"]],
    ["业务专业能力", "月结关账", ["关账清单", "科目核对", "异常凭证识别"]],
    ["业务专业能力", "合同审查", ["合同要素识别", "条款风险", "修订建议"]],
    ["业务专业能力", "合规法务", ["合规审查", "授权委托", "证照资质", "法律咨询"]],
    ["业务专业能力", "采购寻源", ["供应商准入", "询价比价", "招标文件校验"]],
    ["业务专业能力", "订单履约", ["采购订单", "交付跟踪", "履约风险识别"]],
    ["业务专业能力", "招聘入职", ["简历筛选", "入职材料核验", "岗位匹配"]],
    ["业务专业能力", "绩效培训", ["绩效分析", "培训路径", "考试出题"]],
    ["业务专业能力", "生产制造", ["生产排程", "工艺参数", "物料齐套", "现场作业"]],
    ["业务专业能力", "设备质量", ["设备维保", "质量检验", "异常归因", "巡检"]],
    ["业务专业能力", "仓储物流", ["库存预测", "仓储调度", "物流路径", "交付预警"]],
    ["业务专业能力", "销售营销", ["线索评分", "商机预测", "报价推荐", "活动分析"]],
    ["业务专业能力", "客服售后", ["工单分派", "故障诊断", "备件推荐", "服务升级"]],
    ["业务专业能力", "安全环保", ["隐患识别", "能耗预测", "环保合规", "安全巡检"]],
  ];
}

const ABILITY_SUBCATEGORY_RULES = {
  技术通用能力: [
    ["身份认证", ["账号", "认证", "登录", "身份", "SSO", "多因子"]],
    ["权限控制", ["权限", "角色", "数据权限"]],
    ["API 网关", ["网关", "API"]],
    ["服务编排", ["流程", "编排", "任务", "调度"]],
    ["消息事件", ["消息", "事件", "Webhook", "通知"]],
    ["数据连接", ["数据连接", "数据源", "同步", "连接器"]],
    ["数据治理", ["数据质量", "主数据", "指标", "元数据"]],
    ["AI 能力", ["模型", "知识检索", "文本解析", "智能推荐"]],
    ["安全风控", ["安全", "风控", "风险", "审计"]],
    ["研发运维", ["研发", "代码", "日志", "监控", "告警", "配置"]],
  ],
  业务通用能力: [
    ["流程审批", ["审批", "流程", "待办"]],
    ["组织人员", ["员工", "组织", "岗位", "人资", "通讯录"]],
    ["办公协同", ["会议", "文档", "办公", "材料", "知识问答"]],
    ["通知触达", ["短信", "邮件", "站内信", "触达"]],
    ["表单采集", ["表单", "问卷", "采集", "核验"]],
    ["电子签章", ["电子签", "签章", "印章", "用印"]],
    ["文件管理", ["文件", "上传", "预览", "归档"]],
    ["客户主数据", ["客户", "联系人", "画像"]],
    ["供应商主数据", ["供应商", "黑名单", "资质"]],
    ["经营分析", ["经营", "分析", "报表", "趋势"]],
  ],
  业务专业能力: [
    ["费用报销", ["费用", "报销", "差旅"]],
    ["发票税务", ["发票", "税务", "税率"]],
    ["预算资金", ["预算", "资金", "付款"]],
    ["月结关账", ["月结", "关账", "凭证", "科目"]],
    ["合同审查", ["合同", "条款", "审查", "要素"]],
    ["合规法务", ["法务", "合规", "授权", "证照", "法律"]],
    ["采购寻源", ["采购", "寻源", "询价", "招标", "准入"]],
    ["订单履约", ["订单", "履约", "交付"]],
    ["招聘入职", ["招聘", "简历", "入职"]],
    ["绩效培训", ["绩效", "培训", "考试"]],
    ["生产制造", ["生产", "制造", "排程", "工艺", "物料"]],
    ["设备质量", ["设备", "质量", "维保", "巡检", "异常"]],
    ["仓储物流", ["仓储", "物流", "库存"]],
    ["销售营销", ["销售", "营销", "线索", "商机", "报价"]],
    ["客服售后", ["客服", "售后", "工单", "备件", "服务"]],
    ["安全环保", ["安全", "环保", "能耗", "隐患"]],
  ],
};

function resolveAbilitySubcategory(ability, parentCategory) {
  const scopedSubcategories = ABILITY_SUBCATEGORIES[parentCategory] || [];
  if (scopedSubcategories.includes(ability.domain)) return ability.domain;
  const text = [ability.name, ability.intro, ability.domain, ability.sourceApp, ...(ability.tags || [])].join(" ");
  const rules = ABILITY_SUBCATEGORY_RULES[parentCategory] || [];
  const matched = rules.find(([, keywords]) => keywords.some((keyword) => text.includes(keyword)));
  if (matched) return matched[0];
  const defaults = {
    技术通用能力: "服务编排",
    业务通用能力: "流程审批",
    业务专业能力: "经营分析",
  };
  return defaults[ability.category] || ability.domain || "其他";
}

function abilitySubcategoryDesc(category, parentCategory) {
  const map = {
    身份认证: "沉淀登录、身份校验、多因子认证和账号生命周期能力，让业务系统快速接入统一身份底座。",
    权限控制: "统一角色、组织、岗位、数据范围和操作权限模型，支撑多系统一致访问控制。",
    "API 网关": "提供接口代理、鉴权、限流、灰度和流量控制能力，降低系统接入成本。",
    服务编排: "围绕服务聚合、流程编排、任务调度和规则路由，支撑跨系统能力组合。",
    消息事件: "承载消息队列、事件总线、Webhook 和订阅通知，打通业务事件流转。",
    数据连接: "提供数据源接入、同步、映射和连接器能力，支撑业务数据快速集成。",
    数据治理: "沉淀数据质量、主数据、指标口径和元数据管理能力，提升数据可信度。",
    "AI 能力": "提供模型调用、知识检索、文本解析和智能推荐等智能化基础能力。",
    安全风控: "覆盖安全扫描、敏感信息识别、风险校验和审计留痕。",
    研发运维: "支撑代码扫描、日志监控、告警、配置中心和交付流水线。",
    流程审批: "沉淀审批流、任务流、待办和状态流转能力，支撑通用流程协同。",
    组织人员: "复用员工主数据、组织架构、岗位和通讯录能力，支持人员相关业务联动。",
    办公协同: "覆盖会议纪要、文档解析、材料生成和知识问答等办公提效场景。",
    通知触达: "提供短信、邮件、站内信及企业协同工具触达能力。",
    表单采集: "支持表单配置、问卷收集、材料上传和信息核验。",
    电子签章: "覆盖电子签、印章申请、用印流转和签署归档。",
    文件管理: "提供文件上传、预览、转码、归档和权限控制。",
    客户主数据: "沉淀客户档案、联系人、客户标签和画像能力。",
    供应商主数据: "沉淀供应商档案、资质、黑名单和合作状态能力。",
    经营分析: "提供指标查询、报表生成、异常提醒和趋势分析能力。",
    费用报销: "覆盖费用校验、差旅规则和报销材料审核。",
    发票税务: "提供发票识别、税率校验和发票合规检查。",
    预算资金: "支撑预算占用、付款计划和资金预测。",
    月结关账: "沉淀关账清单、科目核对和异常凭证识别能力。",
    合同审查: "覆盖合同要素识别、条款风险和修订建议。",
    合规法务: "支撑合规审查、授权委托、证照资质和法律咨询。",
    采购寻源: "覆盖供应商准入、询价比价和招标文件校验。",
    订单履约: "支撑采购订单、交付跟踪和履约风险识别。",
    招聘入职: "覆盖简历筛选、入职材料核验和岗位匹配。",
    绩效培训: "支撑绩效分析、培训路径和考试出题。",
    生产制造: "覆盖生产排程、工艺参数、物料齐套和现场作业。",
    设备质量: "支撑设备维保、质量检验、异常归因和巡检。",
    仓储物流: "覆盖库存预测、仓储调度、物流路径和交付预警。",
    销售营销: "支撑线索评分、商机预测、报价推荐和活动分析。",
    客服售后: "覆盖工单分派、故障诊断、备件推荐和服务升级。",
    安全环保: "支撑隐患识别、能耗预测、环保合规和安全巡检。",
  };
  return map[category] || `围绕${parentCategory.replace(/能力$/u, "")}下的${category}沉淀可复用能力。`;
}

function abilitySubcategoryItems(category) {
  return abilityCatalog().find(([, module]) => module === category)?.[2] || [];
}

function abilityScenarioDesc(category) {
  const map = {
    账号认证: "沉淀登录、身份校验、多因子认证和账号生命周期能力，让业务系统快速接入统一身份底座。",
    权限管理: "提供角色、组织、岗位、数据范围和操作权限模型，支撑多系统复用一致的访问控制能力。",
    流程管理: "围绕审批、任务、状态和回调编排沉淀流程能力，帮助业务快速搭建可治理的流转链路。",
    人资: "复用员工、组织、岗位和任职关系等人资基础能力，支撑权限、流程和业务应用联动。",
    财务: "封装预算、费用、单据和科目校验等财务规则能力，降低重复开发和规则不一致风险。",
    法务: "提供合同要素、文本识别和风险辅助能力，为法务审查、归档和合规场景提供基础支撑。",
    采购: "沉淀供应商、品类、准入和履约相关能力，支撑采购流程中的标准化判断与复用。",
  };
  return map[category] || `围绕${category}领域沉淀可复用能力，帮助业务应用快速接入统一能力底座。`;
}

function renderAbilityGroup(group) {
  const expanded = Boolean(state.expandedGroups[group.key]);
  const visibleAbilities = expanded ? group.abilities : group.abilities.slice(0, 3);
  return `
    <section class="scenario-row ability-domain-section" id="${group.key}" data-ability-domain="${group.key}">
      <div class="scenario-intro">
        <h2>${group.label}</h2>
        <p>${group.desc}</p>
        ${group.items?.length ? `<div class="ability-item-tags">${group.items.map((item) => `<span>${item}</span>`).join("")}</div>` : ""}
        ${group.abilities.length > 3 ? `<button class="scenario-more" data-toggle-group="${group.key}">${expanded ? "收起" : `展开全部 ${group.abilities.length} 个`}</button>` : ""}
      </div>
      <div class="scenario-skills">
        ${visibleAbilities.map(renderScenarioAbility).join("") || renderAbilityGroupEmpty(group.label)}
      </div>
    </section>
  `;
}

function renderAbilityGroupEmpty(label) {
  return `
    <div class="ability-group-empty">
      <strong>${label}</strong>
      <span>暂无可用能力</span>
    </div>
  `;
}

function renderScenarioAbility(ability) {
  const abilityCategory = ability.category || (ability.type === "platform" ? "技术能力" : "业务能力");
  return `
    <article class="scenario-skill-card ability-card" data-ability-detail="${ability.id}" tabindex="0" role="button" aria-label="查看${escapeAttr(ability.name)}详情">
      <div class="ability-card-head">
        <div class="ability-logo ${abilityCategoryClass(ability.category)}" style="background:${abilityLogoGradient(ability.category)}">${abilityLogoChar(ability.category)}</div>
        <div class="ability-title-wrap">
          <h3>${ability.name}</h3>
          <span class="ability-subtitle">by${ability.owner} · ${ability.sourceApp || ability.provider} · ${ability.tenant || TENANT}</span>
        </div>
      </div>
      <div class="ability-class-line">
        <span class="ability-type-chip ${abilityCategoryClass(abilityCategory)}">${abilityCategoryLabel(abilityCategory)}</span>
        ${ability.serviceMethods.map((method) => `<span class="ability-method-chip ${abilityMethodClass(method)}">${method}</span>`).join("")}
      </div>
      <div class="scenario-desc ability-desc" title="${escapeAttr(ability.intro)}"><p>${ability.intro}</p></div>
      <div class="ability-bottom-line">
        <div class="scenario-tags ability-tags">${ability.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <span class="ability-version-badge">v${ability.version}</span>
        <span class="ability-download-stat">${getAbilityDownloadCount(ability)} 订阅</span>
      </div>
    </article>
  `;
}

function abilityCategoryLabel(category) {
  return category.replace(/能力$/u, "");
}

function abilityCategoryClass(category) {
  return {
    技术通用能力: "platform",
    业务通用能力: "common",
    业务专业能力: "professional",
  }[category] || "default";
}

function abilityLogoChar(category) {
  return {
    技术通用能力: "技",
    业务通用能力: "通",
    业务专业能力: "专",
  }[category] || "能";
}

function abilityLogoGradient(category) {
  return {
    技术通用能力: "linear-gradient(135deg, #1677ff 0%, #69b1ff 100%)",
    业务通用能力: "linear-gradient(135deg, #52c41a 0%, #95de64 100%)",
    业务专业能力: "linear-gradient(135deg, #fa8c16 0%, #ffd666 100%)",
  }[category] || "linear-gradient(135deg, #8c8c8c 0%, #d9d9d9 100%)";
}

function abilityMethodClass(method) {
  return {
    API: "method-api",
    MCP: "method-mcp",
    CLI: "method-cli",
    Skill: "method-skill",
    Webhook: "method-webhook",
    数据连接器: "method-data",
  }[method] || "method-default";
}

function renderScenarioGroup(group) {
  const expanded = Boolean(state.expandedGroups[group.key]);
  const visibleSkills = expanded ? group.skills : group.skills.slice(0, 3);
  return `
    <section class="scenario-row">
      <div class="scenario-intro">
        <h2>${group.label}</h2>
        <p>${group.desc}</p>
        <span class="scenario-more">展开全部</span>
      </div>
      <div class="scenario-skills">
        ${visibleSkills.map(renderScenarioSkill).join("")}
        ${group.skills.length > 3 ? `<div class="scenario-expand"><button class="link-btn" data-toggle-group="${group.key}">${expanded ? "收起" : `展开全部 ${group.skills.length} 个`}</button></div>` : ""}
      </div>
    </section>
  `;
}

function renderScenarioSkill(skill) {
  return `
    <article class="scenario-skill-card">
      <span class="skill-type-badge ${typeClass(skill.type)}">${skill.type === "common" ? "通用" : skill.type === "enterprise" ? "企业" : "个人"}</span>
      <div class="scenario-card-head">
        <div class="skill-logo">${typeIcon(skill.type)}</div>
        <div class="scenario-title-wrap">
          <h3>${skill.name}</h3>
          <span>by ${skill.owner}</span>
        </div>
      </div>
      <div class="scenario-desc" title="${escapeAttr(skill.intro)}"><p>${skill.intro}</p></div>
      <div class="scenario-tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <div class="scenario-skill-foot">
        <span class="muted">v${skill.version} · ${skill.calls || 0} 调用</span>
        <button class="btn btn-sm btn-primary" data-detail="${skill.id}">订阅</button>
      </div>
    </article>
  `;
}

function renderMarketSkillCard(skill) {
  return `
    <article class="scenario-skill-card market-skill-card" data-detail="${skill.id}" tabindex="0" role="button" aria-label="查看${escapeAttr(skill.name)}详情">
      <span class="skill-type-badge ${typeClass(skill.type)}">${skill.type === "common" ? "通用" : "企业"}</span>
      <div class="scenario-card-head">
        <div class="skill-logo">${typeIcon(skill.type)}</div>
        <div class="scenario-title-wrap">
          <h3>${skill.name}</h3>
          <span>by ${skill.owner} · ${skill.org}</span>
        </div>
      </div>
      <div class="scenario-desc" title="${escapeAttr(skill.intro)}"><p>${skill.intro}</p></div>
      <div class="scenario-tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <div class="scenario-skill-foot">
        <span class="muted">v${skill.version}</span>
        <span class="muted">${skill.type === "enterprise" ? `${getSkillDownloadCount(skill)} 订阅` : `${getSkillDownloadCount(skill)} 下载`}</span>
      </div>
    </article>
  `;
}

function renderSkillCard(skill) {
  return `
    <article class="card skill-card">
      <div class="skill-card-head">
        <div class="type-icon ${skill.type}">${typeIcon(skill.type)}</div>
        <div>
          <h3>${skill.name}</h3>
          <div class="tags" style="margin-top:8px;">
            <span class="tag ${typeClass(skill.type)}">${typeLabel(skill.type)}</span>
            <span class="tag">v${skill.version}</span>
          </div>
        </div>
      </div>
      <p>${skill.intro}</p>
      <div class="tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <div class="skill-card-footer">
        <span class="muted">${getSkillSubscriptionDisplayCount(skill)} 订阅 · ${skill.calls || 0} 调用</span>
        <div class="inline-actions">
          <button class="link-btn" data-detail="${skill.id}">详情</button>
          ${skill.type === "personal" ? "" : `<button class="btn btn-sm btn-primary" data-detail="${skill.id}">订阅</button>`}
        </div>
      </div>
    </article>
  `;
}

function renderPlaceholder(title, desc, action) {
  return `
    <div class="page-head">
      <div>
        <h1 class="page-title">${title}</h1>
        <p class="page-desc">V1 先完成入口占位，后续接入完整资产生命周期。</p>
      </div>
      <button class="btn btn-primary">${action}</button>
    </div>
    <div class="card placeholder">
      <div>
        <h2 class="page-title">${title}即将接入</h2>
        <p style="line-height:24px;">${desc}</p>
        <div class="grid grid-3" style="margin-top:18px;">
          <div><span class="tag blue">统一目录</span><p class="muted">资产分类、标签和详情框架</p></div>
          <div><span class="tag blue">治理预留</span><p class="muted">审核、上下架与版本追踪</p></div>
          <div><span class="tag blue">调用扩展</span><p class="muted">后续对接调用、计量和授权</p></div>
        </div>
      </div>
      <div class="blue-scene"></div>
    </div>
  `;
}

function renderAbilityDetailDrawer() {
  if (!state.detailAbilityId) return "";
  const ability = state.abilities.find((item) => item.id === state.detailAbilityId);
  if (!ability) return "";
  const detailApp = getDetailAbilityApp();
  const tabs = [
    ["overview", "概览"],
    ...ability.serviceMethods.map((method) => [`service-${method}`, method]),
    ["docs", "使用文档"],
    ["versions", "版本记录"],
  ];
  const tagChips = (ability.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  return `
    <div class="drawer-backdrop open" data-close-ability-detail>
      <aside class="drawer detail-drawer">
        <div class="drawer-head">
          <h2 class="modal-title">能力详情</h2>
          <button class="close-btn" data-close-ability-detail>×</button>
        </div>
        <div class="drawer-body">
          <div class="detail-page detail-drawer-page">
            <section class="detail-hero">
              <span class="detail-type-corner ${abilityCategoryClass(ability.category)}">${abilityCategoryLabel(ability.category)}</span>
              <div class="detail-logo" style="background:${abilityLogoGradient(ability.category)}">${abilityLogoChar(ability.category)}</div>
              <div class="detail-main">
                <div class="detail-title-line">
                  <h1>${escapeHtml(ability.name)}</h1>
                  <span class="detail-version">v${escapeHtml(ability.version)}</span>
                </div>
                <div class="detail-meta">
                  <span class="ability-type-chip ${abilityCategoryClass(ability.category)}">${abilityCategoryLabel(ability.category)}</span>
                  <span class="detail-category">${escapeHtml(ability.domain || "")}</span>
                  <span>·</span>
                  <span class="detail-owner">${escapeHtml(ability.sourceApp)}</span>
                  <span>·</span>
                  <span>${ability.updatedAt}</span>
                </div>
                <p class="detail-description">${escapeHtml(ability.intro)}</p>
                ${tagChips ? `<div class="tags">${tagChips}</div>` : ""}
              </div>
              ${renderAbilityDetailPrimaryAction(ability, detailApp)}
            </section>
            <nav class="detail-tabs">
              ${tabs.map(([key, label]) => `<button class="${state.detailAbilityTab === key ? "active" : ""}" data-ability-detail-tab="${key}">${label}</button>`).join("")}
            </nav>
            <section class="detail-panel">
              ${renderAbilityDetailTabContent(ability)}
            </section>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function getDetailAbilityApp() {
  if (!state.detailAbilityAppId) return null;
  return getManagedAppOptions().find((app) => app.id === state.detailAbilityAppId) || null;
}

function renderAbilityDetailPrimaryAction(ability, app) {
  if (!app) return renderServiceDownloadButton(ability.id, "ALL", "订阅全部服务");
  const isLatest = isAbilityLatestSubscribedByApp(ability, app.id);
  if (isLatest) return `<span class="ability-latest-hint">已订阅最新版本</span>`;
  return `
    <button class="service-download-btn" data-download-ability-app="${ability.id}" data-app-id="${app.id}" data-method="ALL" data-version="${escapeAttr(ability.version)}">
      下载最新版本
    </button>
  `;
}

function renderAbilityDetailTabContent(ability) {
  if (state.detailAbilityTab.startsWith("service-")) return renderAbilityServiceDetail(ability, state.detailAbilityTab.replace("service-", ""));
  if (state.detailAbilityTab === "docs") return renderAbilityDocsDetail(ability);
  if (state.detailAbilityTab === "versions") return renderAbilityVersionsDetail(ability);
  return renderAbilityOverviewDetail(ability);
}

function renderAbilityOverviewDetail(ability) {
  return `
    <div class="ability-tab-surface">
      <div class="ability-section-head">
        <h2>能力概览</h2>
      </div>
      <div class="ability-rich-text ability-md-preview">${renderAbilityOverviewContent(ability)}</div>
    </div>
  `;
}


function buildNormalizedAbilityOverview(ability) {
  const overview = ability.overview || {};
  const markdown = String(overview.markdown || "").trim();
  if (overview.mode === "file") {
    return { mode: "file", file: overview.file || "", markdown: markdown || buildAbilityOverviewMarkdown(ability) };
  }
  return { mode: "markdown", markdown: shouldUseGeneratedOverview(markdown, ability) ? buildAbilityOverviewMarkdown(ability) : markdown, file: overview.file || "" };
}

function shouldUseGeneratedOverview(markdown, ability) {
  if (!markdown) return true;
  const plain = markdown.replace(/^#+\s+/gm, "").trim();
  const intro = String(ability.intro || "").trim();
  return plain === `${ability.name}\n\n${intro}` || plain === `${ability.name}\n${intro}` || markdown.length < 120;
}

function resolveAbilityOverviewMarkdown(ability) {
  return ability.overview?.markdown || buildAbilityOverviewMarkdown(ability);
}

function buildAbilityOverviewMarkdown(ability) {
  const detail = ABILITY_OVERVIEW_SECTIONS[ability.id] || buildGeneratedOverviewSections(ability);
  return `# ${ability.name}

## 能力定位
${ability.intro || `面向${ability.domain || "业务"}场景提供标准化能力服务。`}

## 适用场景
${detail.scenarios.map((item) => `- ${item}`).join("\n")}

## 输入与输出
### 主要输入
- 业务系统或智能体提交的标准请求参数
- 当前租户、用户、组织或业务对象上下文
- 调用方按服务方式传入的扩展字段

### 主要输出
${detail.outputs.map((item) => `- ${item}`).join("\n")}

## 服务方式
${normalizeAbilityServiceMethods(ability.serviceMethods).map((method) => `- ${method}：${abilityServiceMethodIntro(method)}`).join("\n")}

## 接入流程
1. 在能力详情中选择适合的服务方式。
2. 为负责的应用订阅对应服务并获取网关使用身份。
3. 按使用文档完成鉴权、参数映射和联调。
4. 在业务系统或智能体中按服务边界上线使用。

## 使用边界
${detail.boundaries.map((item) => `- ${item}`).join("\n")}

## 业务价值
${detail.value}

## 维护信息
- 来源应用：${ability.sourceApp || ability.provider || "能力来源应用"}
- 发布人：${ability.owner || "能力发布人"}
- 服务范围：${ability.serviceScope || "当前租户"}
- 当前版本：v${ability.version || "1.0.0"}`;
}

function abilityServiceMethodIntro(method) {
  return {
    API: "适合业务系统通过 REST/JSON 方式同步或异步调用。",
    MCP: "适合智能体通过标准 Tool 调用能力服务。",
    CLI: "适合通过命令行工具在终端或脚本中快速调用。",
    Skill: "适合智能体加载规则包、流程说明和知识资源。",
  }[method] || "适合按该服务协议完成能力接入。";
}

function renderAbilityOverviewContent(ability) {
  return markdownToHtml(resolveAbilityOverviewMarkdown(ability));
}

function buildGeneratedOverviewSections(ability) {
  return {
    scenarios: [`${ability.domain}业务系统接入`, "智能体或自动化流程调用", "跨应用复用标准能力"],
    outputs: ["标准化调用结果", "业务处理状态", "异常提示与追踪信息"],
    boundaries: ["关键业务结论需按所属业务制度复核", "调用方需遵守服务范围和频率限制", "涉及敏感数据时需按租户安全要求处理"],
    value: `面向${ability.domain}场景沉淀可复用服务，帮助业务团队减少重复建设并统一接入口径。`,
  };
}

function renderAbilityServiceDetail(ability, method) {
  if (method === "API") return renderApiServiceDetail(ability);
  if (method === "MCP") return renderMcpServiceDetail(ability);
  if (method === "CLI") return renderCliServiceDetail(ability);
  if (method === "Skill") return renderSkillServiceDetail(ability);
  return renderGenericServiceDetail(ability, method);
}

function renderGenericServiceDetail(ability, method) {
  const config = ability.serviceConfigs?.[method] || {};
  const entries = Object.entries(config).filter(([, value]) => String(value || "").trim());
  return `
    <div class="ability-service-stack">
      <div class="ability-tab-surface">
        <div class="service-market-head">
          <div>
            ${renderServiceTitle(ability, method, config)}
            <p>${escapeHtml(ability.intro)}</p>
          </div>
          ${renderSubscriptionAction(ability, method, `订阅 ${method}`)}
        </div>
        <div class="ability-config-grid">
          ${entries.map(([key, value]) => renderAbilityConfigItem(key, value)).join("") || `<div class="ability-empty-note">该服务方式暂无详细配置。</div>`}
        </div>
      </div>
      ${renderServiceVersionHistory(ability, method)}
    </div>
  `;
}

function renderApiServiceDetail(ability) {
  const config = ability.serviceConfigs?.API || {};
  const endpoints = parseApiEndpoints(config.endpoints, ability);
  const visibleEndpoints = state.openApiExpanded ? endpoints : endpoints.slice(0, 4);
  return `
    <div class="ability-service-stack">
      <div class="openapi-doc-surface">
        <div class="openapi-doc-head">
          ${renderServiceTitle(ability, "API", config)}
          ${renderSubscriptionAction(ability, "API", "订阅 API")}
        </div>
        <div class="openapi-endpoint-list">
          ${visibleEndpoints.map((item) => renderOpenApiEndpointItem(item)).join("")}
        </div>
        ${endpoints.length > 4 ? `<button class="openapi-expand-btn" data-openapi-expand="${state.openApiExpanded ? "false" : "true"}">${state.openApiExpanded ? "收起接口" : `展开其余 ${endpoints.length - 4} 个接口`}</button>` : ""}
      </div>
      ${renderServiceVersionHistory(ability, "API")}
    </div>
  `;
}

function renderOpenApiEndpointItem(item) {
  return `
    <article class="openapi-endpoint-card">
      <div class="openapi-endpoint-route">
        <span class="openapi-method ${item.method.toLowerCase()}">${item.method}</span>
        <code>${escapeHtml(item.path)}</code>
      </div>
      <p>${escapeHtml(item.desc)}</p>
    </article>
  `;
}

function parseApiEndpoints(endpoints, ability) {
  const lines = String(endpoints || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const parsed = lines.map((line) => {
    const match = line.match(/^(GET|POST|PUT|PATCH|DELETE)\s+([^\s]+)\s*[-—]\s*(.+)$/i);
    if (match) return { method: match[1].toUpperCase(), path: match[2], desc: match[3] };
    return null;
  }).filter(Boolean);
  if (parsed.length) return parsed;
  const safeName = safeFileName(ability.name).toLowerCase();
  return [
    { method: "POST", path: `/${safeName}/execute`, desc: "执行能力" },
    { method: "POST", path: `/${safeName}/batch/execute`, desc: "批量执行能力" },
    { method: "POST", path: `/${safeName}/validate`, desc: "提交参数校验" },
    { method: "GET", path: `/${safeName}/{id}/result`, desc: "查询执行结果" },
    { method: "GET", path: `/${safeName}/{id}/trace`, desc: "获取调用链路信息" },
    { method: "GET", path: `/${safeName}/quota`, desc: "查询租户调用额度" },
    { method: "PUT", path: `/${safeName}/{id}/callback`, desc: "更新异步回调地址" },
    { method: "DELETE", path: `/${safeName}/{id}/cache`, desc: "清理指定结果缓存" },
  ];
}

function renderMcpServiceDetail(ability) {
  const config = ability.serviceConfigs?.MCP || {};
  const tools = parseMcpTools(config.tools);
  return `
    <div class="ability-service-stack">
      <div class="mcp-manifest-surface">
        <div class="mcp-manifest-head">
          ${renderServiceTitle(ability, "MCP", config)}
          ${renderSubscriptionAction(ability, "MCP", "订阅 MCP")}
        </div>
        <div class="mcp-manifest-tools">
          ${tools.map((tool) => `
            <article class="mcp-manifest-tool">
              <div>
                <strong><span aria-hidden="true">⌕</span>${escapeHtml(tool.name)}</strong>
                <p>${escapeHtml(tool.desc)}</p>
              </div>
              <span>${escapeHtml(tool.protocol)}</span>
            </article>
          `).join("")}
        </div>
      </div>
      ${renderServiceVersionHistory(ability, "MCP")}
    </div>
  `;
}

function parseMcpTools(tools) {
  const names = String(tools || "query,create,update").split(/[，,\n]/).map((item) => item.trim()).filter(Boolean);
  return names.map((name, index) => ({
    name,
    desc: index === 0 ? "查询与检索业务对象，返回结构化结果。" : index === 1 ? "创建或提交业务处理请求。" : "更新状态或执行补充操作。",
    protocol: index % 2 === 0 ? "stdio/http" : "http",
  }));
}

function renderCliServiceDetail(ability) {
  const config = ability.serviceConfigs?.CLI || {};
  return `
    <div class="ability-service-stack">
      <div class="ability-tab-surface">
        <div class="service-market-head">
          <div>
            ${renderServiceTitle(ability, "CLI", config)}
            <p>适合通过命令行工具在终端或脚本中快速调用。</p>
          </div>
          ${renderSubscriptionAction(ability, "CLI", "订阅 CLI")}
        </div>
        <div class="cli-install-panel">
          <div>
            <span>运行环境</span>
            <strong>${escapeHtml(config.runtime || "Node.js / Python / Shell")}</strong>
          </div>
          <div>
            <span>包文件</span>
            <strong>${escapeHtml(config.packageFile || "cli-package.zip")}</strong>
          </div>
        </div>
        ${renderCodeSample("安装命令", `npm install -g ${config.command || "ability-cli"}`)}
        ${renderCodeSample("使用示例", `${config.command || "ability-cli"} ${config.args || "--input <file> --format json"}`)}
      </div>
      ${renderServiceVersionHistory(ability, "CLI")}
    </div>
  `;
}

function renderSkillServiceDetail(ability) {
  const config = ability.serviceConfigs?.Skill || {};
  const skills = resolveAbilitySkillList(ability, config);
  return `
    <div class="ability-service-stack">
      <div class="ability-tab-surface skill-market-surface">
        <div class="service-market-head">
          <div>
            <h2 class="skill-list-title">已关联 ${skills.length} 个 Skills</h2>
            <p>该能力关联的 Skill 服务，可进入详情查看资源包目录、使用说明和版本历史。</p>
          </div>
          ${renderSubscriptionAction(ability, "Skill", "订阅全部 Skills")}
        </div>
        <div class="market-skill-grid ability-skill-grid">
          ${skills.map(renderMarketSkillCard).join("")}
        </div>
      </div>
      ${renderServiceVersionHistory(ability, "Skill")}
    </div>
  `;
}

function renderServiceTitle(ability, method, config = {}, overrideName = "") {
  return `
    <div class="service-title-line">
      <h2>${escapeHtml(overrideName || abilityServiceTitle(method, config, ability))}</h2>
      <span>v${escapeHtml(normalizeVersionText(resolveServiceVersion(ability, method, config)))}</span>
    </div>
  `;
}

function renderServiceDownloadButton(abilityId, method, label = "订阅") {
  return `<button class="service-download-btn" data-open-subscription data-subscription-type="ability" data-subscription-id="${abilityId}" data-method="${escapeAttr(method)}" title="${escapeAttr(label)}" aria-label="${escapeAttr(label)}">${escapeHtml(label)}</button>`;
}

function renderSubscriptionAction(ability, method, label = "订阅") {
  if (!SHOW_ABILITY_SERVICE_SUBSCRIPTION_ACTION) return "";
  return `
    <div class="subscription-action">
      <span>${getAbilityDownloadCount(ability)}订阅</span>
      ${renderServiceDownloadButton(ability.id, method, label)}
    </div>
  `;
}

function resolveServiceVersion(ability, method, config = {}) {
  if (config.version) return config.version;
  if (method === "API" && config.specVersion) return config.specVersion;
  if (method === "CLI" && config.version) return config.version;
  return ability.version || "1.0.0";
}

function normalizeVersionText(version) {
  return String(version || "1.0.0").replace(/^v/i, "");
}

function renderServiceVersionHistory(ability, method) {
  const versions = buildServiceVersions(ability, method);
  const detailApp = getDetailAbilityApp();
  return `
    <div class="detail-card service-version-card">
      <h2>版本历史</h2>
      <div class="table-wrap">
        <table class="table service-version-table">
          <thead><tr><th>版本</th><th>发布时间</th><th>状态</th><th>更新说明</th>${detailApp ? "<th>资源包</th>" : ""}</tr></thead>
          <tbody>${versions.map((version) => `
            <tr>
              <td>v${escapeHtml(normalizeVersionText(version.version))}</td>
              <td>${escapeHtml(version.date)}</td>
              <td>${statusTag(version.status)}</td>
              <td>${escapeHtml(version.note)}</td>
              ${detailApp ? `<td><button class="link-btn" data-download-ability-app="${ability.id}" data-app-id="${detailApp.id}" data-method="${escapeAttr(method)}" data-version="${escapeAttr(version.version)}">下载</button></td>` : ""}
            </tr>
          `).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function buildServiceVersions(ability, method) {
  const config = ability.serviceConfigs?.[method] || {};
  const currentVersion = resolveServiceVersion(ability, method, config);
  const baseVersions = ability.versions?.length ? ability.versions : buildDefaultAbilityVersions(ability);
  return baseVersions.map((version, index) => ({
    version: index === 0 ? currentVersion : version.version,
    date: version.date,
    status: index === 0 ? "当前版本" : version.status,
    note: index === 0 ? `${method} 服务方式当前接入资料版本。` : `${method} 服务方式历史接入资料。`,
  }));
}

function resolveAbilitySkillList(ability, config = {}) {
  const linkedIds = ability.linkedSkillIds || (ability.linkedSkillId ? [ability.linkedSkillId] : []);
  const linked = linkedIds.map((id) => state.skills.find((skill) => skill.id === id)).filter(Boolean);
  if (linked.length) return linked;
  const linkedBySkill = state.skills.filter((skill) => (
    skill.type === "enterprise"
    && (skill.linkedAbilityId === ability.id || (!skill.linkedAbilityId && skill.linkedAbilityName === ability.name))
  ));
  if (linkedBySkill.length) return linkedBySkill;
  const related = state.skills.filter((skill) => (
    skill.type !== "personal"
    && (skill.tags || []).some((tag) => [ability.domain, ...(ability.tags || [])].includes(tag))
  ));
  if (related.length) return related.slice(0, 3);
  const available = state.skills.filter((skill) => skill.type !== "personal");
  if (available.length) return available.slice(0, 3);
  const skillName = config.skillName || `${ability.name} Skill`;
  const version = config.version || ability.version || "1.0.0";
  return [{
    id: `${ability.id}-skill-preview`,
    name: skillName,
    version,
    intro: ability.intro,
    type: "enterprise",
    owner: ability.owner,
    tags: ability.tags || [],
    resourcePackage: { name: config.packageFile || `${safeFileName(skillName)}-资源包.zip`, size: "128 KB" },
    resources: [
      { name: "prompts/调用提示.md", size: "6 KB" },
      { name: "templates/输出模板.docx", size: "24 KB" },
      { name: "knowledge/业务规则.md", size: "12 KB" },
      { name: "examples/示例输入.csv", size: "8 KB" },
    ],
    skillMd: `# ${skillName}\n\n## Skill 目标\n${ability.intro || "沉淀可复用的业务规则、操作步骤和输出要求。"}\n\n## 输入要求\n业务材料、场景目标、适用规则和期望输出。\n\n## 执行步骤\n1. 识别输入材料中的关键场景和约束条件。\n2. 按资源包中的规则、模板和示例生成结果。\n3. 对缺失信息和不确定内容标记待确认。\n\n## 输出格式\n结论摘要、结构化明细、风险提示、后续动作。\n\n## 边界\n不得编造依据；涉及合规、安全或审批结论时提示人工复核。`,
    versions: [
      { version, date: ability.updatedAt || "2026-05-01", status: "当前版本", note: "当前 Skill 资源包版本" },
      { version: previousMinorVersion(normalizeVersionText(version)), date: shiftDate(ability.updatedAt || "2026-05-01", -21), status: "历史版本", note: "优化资源目录和调用提示" },
    ],
  }];
}

function renderCodeSample(title, code) {
  return `
    <section class="code-sample-card">
      <div><strong>${escapeHtml(title)}</strong><button class="link-btn" data-copy-text="${escapeAttr(code)}">复制</button></div>
      <pre>${escapeHtml(code)}</pre>
    </section>
  `;
}

function buildDefaultRequestExample(ability) {
  return `{\n  "abilityCode": "${ability.id}",\n  "input": "示例业务输入",\n  "tenant": "${TENANT}"\n}`;
}

function buildDefaultResponseExample() {
  return `{\n  "code": "0",\n  "message": "success",\n  "data": {\n    "result": "处理结果"\n  }\n}`;
}

function renderAbilityVersionsDetail(ability) {
  const versions = ability.versions?.length ? ability.versions : buildDefaultAbilityVersions(ability);
  return `
    <div class="ability-tab-surface">
      <div class="ability-section-head">
        <h2>版本记录</h2>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>版本</th><th>发布时间</th><th>状态</th><th>更新说明</th></tr></thead>
          <tbody>
            ${versions.map((version) => `
              <tr>
                <td>v${escapeHtml(version.version)}</td>
                <td>${escapeHtml(version.date)}</td>
                <td>${statusTag(version.status)}</td>
                <td>${escapeHtml(version.note)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAbilityFact(label, value) {
  return `
    <div class="ability-fact">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value || "-")}</strong>
    </div>
  `;
}

function abilityServiceTitle(method, config, ability) {
  if (method === "API") return config.apiName || config.serviceName || config.name || config.title || `${ability.name} API`;
  if (method === "MCP") return config.serverName || config.serviceName || config.name || config.title || `${ability.name} MCP Server`;
  if (method === "CLI") return config.command || `${ability.name} CLI`;
  if (method === "Skill") return config.skillName || `${ability.name} Skill`;
  return `${ability.name} ${method}`;
}


function renderAbilityConfigItem(key, value) {
  const isLong = String(value).includes("\n") || String(value).length > 80;
  return `
    <div class="ability-config-item ${isLong ? "wide" : ""}">
      <span>${serviceConfigLabel(key)}</span>
      ${isLong ? `<pre>${escapeHtml(value)}</pre>` : `<strong>${escapeHtml(value)}</strong>`}
    </div>
  `;
}

function renderAbilityDocsDetail(ability) {
  const docs = ability.docs || {};
  return `
    <div class="detail-card">
      <div class="ability-section-head">
        <h2>使用文档</h2>
      </div>
      ${renderAbilityDocsContent(ability, docs)}
    </div>
  `;
}

function renderAbilityDocsContent(ability, docs) {
  if (docs.mode === "markdown" && String(docs.markdown || "").trim()) {
    return `<div class="ability-rich-text">${markdownToHtml(docs.markdown)}</div>`;
  }
  if (docs.mode === "file" && docs.file) {
    return `
      <div class="ability-file-preview">
        <strong>${escapeHtml(docs.file)}</strong>
        <span>发布人上传的使用文档，包含接入步骤、参数说明、错误码或使用边界。</span>
        <button class="btn" data-download-ability-doc="${ability.id}">订阅文档</button>
      </div>
    `;
  }
  if (docs.mode === "link" && docs.link) {
    return `
      <div class="ability-file-preview">
        <strong>${escapeHtml(docs.link)}</strong>
        <span>发布人提供的外部使用文档链接。</span>
        <button class="btn" data-open-ability-doc="${ability.id}">打开链接</button>
      </div>
    `;
  }
  return `<div class="ability-empty-note">暂无使用文档。</div>`;
}

function renderSkillDetailPage() {
  const skill = state.skills.find((item) => item.id === state.detailSkillId);
  if (!skill) {
    return `
      <div class="detail-page">
        <div class="breadcrumb"><button class="link-btn" data-route="skills">Skill 市场</button><span>/</span><span>未找到 Skill</span></div>
        <div class="card">当前 Skill 不存在或已被更新。</div>
      </div>
    `;
  }
  const tabs = [
    ["resources", "资源包", "□"],
    ["versions", "版本历史", "↺"],
  ];
  return `
    <div class="detail-page">
      <div class="breadcrumb">
        <button class="link-btn" data-route="skills">Skill</button>
        <span>/</span>
        <strong>详情</strong>
      </div>
      <section class="detail-hero">
        <span class="detail-type-corner ${typeClass(skill.type)}">${skill.type === "common" ? "通用" : skill.type === "enterprise" ? "企业" : "个人"}</span>
        <div class="detail-logo">${typeIcon(skill.type)}</div>
        <div class="detail-main">
          <div class="detail-title-line">
            <h1>${skill.name}</h1>
            <span class="detail-version">v${skill.version}</span>
          </div>
          <div class="detail-meta">
            <span class="detail-category">${skill.category || skill.tags[0]}</span>
            <span>·</span>
            <span class="detail-owner">by ${skill.owner}</span>
            <span>·</span>
            <span>${skill.publishedAt || skill.updatedAt}</span>
          </div>
          <p class="detail-description">${skill.intro}</p>
          <div class="tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        </div>
        <div class="detail-actions">
          ${skill.type === "enterprise" ? `<span class="subscription-action-count">${getSkillDownloadCount(skill)}订阅</span>` : ""}
          ${skill.type === "personal" ? "" : `<button class="btn btn-primary btn-lg" data-download-skill="${skill.id}">${skill.type === "enterprise" ? "订阅" : "下载"}</button>`}
        </div>
      </section>
      <nav class="detail-tabs">
        ${tabs.map(([key, label, icon]) => `<button class="${state.detailTab === key ? "active" : ""}" data-detail-tab="${key}"><span>${icon}</span>${label}${key === "versions" ? `<em>${skill.versions.length}</em>` : ""}</button>`).join("")}
      </nav>
      <section class="detail-panel">
        ${renderDetailTabContent(skill)}
      </section>
    </div>
  `;
}

function renderSharedSkillPage() {
  const skill = state.skills.find((item) => item.id === state.sharedSkillId && item.type === "personal");
  if (!skill) {
    return `
      <div class="detail-page">
        <div class="breadcrumb"><button class="link-btn" data-route="skills">Skill 市场</button><span>/</span><strong>分享链接</strong></div>
        <div class="card">该分享链接无效或 Skill 已不可用。</div>
      </div>
    `;
  }
  return `
    <div class="detail-page">
      <div class="breadcrumb"><button class="link-btn" data-route="skills">Skill 市场</button><span>/</span><strong>个人 Skill 分享</strong></div>
      <section class="detail-hero">
        <span class="detail-type-corner orange">个人</span>
        <div class="detail-logo">${typeIcon(skill.type)}</div>
        <div class="detail-main">
          <div class="detail-title-line">
            <h1>${skill.name}</h1>
            <span class="detail-version">v${skill.version}</span>
          </div>
          <div class="detail-meta">
            <span class="detail-owner">by ${skill.owner}</span>
            <span>·</span>
            <span>${skill.updatedAt}</span>
          </div>
          <p class="detail-description">${skill.intro}</p>
          <div class="tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-lg" data-subscribe-shared="${skill.id}">${skill.subscribed ? "已订阅" : "订 阅"}</button>
        </div>
      </section>
      ${renderSkillUseStatement()}
      <nav class="detail-tabs">
        <button class="active"><span>□</span>资源包</button>
      </nav>
      <section class="detail-panel">
        ${renderResourcePackagePreview(skill)}
      </section>
    </div>
  `;
}

function renderSkillUseStatement() {
  return `
    <section class="statement use-statement">
      <h4>Skill 使用责任声明</h4>
      <p>订阅和使用该个人 Skill 前，请确认你理解其内容由创建者沉淀维护。使用过程中应遵守集团数据安全、知识产权、隐私保护和业务合规要求，不得将 Skill 用于违规、涉密或超出授权范围的场景。关键业务结论、审批判断和对外输出应由使用人自行复核并承担相应责任。</p>
    </section>
  `;
}

function renderDetailTabContent(skill) {
  if (state.detailTab === "resources") {
    return renderResourcePackagePreview(skill);
  }
  if (state.detailTab === "versions") {
    return `
      <div class="detail-card">
        <h2>版本历史</h2>
        <div class="table-wrap">
          <table class="table" style="min-width:720px;">
            <thead><tr><th>版本</th><th>发布时间</th><th>状态</th><th>更新说明</th>${skill.type === "enterprise" ? "" : "<th>下载量</th><th>操作</th>"}</tr></thead>
            <tbody>${skill.versions.map((version) => `<tr><td>v${version.version}</td><td>${version.date}</td><td>${statusTag(version.status)}</td><td>${version.note}</td>${skill.type === "enterprise" ? "" : `<td>${getSkillVersionDownloadCount(skill, version.version)}</td><td><button class="link-btn" data-download-version="${skill.id}" data-version="${version.version}">下载</button></td>`}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
    `;
  }
  return renderResourcePackagePreview(skill);
}

function renderResourcePackagePreview(skill) {
  const files = buildResourcePackageFiles(skill);
  const activeFile = files.find((f) => f.path === state.selectedFile) || files[0];
  const packageName = getResourcePackageName(skill);
  return `
    <div class="resource-package-preview">
      <aside class="resource-tree">
        <div class="resource-tree-root"><span>▣</span><strong>${packageName}</strong></div>
        <div class="resource-tree-children">
          ${renderResourceTreeNodes(files, activeFile)}
        </div>
      </aside>
      <section class="resource-preview-pane">
        <pre class="skillmd-pre">${escapeHtml(activeFile.content)}</pre>
      </section>
    </div>
  `;
}

function renderResourceTreeNodes(files, selected) {
  const groups = new Map();
  files.forEach((file) => {
    const parts = file.path.split("/");
    const group = parts.length > 1 ? parts[0] : "";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push({ ...file, name: parts.at(-1) });
  });
  const rootFiles = groups.get("") || [];
  const grouped = Array.from(groups.entries()).filter(([group]) => group);
  return `
    ${rootFiles.map((file) => renderResourceTreeFile(file, selected, 1)).join("")}
    ${grouped.map(([group, groupFiles]) => `
      <div class="resource-tree-folder"><span>▾</span><strong>${group}</strong></div>
      ${groupFiles.map((file) => renderResourceTreeFile(file, selected, 2)).join("")}
    `).join("")}
  `;
}

function renderResourceTreeFile(file, selected, level) {
  return `
    <button class="resource-tree-file level-${level} ${file.path === selected.path ? "active" : ""}" type="button" data-select-file="${file.path}">
      <span>${file.icon}</span>
      <strong>${file.name}</strong>
      <em>${file.size}</em>
    </button>
  `;
}

function getResourcePackageName(skill) {
  return skill.resourcePackage?.name || `${safeFileName(skill.name)}-资源包.zip`;
}

function buildResourcePackageFiles(skill) {
  const resources = skill.resources?.length ? skill.resources : [{ name: "resources/README.md", size: "2 KB" }];
  return [
    {
      path: "skill.md",
      size: `${Math.max(1, Math.round((skill.skillMd || "").length / 1024))} KB`,
      icon: "▤",
      content: skill.skillMd || `# ${skill.name}\n\n暂无 skill.md 内容。`,
    },
    ...resources.map((resource, index) => ({
      path: normalizeResourcePath(resource.name, index),
      size: resource.size || "1 KB",
      icon: "□",
      content: `资源名称：${resource.name}\n资源大小：${resource.size || "1 KB"}\n所属 Skill：${skill.name}\n\n该文件为资源包结构预览项，可用于承载 prompts、templates、knowledge、examples 等内容。`,
    })),
  ];
}

function normalizeResourcePath(name, index) {
  const value = String(name || `resource-${index + 1}.md`);
  if (value.includes("/") || value.includes("\\")) return value.replace(/\\/g, "/");
  if (/\.(md|txt)$/i.test(value)) return `knowledge/${value}`;
  if (/\.(docx?|pdf)$/i.test(value)) return `templates/${value}`;
  if (/\.(xlsx?|csv)$/i.test(value)) return `examples/${value}`;
  return `resources/${value}`;
}

function renderWorkbench() {
  return `
    ${renderWorkbenchBreadcrumb()}
    <div class="workbench-layout">
      <aside class="workbench-sidebar">
        ${renderWorkbenchMenu()}
      </aside>
      <main class="workbench-main">
        ${renderWorkbenchTab()}
      </main>
    </div>
  `;
}

function renderWorkbenchBreadcrumb() {
  const label = workbenchMenuLabel(normalizeWorkbenchTab(state.workbenchTab));
  return `
    <div class="breadcrumb">
      <span>工作台</span>
      <span>/</span>
      <strong>${label}</strong>
    </div>
  `;
}

function workbenchMenuLabel(key) {
  const map = {
    subscribed: "我的订阅",
    "app-subscriptions": "应用订阅",
    appSubscriptions: "应用订阅",
    skills: "Skills",
    personal: "个人 Skill",
    enterprise: "企业 Skill",
    abilities: "能力",
    admin: "上架管理",
    "domain-operations": "运营分析",
    "common-skills": "通用 Skill",
    common: "通用 Skill",
    operations: "运营分析",
  };
  return map[key] || "我的订阅";
}

function renderWorkbenchMenu() {
  const personalSubscriptions = getPersonalSkillSubscriptions();
  const appSubscriptionCount = getApplicationSubscriptionGroups().reduce((sum, group) => sum + group.rows.length, 0);
  const counts = {
    subscribed: personalSubscriptions.length,
    appSubscriptions: appSubscriptionCount,
    personal: state.skills.filter((s) => s.type === "personal" && s.owner === CURRENT_USER.name).length,
    enterprise: state.skills.filter((s) => s.type === "enterprise" && s.org === TENANT && isManagedByCurrentUser(s)).length,
    common: state.skills.filter((s) => s.type === "common").length,
    domainOperations: state.abilities.filter((ability) => ability.tenant === TENANT).length +
      state.skills.filter((s) => s.type !== "personal" && s.org === TENANT).length,
    operations: state.abilities.length + state.skills.filter((s) => s.type !== "personal").length,
    abilities: state.abilities.filter((ability) => isManagedByCurrentUser(ability)).length,
  };
  counts.skills = counts.personal + counts.enterprise;
  const sections = [
    {
      title: "订阅管理",
      items: [
        { key: "subscribed", label: "我的订阅", count: counts.subscribed },
        { key: "app-subscriptions", label: "应用订阅", count: counts.appSubscriptions },
      ],
    },
    {
      title: "资产管理",
      items: [
        { key: "skills", label: "Skills", count: counts.skills },
        { key: "abilities", label: "能力", count: counts.abilities },
      ],
    },
    {
      title: "领域运营管理",
      items: [
        { key: "admin", label: "上架管理" },
        { key: "domain-operations", label: "运营分析", count: counts.domainOperations },
      ],
    },
    {
      title: "平台运营管理",
      items: [
        { key: "common-skills", label: "通用 Skill", count: counts.common },
        { key: "operations", label: "运营分析", count: counts.operations },
      ],
    },
  ];

  return sections.map((section) => `
    <div class="workbench-menu-section">
      <div class="workbench-menu-title">${section.title}</div>
      <div class="workbench-menu-list">
        ${section.items.map((item) => renderWorkbenchMenuItem(item)).join("")}
      </div>
    </div>
  `).join("");
}

function renderWorkbenchMenuItem(item) {
  const activeKey = normalizeWorkbenchTab(state.workbenchTab);
  return `
    <button class="workbench-menu-item ${activeKey === item.key ? "active" : ""}" data-workbench="${item.key}">
      <span>${item.label}</span>
      ${item.badge ? `<span class="workbench-menu-badge">${item.badge}</span>` : `<span class="workbench-menu-count">${item.count || 0}</span>`}
    </button>
  `;
}

function normalizeWorkbenchTab(tab) {
  if (tab === "personal" || tab === "enterprise") return "skills";
  if (tab === "appSubscriptions") return "app-subscriptions";
  if (tab === "common") return "common-skills";
  return tab;
}

function renderWorkbenchTab() {
  const workbenchTab = normalizeWorkbenchTab(state.workbenchTab);
  if (state.workbenchTab === "abilities") return renderAbilityWorkbench();
  if (state.workbenchTab === "domain-operations") {
    return renderOperationAnalytics({
      sourceAbilities: state.abilities.filter((ability) => ability.tenant === TENANT),
      sourceSkills: state.skills.filter((skill) => skill.type !== "personal" && skill.org === TENANT),
      scopeLabel: `当前领域租户（${TENANT}）归属能力与企业 Skill`,
      showContributionCharts: false,
    });
  }
  if (state.workbenchTab === "operations") return renderOperationAnalytics();
  if (state.workbenchTab === "subscribed") return renderSubscribedWorkbench();
  if (state.workbenchTab === "app-subscriptions" || state.workbenchTab === "appSubscriptions") return renderApplicationSubscriptionsWorkbench();
  if (state.workbenchTab === "admin") return renderAdmin();
  if (workbenchTab === "skills") return renderAssetSkillsWorkbench();
  let skills = [];
  let title = "个人 Skill";
  let desc = "管理我创建的个人 Skill，支持授权、转企业和新版本维护。";
  let action = "";
  if (state.workbenchTab === "personal") skills = state.skills.filter((s) => s.type === "personal" && s.owner === CURRENT_USER.name);
  if (state.workbenchTab === "enterprise") skills = state.skills.filter((s) => s.type === "enterprise" && s.org === TENANT && isManagedByCurrentUser(s));
  if (state.workbenchTab === "common-skills" || state.workbenchTab === "common") skills = state.skills.filter((s) => s.type === "common");

  if (state.workbenchTab === "personal") {
    title = "个人 Skill";
    desc = "管理我创建的个人 Skill，支持分享、转企业和新版本维护。";
    action = `<button class="btn btn-primary" data-open-wizard="personal">创建个人 Skill</button>`;
  }
  if (state.workbenchTab === "enterprise") {
    title = "企业 Skill";
    desc = "管理当前产业租户下的企业 Skill，跟踪审核、上架和版本状态。";
    action = `<button class="btn btn-primary" data-open-wizard="enterprise">创建企业 Skill</button>`;
  }
  if (state.workbenchTab === "common") {
    title = "通用 Skill";
    desc = "平台级通用 Skill 面向集团内全部产业租户开放。";
    action = `<button class="btn btn-primary" data-open-wizard="common">创建通用 Skill</button>`;
  }

  return `
    <div class="workbench-content-head">
      <div>
        <div class="workbench-title-line">
          <h2>${title}</h2>
          <p>${desc}</p>
        </div>
      </div>
      ${action}
    </div>
    <div class="table-wrap">
      ${state.workbenchTab === "personal" ? renderPersonalSkillTable(skills) : state.workbenchTab === "enterprise" ? renderEnterpriseSkillTable(skills) : state.workbenchTab === "common" ? renderCommonSkillTable(skills) : renderWorkbenchTable(skills)}
    </div>
  `;
}

function renderAssetSkillsWorkbench() {
  const activeTab = state.workbenchTab === "personal" || state.workbenchTab === "enterprise" ? state.workbenchTab : state.assetSkillTab || "personal";
  const personalSkills = state.skills.filter((s) => s.type === "personal" && s.owner === CURRENT_USER.name);
  const enterpriseSkills = state.skills.filter((s) => s.type === "enterprise" && s.org === TENANT && isManagedByCurrentUser(s));
  const skills = activeTab === "enterprise" ? enterpriseSkills : personalSkills;
  const desc = "统一管理我创建或维护的 Skill 资产，支持个人 Skill 分享、转企业，以及企业 Skill 审核、上架和版本维护。";
  const action = activeTab === "enterprise"
    ? `<button class="btn btn-primary" data-open-wizard="enterprise">创建企业 Skill</button>`
    : `<button class="btn btn-primary" data-open-wizard="personal">创建个人 Skill</button>`;

  return `
    <div class="workbench-content-head">
      <div>
        <div class="workbench-title-line">
          <h2>Skills</h2>
          <p>${desc}</p>
        </div>
      </div>
    </div>
    <div class="asset-skills-card">
      <div class="workbench-filter-row asset-skills-filter-row">
        <div class="segmented">
          ${renderAssetSkillTab("personal", "个人", personalSkills.length, activeTab)}
          ${renderAssetSkillTab("enterprise", "企业", enterpriseSkills.length, activeTab)}
        </div>
        ${action}
      </div>
      <div class="table-wrap asset-skills-table-wrap">
        ${activeTab === "enterprise" ? renderEnterpriseSkillTable(skills) : renderPersonalSkillTable(skills)}
      </div>
    </div>
  `;
}

function renderAssetSkillTab(key, label, count, activeTab) {
  return `
    <button class="${activeTab === key ? "active" : ""}" data-asset-skill-tab="${key}">${label}</button>
  `;
}

function isManagedByCurrentUser(skill) {
  return skill.owner === CURRENT_USER.name || skill.manager === CURRENT_USER.name || skill.transferredTo === CURRENT_USER.name;
}

function renderAbilityWorkbench() {
  const abilities = state.abilities.filter((ability) => isManagedByCurrentUser(ability));
  return `
    <div class="workbench-content-head">
      <div>
        <div class="workbench-title-line">
          <h2>能力</h2>
          <p>管理我发布的能力，维护服务范围、服务方式、文档和上架状态。</p>
        </div>
      </div>
      <button class="btn btn-primary" data-open-ability-wizard>创建能力</button>
    </div>
    <div class="table-wrap">
      ${renderAbilityManageTable(abilities)}
    </div>
  `;
}

function renderOperationAnalytics(options = {}) {
  const analytics = getOperationAnalytics(options);
  const scopeLabel = options.scopeLabel || "已上架能力、通用 Skill 与企业 Skill";
  const showContributionCharts = options.showContributionCharts !== false;
  return `
    <div class="operation-overview-panel">
      <div class="operation-filter-panel">
        <div class="operation-filter-summary">
          <strong>统计口径</strong>
          <span>${analytics.rangeLabel} · ${scopeLabel}</span>
        </div>
        <div class="operation-filter-controls">
          <div class="segmented operation-range-segmented">
            ${[
              ["all", "全部"],
              ["today", "今日"],
              ["last7", "近7天"],
              ["last30", "近30天"],
              ["custom", "自定义"],
            ].map(([key, label]) => `<button class="${state.operationRange === key ? "active" : ""}" data-operation-range="${key}">${label}</button>`).join("")}
          </div>
          <div class="operation-custom-range">
            <input class="input" type="date" value="${escapeAttr(state.operationCustomStart)}" data-operation-custom="start" aria-label="开始日期">
            <span>至</span>
            <input class="input" type="date" value="${escapeAttr(state.operationCustomEnd)}" data-operation-custom="end" aria-label="结束日期">
          </div>
        </div>
      </div>
      <div class="operation-metrics">
        ${analytics.overviewMetrics.map((metric) => renderOperationMetric(metric)).join("")}
      </div>
    </div>
    ${showContributionCharts ? `
      <div class="operation-dashboard-grid">
        ${renderOperationContributionCard(analytics.industryContributionStats)}
        ${renderOperationCoverageCard(analytics.businessCoverageStats)}
      </div>
    ` : ""}
    <div class="operation-top10-grid">
      ${renderOperationTop10Card("能力订阅 TOP10", analytics.abilitySubscriptionTop10, "次")}
      ${renderOperationTop10Card("能力调用 TOP10", analytics.abilityCallTop10, "次", true)}
      ${renderOperationTop10Card("Skill 调用 TOP10", analytics.skillCallTop10, "次")}
    </div>
  `;
}

function renderOperationMetric(metric) {
  return `
    <div class="operation-metric-card">
      <div>
        <span>${metric.label}</span>
        <strong class="operation-metric-count-pair">
          <em>${metric.listed}</em>
          <i>/</i>
          <em>${metric.total}</em>
        </strong>
      </div>
      <p class="operation-metric-ratio">已上架 / 全部</p>
    </div>
  `;
}

function renderOperationContributionCard(items) {
  const active = state.industryContributionMetric || "contributed";
  const labels = getIndustryContributionLabels();
  const summaries = getIndustryContributionSummaries();
  const max = Math.max(...items.map((item) => item.value), 1);
  const unit = active === "conversion" ? "%" : "";
  return `
    <section class="operation-card operation-card-half operation-domain-card">
      <div class="operation-card-head operation-card-head-stacked">
        <div class="operation-card-title">
          <h3>领域能力贡献PK</h3>
        </div>
        <div class="segmented operation-card-segmented">
          ${Object.entries(labels).map(([key, label]) => `
            <button class="${active === key ? "active" : ""}" data-industry-contribution="${key}">${label}</button>
          `).join("")}
        </div>
      </div>
      <div class="operation-chart-note">${summaries[active]}</div>
      <div class="operation-domain-chart">
        ${items.map((item, index) => `
          <div class="operation-domain-item">
            <strong>
              ${index < 3 ? `<span class="operation-rank-medal rank-${index + 1}">${renderOperationRankIcon(index)}</span>` : ""}
              ${item.value}${unit}
            </strong>
            <div class="operation-domain-track">
              <i style="height:${Math.max(10, Math.round((item.value / max) * 100))}%; background:${operationChartColor(index)}"></i>
            </div>
            <span title="${escapeAttr(item.label)}">${item.label}</span>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderOperationCoverageCard(items) {
  const active = state.businessCoverageMetric || "total";
  const labels = getBusinessCoverageLabels();
  const summaries = getBusinessCoverageSummaries();
  const max = Math.max(...items.map((item) => item.value), 1);
  const unit = active === "conversion" ? "%" : "";
  return `
    <section class="operation-card operation-card-half operation-domain-card operation-domain-card-alt">
      <div class="operation-card-head operation-card-head-stacked">
        <div class="operation-card-title">
          <h3>业务域覆盖</h3>
        </div>
        <div class="segmented operation-card-segmented compact">
          ${Object.entries(labels).map(([key, label]) => `
            <button class="${active === key ? "active" : ""}" data-business-coverage="${key}">${label}</button>
          `).join("")}
        </div>
      </div>
      <div class="operation-chart-note">${summaries[active]}</div>
      <div class="operation-domain-chart">
        ${items.map((item, index) => `
          <div class="operation-domain-item">
            <strong>${item.value}${unit}</strong>
            <div class="operation-domain-track">
              <i style="height:${Math.max(10, Math.round((item.value / max) * 100))}%; background:${operationAltChartColor(index)}"></i>
            </div>
            <span title="${escapeAttr(item.label)}">${item.label}</span>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderOperationTop10Card(title, items, unit, clickable = false) {
  return `
    <section class="operation-card operation-top10-card">
      <div class="operation-card-head">
        <h3>${title}</h3>
      </div>
      <div class="operation-top10-list">
        ${items.map((item, index) => `
          <div class="operation-top10-item">
            <span class="operation-top10-rank">${index + 1}</span>
            <div class="operation-top10-name">
              <strong title="${escapeAttr(item.label)}">${item.label}</strong>
            </div>
            ${clickable && item.abilityId ? `<button type="button" class="operation-top10-value-btn" data-operation-call-detail="${escapeAttr(item.abilityId)}" aria-label="查看${escapeAttr(item.label)}调用次数明细">${item.value}${unit}</button>` : `<em>${item.value}${unit}</em>`}
          </div>
        `).join("") || `<div class="operation-empty">暂无数据</div>`}
      </div>
    </section>
  `;
}

function renderAbilityCallDetailDrawer() {
  const ability = state.abilities.find((item) => item.id === state.callDetailAbilityId);
  const factor = getOperationRangeFactorFor("all");
  const rangeLabel = getOperationRangeLabelFor("all");
  const records = ability ? buildAbilityCallRecords(ability, factor) : [];
  const appStats = ability ? buildAbilityCallAppStats(ability, factor) : [];
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(records.length / pageSize));
  const currentPage = Math.min(state.callRecordPage || 1, totalPages);
  const pagedRecords = records.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const summary = appStats.reduce((result, row) => ({
    totalCalls: result.totalCalls + row.totalCalls,
    successCalls: result.successCalls + row.successCalls,
    failedCalls: result.failedCalls + row.failedCalls,
    authFailedCalls: result.authFailedCalls + row.authFailedCalls,
  }), { totalCalls: 0, successCalls: 0, failedCalls: 0, authFailedCalls: 0 });
  const successRate = summary.totalCalls ? Math.round((summary.successCalls / summary.totalCalls) * 1000) / 10 : 0;
  const maxCalls = Math.max(...appStats.map((item) => item.totalCalls), 1);

  return `
    <div class="drawer-backdrop ${ability ? "open" : ""}" data-close-operation-call>
      <aside class="drawer operation-call-detail-drawer">
        <div class="drawer-head">
          <div class="operation-call-drawer-title">
            <h2>能力调用次数明细</h2>
            <span>${escapeHtml(ability?.name || "-")} · ${rangeLabel}</span>
          </div>
          <button class="icon-btn" type="button" data-close-operation-call aria-label="关闭">×</button>
        </div>
        <div class="drawer-body">
          ${ability ? `
            <div class="operation-call-tabs" role="tablist" aria-label="能力调用明细">
              ${[
                ["overview", "概览"],
                ["records", "调用记录"],
              ].map(([key, label]) => `<button type="button" class="${state.callDrawerTab === key ? "active" : ""}" data-operation-call-tab="${key}" role="tab" aria-selected="${state.callDrawerTab === key}">${label}</button>`).join("")}
            </div>
            ${state.callDrawerTab === "records" ? `
              <div class="operation-call-table-wrap">
                <table class="table operation-call-table">
                  <thead>
                    <tr>
                      <th>应用身份</th>
                      <th>S码</th>
                      <th>服务方式</th>
                      <th>调用结果</th>
                      <th>耗时</th>
                      <th>调用时间</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${pagedRecords.map((row) => `
                      <tr>
                        <td><div class="operation-call-app"><strong>${escapeHtml(row.appName)}</strong></div></td>
                        <td><code>${escapeHtml(row.appSCode)}</code></td>
                        <td><span class="method-tag ${abilityMethodClass(row.serviceType)}">${escapeHtml(row.serviceType)}</span></td>
                        <td><span class="operation-call-result ${row.callResult === "成功" ? "success" : "failed"}">${escapeHtml(row.callResult)}</span></td>
                        <td>${row.latency}ms</td>
                        <td>${escapeHtml(row.calledAt)}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
                ${records.length > pageSize ? `
                  <div class="operation-call-pagination">
                    <span>共 ${records.length} 条 · 第 ${currentPage} / ${totalPages} 页</span>
                    <div>
                      <button type="button" ${currentPage <= 1 ? "disabled" : ""} data-operation-call-page="prev">上一页</button>
                      <button type="button" ${currentPage >= totalPages ? "disabled" : ""} data-operation-call-page="next">下一页</button>
                    </div>
                  </div>
                ` : ""}
              </div>
            ` : `
              <section class="operation-call-summary">
                <div><span>调用总数</span><strong>${summary.totalCalls.toLocaleString()}</strong></div>
                <div><span>调用应用</span><strong>${appStats.length}</strong></div>
                <div><span>成功率</span><strong>${successRate}%</strong></div>
                <div><span>认证失败</span><strong>${summary.authFailedCalls.toLocaleString()}</strong></div>
              </section>
              <section class="operation-call-context">
                <div>
                  <span>统计口径</span>
                  <p>按网关鉴权后的应用身份统计，应用排名按该应用调用当前能力的全部服务方式累计次数计算。</p>
                </div>
                <div>
                  <span>能力来源</span>
                  <p>${escapeHtml(ability.sourceApp)} · ${escapeHtml(ability.tenant)}</p>
                </div>
              </section>
              <section class="operation-call-ranking">
                <div class="operation-call-section-head">
                  <h3>调用应用排名</h3>
                  <span>按应用累计全部服务方式调用次数</span>
                </div>
                <div class="operation-call-ranking-list">
                  ${appStats.map((row, index) => `
                    <div class="operation-call-ranking-item">
                      <span class="operation-top10-rank">${index + 1}</span>
                      <div class="operation-call-ranking-main">
                        <strong>${escapeHtml(row.appName)}</strong>
                        <span><code>${escapeHtml(row.appSCode)}</code></span>
                        <i style="width:${Math.max(8, Math.round((row.totalCalls / maxCalls) * 100))}%"></i>
                      </div>
                      <em>${row.totalCalls.toLocaleString()}次</em>
                    </div>
                  `).join("")}
                </div>
              </section>
            `}
          ` : `<div class="operation-empty">暂无调用明细</div>`}
        </div>
      </aside>
    </div>
  `;
}

function buildAbilityCallRecords(ability, factor) {
  const apps = getManagedAppOptions();
  const methods = ability.serviceMethods?.length ? ability.serviceMethods : ["API"];
  const total = scaleOperationCount(Number(ability.calls) || 0, factor);
  const rows = apps.flatMap((app, appIndex) => {
    const appWeight = apps.length - appIndex;
    return methods.map((method, methodIndex) => {
      const methodWeight = Math.max(1, methods.length - methodIndex);
      return { app, appIndex, method, weight: appWeight * methodWeight };
    });
  });
  const weightTotal = rows.reduce((sum, row) => sum + row.weight, 0) || 1;
  const records = [];
  let remaining = Math.min(total, 80);

  rows.forEach((row, index) => {
    const totalCalls = index === rows.length - 1
      ? remaining
      : Math.max(1, Math.round((Math.min(total, 80) * row.weight) / weightTotal));
    remaining -= totalCalls;

    Array.from({ length: Math.max(0, totalCalls) }).forEach((_, eventIndex) => {
      const serial = records.length + 1;
      const day = String(Math.max(1, 22 - Math.floor(serial / 7))).padStart(2, "0");
      const hour = String(9 + (serial % 9)).padStart(2, "0");
      const minute = String((serial * 7) % 60).padStart(2, "0");
      const resultSeed = serial + index + eventIndex;
      const callResult = resultSeed % 29 === 0 ? "认证失败" : resultSeed % 17 === 0 ? "限流" : resultSeed % 11 === 0 ? "业务失败" : "成功";
      records.push({
        id: `${ability.id}-${row.app.id}-${row.method}-${serial}`,
        appName: row.app.name,
        appSCode: appSCode(row.appIndex),
        serviceType: row.method,
        callResult,
        latency: 70 + (serial % 8) * 22 + row.method.length * 5,
        calledAt: `2026-05-${day} ${hour}:${minute}`,
      });
    });
  });

  return records.sort((a, b) => b.calledAt.localeCompare(a.calledAt));
}

function buildAbilityCallAppStats(ability, factor) {
  const apps = getManagedAppOptions();
  const methods = ability.serviceMethods?.length ? ability.serviceMethods : ["API"];
  const total = scaleOperationCount(Number(ability.calls) || 0, factor);
  const weights = apps.map((app, appIndex) => ({
    app,
    appIndex,
    weight: (apps.length - appIndex) * methods.reduce((sum, _method, methodIndex) => sum + Math.max(1, methods.length - methodIndex), 0),
  }));
  const weightTotal = weights.reduce((sum, item) => sum + item.weight, 0) || 1;
  let remaining = total;

  return weights.map((item, index) => {
    const totalCalls = index === weights.length - 1
      ? remaining
      : Math.max(0, Math.round((total * item.weight) / weightTotal));
    remaining -= totalCalls;
    const authFailedCalls = Math.max(0, Math.floor(totalCalls * (0.004 + (index % 3) * 0.002)));
    const failedCalls = Math.max(0, Math.floor(totalCalls * (0.018 + (index % 4) * 0.006)));
    const successCalls = Math.max(0, totalCalls - failedCalls - authFailedCalls);
    const day = String(Math.max(1, 22 - index)).padStart(2, "0");
    return {
      appId: item.app.id,
      appName: item.app.name,
      appSCode: appSCode(item.appIndex),
      totalCalls,
      successCalls,
      failedCalls,
      authFailedCalls,
      lastCalledAt: `2026-05-${day} ${String(9 + (index % 9)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}`,
    };
  }).sort((a, b) => b.totalCalls - a.totalCalls);
}

function appSCode(index) {
  return `S${String(index + 1).padStart(5, "0")}`;
}

function getOperationAnalytics({ sourceAbilities = state.abilities, sourceSkills = state.skills } = {}) {
  const factor = getOperationRangeFactor();
  const listedAbilities = sourceAbilities.filter((ability) => ["已开放", "已上架"].includes(abilityStatusLabel(ability.status)));
  const listedSkills = sourceSkills.filter((skill) => skill.type !== "personal" && skill.status === "已上架");
  const allAbilities = sourceAbilities;
  const allSkills = sourceSkills.filter((skill) => skill.type !== "personal");
  const apiCount = allAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("API")).length;
  const mcpCount = allAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("MCP")).length;
  const cliCount = allAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("CLI")).length;
  const listedApiCount = listedAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("API")).length;
  const listedMcpCount = listedAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("MCP")).length;
  const listedCliCount = listedAbilities.filter((ability) => normalizeAbilityServiceMethods(ability.serviceMethods).includes("CLI")).length;
  const overviewMetrics = [
    { label: "能力", listed: scaleOperationCount(listedAbilities.length, factor, listedAbilities.length ? 1 : 0), total: scaleOperationCount(allAbilities.length, factor, allAbilities.length ? 1 : 0) },
    { label: "Skills", listed: scaleOperationCount(listedSkills.length, factor, listedSkills.length ? 1 : 0), total: scaleOperationCount(allSkills.length, factor, allSkills.length ? 1 : 0) },
    { label: "MCP", listed: scaleOperationCount(listedMcpCount, factor, listedMcpCount ? 1 : 0), total: scaleOperationCount(mcpCount, factor, mcpCount ? 1 : 0) },
    { label: "API", listed: scaleOperationCount(listedApiCount, factor, listedApiCount ? 1 : 0), total: scaleOperationCount(apiCount, factor, apiCount ? 1 : 0) },
    { label: "CLI", listed: scaleOperationCount(listedCliCount, factor, listedCliCount ? 1 : 0), total: scaleOperationCount(cliCount, factor, cliCount ? 1 : 0) },
  ];
  const abilitySubscriptionTop10 = [...sourceAbilities]
    .sort((a, b) => (Number(b.subscriptions) || 0) - (Number(a.subscriptions) || 0))
    .slice(0, 10)
    .map((item) => ({ label: item.name, value: Number(item.subscriptions) || 0 }));
  const abilityCallTop10 = [...sourceAbilities]
    .sort((a, b) => (Number(b.calls) || 0) - (Number(a.calls) || 0))
    .slice(0, 10)
    .map((item) => ({ label: item.name, value: Number(item.calls) || 0, abilityId: item.id }));
  const skillCallTop10 = [...sourceSkills]
    .sort((a, b) => (Number(b.calls) || 0) - (Number(a.calls) || 0))
    .slice(0, 10)
    .map((item) => ({ label: item.name, value: Number(item.calls) || 0 }));

  return {
    rangeLabel: getOperationRangeLabel(),
    overviewMetrics,
    industryContributionStats: buildIndustryContributionStats(allAbilities, listedAbilities, allSkills, factor),
    businessCoverageStats: buildBusinessCoverageStats(allAbilities, listedAbilities, factor),
    abilitySubscriptionTop10,
    abilityCallTop10,
    skillCallTop10,
  };
}

function getIndustryContributionLabels() {
  return {
    contributed: "贡献能力",
    used: "能力被使用",
    listed: "上架能力",
    conversion: "存量转化率",
    using: "使用能力",
  };
}

function getIndustryContributionSummaries() {
  return {
    contributed: "各产业领域沉淀的能力总数",
    used: "已产生调用的能力数量",
    listed: "已上架的能力数",
    conversion: "时间段内被使用的已上架能力 / 截至时间段结束的已上架能力",
    using: "各产业领域实际使用的能力个数",
  };
}

function getBusinessCoverageLabels() {
  return {
    total: "能力数",
    listed: "已上架能力",
    used: "能力被使用",
    conversion: "存量转化率",
  };
}

function getBusinessCoverageSummaries() {
  return {
    total: "各业务域沉淀的能力总量",
    listed: "各业务域已上架的能力数量",
    used: "各业务域已产生实际使用的上架能力数量",
    conversion: "时间段内被使用的已上架能力 / 截至时间段结束的已上架能力",
  };
}

function buildIndustryContributionStats(abilities, listedAbilities, skills, factor) {
  const active = state.industryContributionMetric || "contributed";
  const map = {};
  abilities.forEach((ability) => {
    const label = ability.tenant || "未分类";
    if (!map[label]) map[label] = { contributed: 0, listed: 0, used: 0, using: 0 };
    map[label].contributed += 1;
    if (["已开放", "已上架"].includes(abilityStatusLabel(ability.status))) map[label].listed += 1;
    if (["已开放", "已上架"].includes(abilityStatusLabel(ability.status)) && (Number(ability.calls) || 0) > 0) map[label].used += 1;
    if (["已开放", "已上架"].includes(abilityStatusLabel(ability.status)) && (Number(ability.calls) || 0) > 0) {
      new Set((ability.scopeTenants || []).filter(Boolean)).forEach((tenantLabel) => {
        if (!map[tenantLabel]) map[tenantLabel] = { contributed: 0, listed: 0, used: 0, using: 0 };
        map[tenantLabel].using += 1;
      });
    }
  });
  return Object.entries(map)
    .map(([label, item]) => {
      const usedInRange = scaleOperationCount(item.used, factor, item.used ? 1 : 0);
      const rawValue = active === "conversion"
        ? getAbilityStockConversionRate(item.listed, usedInRange)
        : item[active] || 0;
      const value = active === "conversion" ? rawValue : scaleOperationCount(rawValue, factor, rawValue ? 1 : 0);
      return { label, value };
    })
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
}

function buildBusinessCoverageStats(abilities, listedAbilities, factor) {
  const active = state.businessCoverageMetric || "total";
  const map = {};
  abilities.forEach((ability) => {
    const label = normalizeBusinessDomain(ability.domain || "");
    if (!map[label]) map[label] = { total: 0, listed: 0, used: 0 };
    map[label].total += 1;
    if (["已开放", "已上架"].includes(abilityStatusLabel(ability.status))) map[label].listed += 1;
    if (["已开放", "已上架"].includes(abilityStatusLabel(ability.status)) && (Number(ability.calls) || 0) > 0) map[label].used += 1;
  });
  return Object.entries(map)
    .map(([label, item]) => {
      const usedInRange = scaleOperationCount(item.used, factor, item.used ? 1 : 0);
      const rawValue = active === "conversion"
        ? getAbilityStockConversionRate(item.listed, usedInRange)
        : item[active] || 0;
      const value = active === "conversion" ? rawValue : scaleOperationCount(rawValue, factor, rawValue ? 1 : 0);
      return { label, value };
    })
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
}

function getOperationRangeFactor() {
  return getOperationRangeFactorFor(state.operationRange);
}

function getOperationRangeFactorFor(range) {
  if (range === "all") return 1;
  if (range === "today") return 0.16;
  if (range === "last7") return 0.48;
  if (range === "custom") {
    const start = new Date(`${state.operationCustomStart || "2026-05-01"}T00:00:00`);
    const end = new Date(`${state.operationCustomEnd || "2026-05-22"}T00:00:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
    const days = Math.max(1, Math.round((end - start) / 86400000) + 1);
    return Math.min(1.35, Math.max(0.16, days / 30));
  }
  return 1;
}

function getOperationRangeLabel() {
  return getOperationRangeLabelFor(state.operationRange);
}

function getOperationRangeLabelFor(range) {
  if (range === "all") return "全部";
  if (range === "today") return "今日";
  if (range === "last7") return "近7天";
  if (range === "custom") return `${state.operationCustomStart || "-"} 至 ${state.operationCustomEnd || "-"}`;
  return "近30天";
}

function scaleOperationCount(value, factor, min = 0) {
  if (!value) return 0;
  return Math.max(min, Math.round(value * factor));
}

function getAbilityStockConversionRate(listed, usedInRange) {
  if (!listed) return 0;
  return Math.min(100, Math.round((Math.min(usedInRange, listed) / listed) * 100));
}

function normalizeBusinessDomain(domain) {
  return BUSINESS_DOMAINS.includes(domain) ? domain : "未分类";
}

function toOperationStats(items, key, factor) {
  const map = items.reduce((result, item) => {
    const label = item[key] || "未分类";
    result[label] = (result[label] || 0) + 1;
    return result;
  }, {});
  return Object.entries(map).map(([label, value]) => ({
    label,
    value: scaleOperationCount(value, factor, 1),
  }));
}

function getTenantOperationStats(abilities, factor) {
  const tenantRules = [
    ["集团IT", ["集团IT"], 18],
    ["卡奥斯", ["卡奥斯"], 26],
    ["智家", ["海尔智家", "智家"], 14],
    ["新能源", ["海尔能源", "新能源"], 9],
    ["卡泰驰", ["卡泰驰"], 6],
    ["生物医疗", ["海尔生物医疗", "生物医疗"], 8],
  ];
  return tenantRules.map(([label, aliases, baseline]) => {
    const current = abilities.filter((ability) => aliases.includes(ability.tenant)).length;
    return { label, value: scaleOperationCount(Math.max(current, baseline), factor, 1) };
  });
}

function getTenantContributeStats(abilities, factor) {
  const tenantRules = [
    ["卡奥斯", ["卡奥斯"], 26],
    ["集团IT", ["集团IT"], 18],
    ["智家定制", ["海尔智家", "智家", "智家定制"], 14],
    ["新能源", ["海尔能源", "新能源"], 9],
    ["生物医疗", ["海尔生物医疗", "生物医疗"], 8],
    ["卡泰驰", ["卡泰驰"], 6],
    ["纳晖", ["纳晖"], 5],
  ];
  return tenantRules.map(([label, aliases, baseline]) => {
    const current = abilities.filter((ability) => aliases.includes(ability.tenant)).length;
    return { label, value: scaleOperationCount(Math.max(current, baseline), factor, 1) };
  }).sort((a, b) => b.value - a.value);
}

function getTenantCallStats(abilities, factor) {
  const tenantRules = [
    ["卡奥斯", ["卡奥斯"], 1200],
    ["集团IT", ["集团IT"], 980],
    ["智家定制", ["海尔智家", "智家", "智家定制"], 756],
    ["新能源", ["海尔能源", "新能源"], 520],
    ["生物医疗", ["海尔生物医疗", "生物医疗"], 430],
    ["卡泰驰", ["卡泰驰"], 310],
    ["纳晖", ["纳晖"], 185],
  ];
  return tenantRules.map(([label, aliases, baseline]) => {
    const current = abilities.filter((ability) => aliases.includes(ability.tenant)).reduce((sum, a) => sum + (Number(a.calls) || 0), 0);
    return { label, value: scaleOperationCount(Math.max(current, baseline), factor, 10) };
  }).sort((a, b) => b.value - a.value);
}

function distributeOperationTotal(total, weightedItems) {
  const weightTotal = weightedItems.reduce((sum, [, weight]) => sum + weight, 0);
  let remaining = total;
  const items = weightedItems.map(([label, weight], index) => {
    const value = index === weightedItems.length - 1 ? remaining : Math.max(0, Math.floor((total * weight) / weightTotal));
    remaining -= value;
    return { label, value };
  });
  return items;
}

function buildShareGradient(items, total) {
  if (!total) return "#f5f5f5 0 360deg";
  let start = 0;
  return items.map((item, index) => {
    const end = start + (item.value / total) * 360;
    const segment = `${operationChartColor(index)} ${start}deg ${end}deg`;
    start = end;
    return segment;
  }).join(", ");
}

function operationChartColor(index) {
  return ["#1677ff", "#4096ff", "#69b1ff", "#13c2c2", "#36cfc9", "#52c41a", "#73d13d", "#95de64"][index % 8];
}

function operationAltChartColor(index) {
  return ["#0f766e", "#14b8a6", "#22c55e", "#84cc16", "#06b6d4", "#10b981", "#65a30d"][index % 7];
}

function renderOperationRankIcon(index) {
  if (index === 0) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#f5a623" d="M4.3 18.5h15.4l1.2-9.6-4.7 3.2L12 4.5l-4.2 7.6-4.7-3.2 1.2 9.6Zm.4 2.4h14.6v-1.6H4.7v1.6Z"/></svg>`;
  }
  if (index === 1) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#3b82f6" d="M7 4h10v2h3v4.2c0 2.3-1.6 4.2-3.8 4.6A5.1 5.1 0 0 1 13 17.9V20h3v2H8v-2h3v-2.1a5.1 5.1 0 0 1-3.2-3.1C5.6 14.4 4 12.5 4 10.2V6h3V4Zm10 4v4.4c.7-.4 1.2-1.2 1.2-2.2V8H17ZM5.8 8v2.2c0 1 .5 1.8 1.2 2.2V8H5.8Z"/></svg>`;
  }
  if (index === 2) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#b45309" d="m12 3.7 2.4 5 5.5.8-4 3.9 1 5.5-4.9-2.6-4.9 2.6 1-5.5-4-3.9 5.5-.8L12 3.7Z"/></svg>`;
  }
  return "";
}

function renderAbilityManageTable(abilities) {
  return `
    <table class="table ability-manage-table">
      <thead>
        <tr>
          <th>能力</th><th>分类/业务域</th><th>服务方式</th><th>服务范围</th><th>状态</th><th>调用</th><th>更新时间</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${abilities.map(renderAbilityManageRow).join("") || `<tr><td colspan="8">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderAbilityManageRow(ability) {
  return `
    <tr>
      <td><strong style="color:var(--title);">${ability.name}</strong><br><span class="muted">${ability.sourceApp} · ${ability.tenant}</span></td>
      <td>${ability.category}<br><span class="muted">${ability.domain}</span></td>
      <td>${ability.serviceMethods.map((method) => `<span class="tag blue">${method}</span>`).join("")}</td>
      <td>${renderScopeText(ability)}</td>
      <td>${statusTag(abilityStatusLabel(ability.status))}</td>
      <td>${ability.calls || 0}</td>
      <td>${ability.updatedAt}</td>
      <td>
        <div class="inline-actions">
          <button class="link-btn" data-edit-ability="${ability.id}">编辑</button>
          ${renderAbilityManageActions(ability)}
        </div>
      </td>
    </tr>
  `;
}

function renderAbilityManageActions(ability) {
  const status = abilityStatusLabel(ability.status);
  if (status === "审核中") return `<span class="muted">审核中</span>`;
  if (status === "已开放") return `<button class="link-btn" data-ability-offline="${ability.id}">下架</button>`;
  return `<button class="link-btn" data-ability-apply="${ability.id}">申请上架</button>`;
}

function renderSubscribedWorkbench() {
  const subscribedSkills = getPersonalSkillSubscriptions();
  const skillTypeTabs = [
    ["all", "全部"],
    ["personal", "个人"],
    ["common", "通用"],
  ];
  const activeSkillType = skillTypeTabs.some(([key]) => key === state.subscriptionSkillType) ? state.subscriptionSkillType : "all";
  const filteredSkills = activeSkillType === "all"
    ? subscribedSkills
    : subscribedSkills.filter((skill) => skill.type === activeSkillType);

  return `
    <div class="workbench-content-head">
      <div>
        <h2>我的订阅</h2>
        <p>仅展示个人 Skill 与通用 Skill 的用户维度订阅记录。</p>
      </div>
    </div>
    ${renderSubscribedSkillPanel(filteredSkills, skillTypeTabs, activeSkillType)}
  `;
}

function getPersonalSkillSubscriptions() {
  return state.skills.filter((skill) => skill.subscribed && (skill.type === "personal" || skill.type === "common"));
}

function renderSubscribedSkillPanel(skills, skillTypeTabs, activeSkillType = state.subscriptionSkillType) {
  return `
    <div class="subscribed-skill-panel">
      <div class="workbench-filter-row">
        <div class="segmented">
          ${skillTypeTabs.map(([key, label]) => `<button class="${activeSkillType === key ? "active" : ""}" data-subscription-filter="${key}">${label}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap subscribed-skill-table-wrap">
        ${renderSubscribedSkillTable(skills)}
      </div>
    </div>
  `;
}

function renderApplicationSubscriptionsWorkbench() {
  const groups = getApplicationSubscriptionGroups();
  const subscribedGroups = groups.filter((group) => group.rows.length);
  return `
    <div class="workbench-content-head">
      <div>
        <h2>应用订阅</h2>
        <p>按应用查看已订阅能力；企业 Skill 通过其关联能力统一查看。</p>
      </div>
    </div>
    <div class="app-subscription-list">
      ${subscribedGroups.map(renderApplicationSubscriptionGroup).join("") || renderApplicationSubscriptionEmpty(groups)}
    </div>
  `;
}

function renderApplicationSubscriptionEmpty(groups) {
  return `
    <div class="workbench-placeholder">
      <div>
        <strong>暂无应用订阅</strong>
        <p>当前管理的 ${groups.length} 个应用还没有能力订阅记录。为应用订阅能力后，会在这里按应用归集展示。</p>
      </div>
      <span>空</span>
    </div>
  `;
}

function renderApplicationSubscriptionGroup(group) {
  return `
    <section class="app-subscription-card">
      <div class="app-subscription-head">
        <div class="app-subscription-title">
          <span class="app-subscription-icon">${escapeHtml(group.icon)}</span>
          <div>
            <h3>${escapeHtml(group.app.name)}</h3>
            <p>${escapeHtml(group.app.tenant)} · 已订阅 ${group.rows.length} 项能力</p>
          </div>
        </div>
        <strong>${group.rows.length}</strong>
      </div>
      <div class="app-subscription-ability-grid">
        ${group.rows.map(renderApplicationSubscriptionAbilityCard).join("")}
      </div>
    </section>
  `;
}

function renderApplicationSubscriptionAbilityCard(row) {
  const methods = Array.from(row.methods);
  const subscribedVersion = getApplicationAbilitySubscribedVersion(row);
  const isLatest = normalizeVersionText(subscribedVersion) === normalizeVersionText(row.ability.version);
  const keys = Array.from(row.keys).filter(Boolean);
  const orgName = row.ability.tenant || row.ability.provider || row.ability.sourceApp;
  return `
    <article class="app-subscription-ability-card" data-ability-detail="${row.ability.id}" data-app-id="${row.app.id}" tabindex="0" role="button" aria-label="查看${escapeAttr(row.ability.name)}详情">
      <div class="app-subscription-ability-card-head">
        <div class="app-subscription-title-block">
          <strong>${escapeHtml(row.ability.name)}</strong>
          <div><span>${escapeHtml(row.ability.owner)}</span><span>${escapeHtml(orgName)}</span></div>
        </div>
      </div>
      <div class="app-subscription-card-body">
        <div class="app-subscription-methods">
          <span class="ability-type-chip ${abilityCategoryClass(row.ability.category)}">${abilityCategoryLabel(row.ability.category)}</span>
          ${methods.map((method) => `<span class="ability-method-chip ${abilityMethodClass(method)}">${escapeHtml(method)}</span>`).join("") || "-"}
        </div>
      </div>
      <div class="app-subscription-card-foot">
        <div class="app-subscription-version-pair">
          <span>已订阅版本 v${escapeHtml(normalizeVersionText(subscribedVersion || row.ability.version))}</span>
          ${isLatest ? '<small class="app-latest-mark">已最新</small>' : `<button class="app-update-btn" data-download-ability-app="${row.ability.id}" data-app-id="${row.app.id}" data-method="ALL" data-version="${escapeAttr(row.ability.version)}">下载最新版本</button>`}
        </div>
        ${keys.length ? `<button class="link-btn" data-copy-text="${escapeAttr(keys.join("\n"))}">复制凭证</button>` : ""}
      </div>
    </article>
  `;
}

function getApplicationAbilitySubscribedVersion(row) {
  const abilityVersions = Array.from(row.versions)
    .map((version) => normalizeVersionText(version))
    .filter(Boolean)
    .sort(compareVersions)
    .pop();
  return abilityVersions || row.ability.subscribedVersion || row.ability.version;
}

function getApplicationSubscriptionGroups() {
  const groups = getManagedAppOptions().map((app, index) => ({
    app,
    icon: ["▣", "▤", "▥", "▦"][index % 4],
    rows: [],
    rowMap: new Map(),
  }));
  const groupByApp = new Map(groups.map((group) => [group.app.id, group]));
  const getRow = (appId, ability) => {
    const group = groupByApp.get(appId);
    if (!group || !ability) return null;
    const key = ability.id;
    if (!group.rowMap.has(key)) {
      const row = {
        app: group.app,
        ability,
        methods: new Set(),
        versions: new Set(),
        skills: new Map(),
        keys: new Set(),
        updatedAt: "",
      };
      group.rowMap.set(key, row);
      group.rows.push(row);
    }
    return group.rowMap.get(key);
  };

  state.abilities.forEach((ability) => {
    (ability.downloadRecords || []).forEach((record) => {
      if (!record.appId || !ability.serviceMethods.includes(record.method)) return;
      const row = getRow(record.appId, ability);
      if (!row) return;
      row.methods.add(record.method);
      row.versions.add(normalizeVersionText(record.version || ability.version));
      if (record.gatewayKey) row.keys.add(record.gatewayKey);
      row.updatedAt = latestDateText(row.updatedAt, record.downloadedAt || ability.updatedAt);
    });
  });

  state.skills.filter((skill) => skill.type === "enterprise").forEach((skill) => {
    (skill.downloadRecords || []).forEach((record) => {
      if (!record.appId) return;
      const ability = resolveEnterpriseSkillAbility(skill);
      const row = getRow(record.appId, ability);
      if (!row) return;
      row.methods.add("Skill");
      row.versions.add(normalizeVersionText(record.version || skill.version));
      row.skills.set(skill.id, skill);
      if (record.gatewayKey) row.keys.add(record.gatewayKey);
      row.updatedAt = latestDateText(row.updatedAt, record.downloadedAt || skill.updatedAt);
    });
  });

  groups.forEach((group) => {
    group.rows.sort((left, right) => String(right.updatedAt || "").localeCompare(String(left.updatedAt || "")));
    delete group.rowMap;
  });
  return groups;
}

function resolveEnterpriseSkillAbility(skill) {
  const linkedAbilityId = resolveSkillLinkedAbilityId(skill);
  if (linkedAbilityId) return state.abilities.find((ability) => ability.id === linkedAbilityId) || null;
  const bySkillConfig = state.abilities.find((ability) => ability.serviceConfigs?.Skill?.skillName === skill.name);
  if (bySkillConfig) return bySkillConfig;
  const skillTags = new Set([skill.category, ...(skill.tags || [])].filter(Boolean));
  return state.abilities.find((ability) => (
    ability.serviceMethods.includes("Skill")
    && [ability.domain, ...(ability.tags || [])].some((tag) => skillTags.has(tag))
  )) || null;
}

function latestDateText(current, candidate) {
  const normalized = String(candidate || "").slice(0, 10);
  if (!normalized) return current || "";
  if (!current) return normalized;
  return normalized > current ? normalized : current;
}

function renderSubscribedAbilityPanel(abilities) {
  return `
    <div class="subscribed-skill-panel">
      <div class="table-wrap subscribed-skill-table-wrap">
        <table class="table subscribed-skill-table">
          <thead>
            <tr>
              <th>能力名称</th><th>订阅版本</th><th>服务方式</th><th>来源应用</th><th>发布人</th><th>最近更新</th>
            </tr>
          </thead>
          <tbody>
            ${abilities.map(renderSubscribedAbilityRow).join("") || `<tr><td colspan="6">${renderEmpty("暂无数据")}</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSubscribedAbilityRow(ability) {
  const methods = ability.subscribedMethods?.length ? ability.subscribedMethods : ability.serviceMethods;
  return `
    <tr>
      <td>
        <div class="subscribed-skill-name">
          <button class="link-btn skill-name-link" data-ability-detail="${ability.id}">${escapeHtml(ability.name)}</button>
          <span class="ability-type-chip ${abilityCategoryClass(ability.category)}">${abilityCategoryLabel(ability.category)}</span>
        </div>
      </td>
      <td>v${escapeHtml(ability.subscribedVersion || ability.version)}</td>
      <td>${methods.map((method) => `<span class="ability-method-chip ${abilityMethodClass(method)}">${escapeHtml(method)}</span>`).join(" ")}</td>
      <td>${escapeHtml(ability.sourceApp)}</td>
      <td>${escapeHtml(ability.owner)}</td>
      <td>${escapeHtml(ability.updatedAt)}</td>
    </tr>
  `;
}

function renderSubscriptionTab(key, label, count) {
  return `
    <button class="workbench-sub-tab ${state.subscriptionTab === key ? "active" : ""}" data-subscription-tab="${key}">
      <span>${label}</span>
      <strong>${count}</strong>
    </button>
  `;
}

function renderSubscriptionPlaceholder(type) {
  const title = "解决方案订阅";
  const desc = "解决方案订阅将在后续版本接入，当前保留订阅管理入口。";
  return `
    <div class="workbench-placeholder">
      <div>
        <strong>${title}</strong>
        <p>${desc}</p>
      </div>
      <span>占位</span>
    </div>
  `;
}

function renderWorkbenchPlaceholder(title, desc) {
  return `
    <div class="workbench-content-head">
      <div>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
    </div>
    <div class="workbench-placeholder">
      <div>
        <strong>${title}资产管理</strong>
        <p>${desc}</p>
      </div>
      <span>占位</span>
    </div>
  `;
}

function renderWorkbenchTable(skills) {
  return `
    <table class="table">
      <thead>
        <tr>
          <th>名称</th><th>类型</th><th>版本</th><th>所属组织</th><th>状态</th><th>订阅/授权</th><th>调用</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(renderWorkbenchRow).join("") || `<tr><td colspan="8">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderPersonalSkillTable(skills) {
  return `
    <table class="table personal-skill-table">
      <thead>
        <tr>
          <th>名称</th><th>最新版本</th><th>订阅数</th><th>调用</th><th>更新时间</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(renderPersonalSkillRow).join("") || `<tr><td colspan="6">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderEnterpriseSkillTable(skills) {
  return `
    <table class="table enterprise-skill-table">
      <thead>
        <tr>
          <th>名称</th><th>最新版本</th><th>状态</th><th>订阅数</th><th>调用</th><th>更新时间</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(renderEnterpriseSkillRow).join("") || `<tr><td colspan="7">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderCommonSkillTable(skills) {
  return `
    <table class="table common-skill-table">
      <thead>
        <tr>
          <th>名称</th><th>最新版本</th><th>发布人</th><th>状态</th><th>订阅数</th><th>调用</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(renderCommonSkillRow).join("") || `<tr><td colspan="7">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderSubscribedSkillTable(skills) {
  return `
    <table class="table subscribed-skill-table">
      <thead>
        <tr>
          <th>名称</th><th>订阅版本</th><th>最新版本</th><th>发布人</th><th>所属组织</th><th>调用</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(renderSubscribedSkillRow).join("") || `<tr><td colspan="6">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderSubscribedSkillRow(skill) {
  const canUpdate = canSubscribeLatest(skill);
  return `
    <tr>
      <td>
        <div class="subscribed-skill-name">
          <button class="link-btn skill-name-link" data-detail="${skill.id}">${skill.name}</button>
          <span class="tag ${typeClass(skill.type)}">${subscribedTypeLabel(skill.type)}</span>
        </div>
      </td>
      <td>v${skill.subscribedVersion || skill.version}</td>
      <td>
        <div class="subscribed-version-cell">
          <span>v${skill.version}</span>
          ${canUpdate ? `<button class="download-icon-btn" data-download-skill="${skill.id}" title="${skill.type === "enterprise" ? "订阅最新版本" : "下载最新版本"}" aria-label="${skill.type === "enterprise" ? "订阅最新版本" : "下载最新版本"}"></button>` : ""}
        </div>
      </td>
      <td>${skill.owner}</td>
      <td>${skill.org}</td>
      <td>${skill.calls || 0}</td>
    </tr>
  `;
}

function canSubscribeLatest(skill) {
  return !!skill.subscribed && compareVersions(skill.version, skill.subscribedVersion || "0.0.0") > 0;
}

function compareVersions(a, b) {
  const left = String(a || "0").split(".").map(Number);
  const right = String(b || "0").split(".").map(Number);
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    const diff = (left[index] || 0) - (right[index] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function subscribedTypeLabel(type) {
  return { personal: "个人", enterprise: "企业", common: "通用" }[type] || "Skill";
}

function renderWorkbenchRow(skill) {
  return `
    <tr>
      <td><strong style="color:var(--title);">${skill.name}</strong><br><span class="muted">${skill.owner}</span></td>
      <td><span class="tag ${typeClass(skill.type)}">${typeLabel(skill.type)}</span></td>
      <td>v${skill.version}</td>
      <td>${skill.org}</td>
      <td>${statusTag(skill.status)}</td>
      <td>${skill.type === "personal" ? `${skill.authCount || 0} 订阅` : `${getSkillSubscriptionDisplayCount(skill)} 订阅`}</td>
      <td>${skill.calls || 0}</td>
      <td>
        <div class="inline-actions">
          <button class="link-btn" data-detail="${skill.id}">详情</button>
          ${skill.type === "personal" ? `<button class="link-btn" data-auth="${skill.id}">分享</button><button class="link-btn" data-transfer="${skill.id}">转企业</button>` : ""}
          ${skill.id === "auth-copy" ? "" : `<button class="link-btn" data-new-version="${skill.id}">新版本</button>`}
        </div>
      </td>
    </tr>
  `;
}

function renderPersonalSkillRow(skill) {
  return `
    <tr>
      <td><button class="link-btn skill-name-link" data-detail="${skill.id}">${skill.name}</button></td>
      <td>v${skill.version}</td>
      <td>${skill.authCount || 0}</td>
      <td>${skill.calls || 0}</td>
      <td>${skill.updatedAt}</td>
      <td>
        <div class="inline-actions">
          <button class="link-btn" data-transfer="${skill.id}">转企业</button>
          <button class="link-btn" data-auth="${skill.id}">分享</button>
          <button class="link-btn" data-new-version="${skill.id}">编辑</button>
        </div>
      </td>
    </tr>
  `;
}

function renderEnterpriseSkillRow(skill) {
  const status = enterpriseStatusLabel(skill.status);
  return `
    <tr>
      <td><button class="link-btn skill-name-link" data-detail="${skill.id}">${skill.name}</button></td>
      <td>v${skill.version}</td>
      <td>${statusTag(status)}</td>
      <td>${getSkillDownloadCount(skill)}</td>
      <td>${skill.calls || 0}</td>
      <td>${skill.updatedAt}</td>
      <td>
        <div class="inline-actions">
          ${renderEnterpriseActions(skill, status)}
        </div>
      </td>
    </tr>
  `;
}

function renderCommonSkillRow(skill) {
  const status = commonStatusLabel(skill.status);
  return `
    <tr>
      <td><button class="link-btn skill-name-link" data-detail="${skill.id}">${skill.name}</button></td>
      <td>v${skill.version}</td>
      <td>${skill.owner}</td>
      <td>${statusTag(status)}</td>
      <td>${skill.subscriptions || 0}</td>
      <td>${skill.calls || 0}</td>
      <td>
        <div class="inline-actions">
          <button class="link-btn" data-new-version="${skill.id}">编辑</button>
          ${status === "已上架" ? `<button class="link-btn" data-common-offline="${skill.id}">下架</button>` : `<button class="link-btn" data-common-online="${skill.id}">上架</button>`}
        </div>
      </td>
    </tr>
  `;
}

function commonStatusLabel(status) {
  return status === "已下架" ? "已下架" : "已上架";
}

function enterpriseStatusLabel(status) {
  if (status === "待审核" || status === "待上架") return "审核中";
  return status || "未上架";
}

function renderEnterpriseActions(skill, status) {
  if (status === "审核中") return `<span class="muted">审核中</span>`;
  const actions = [
    `<button class="link-btn" data-new-version="${skill.id}">编辑</button>`,
    `<button class="link-btn" data-transfer-owner="${skill.id}">转移</button>`,
  ];
  if (status === "未上架" || status === "已下架" || status === "已驳回") {
    actions.push(`<button class="link-btn" data-enterprise-apply="${skill.id}">申请上架</button>`);
  }
  if (status === "已上架") {
    actions.push(`<button class="link-btn" data-enterprise-offline="${skill.id}">下架</button>`);
  }
  return actions.join("");
}

function abilityStatusLabel(status) {
  if (status === "已上架") return "已开放";
  if (status === "待审核") return "审核中";
  if (status === "审核驳回") return "已驳回";
  return status || "未上架";
}

function renderScopeText(ability) {
  if (ability.serviceScope === "全集团") return "全集团";
  if (ability.serviceScope === "部分租户") return `部分租户（${(ability.scopeTenants || []).length}）`;
  return ability.tenant || TENANT;
}

function statusTag(status) {
  let cls = "blue";
  if (status.includes("驳回") || status.includes("未通过")) cls = "red";
  if (status === "审核中") cls = "orange";
  if (status === "已上架" || status === "已开放" || status.includes("可用")) cls = "green";
  if (status === "未上架") cls = "gray";
  if (status === "已下架") cls = "purple";
  return `<span class="tag ${cls}">${status}</span>`;
}

function renderAdmin() {
  return renderAdminTabs() + renderAdminTabPanel();
}

function renderAdminTabs() {
  const enterpriseCount = state.skills.filter((s) => s.type === "enterprise" && s.org === TENANT).length;
  const abilityCount = state.abilities.filter((ability) => ability.tenant === TENANT || (ability.scopeTenants || []).includes(TENANT)).length;
  const tabs = [
    ["enterprise", "企业 Skill", enterpriseCount],
    ["abilities", "能力", abilityCount],
  ];
  return `
    <div class="workbench-sub-tabs">
      ${tabs.map(([key, label, count]) => `
        <button class="workbench-sub-tab ${state.adminTab === key ? "active" : ""}" data-admin-tab="${key}">
          <span>${label}</span>
          <strong>${count}</strong>
        </button>
      `).join("")}
    </div>
  `;
}

function renderAdminTabPanel() {
  if (state.adminTab === "abilities") return renderAbilityAdminPanel();
  return renderEnterpriseAdminPanel();
}

function renderAbilityAdminPanel() {
  const abilities = state.abilities.filter((ability) => ability.tenant === TENANT || (ability.scopeTenants || []).includes(TENANT));
  const statusTabs = [
    ["pending", "待审核"],
    ["published", "已开放"],
    ["rejected", "已驳回"],
    ["offline", "已下架"],
  ];
  const filtered = abilities.filter((ability) => abilityAdminStatusMatches(ability.status, state.adminStatusFilter));
  return `
    <div class="subscribed-skill-panel">
      <div class="workbench-filter-row">
        <div class="segmented">
          ${statusTabs.map(([key, label]) => `<button class="${state.adminStatusFilter === key ? "active" : ""}" data-admin-status="${key}">${label}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap subscribed-skill-table-wrap">
        ${renderAdminAbilityTable(filtered)}
      </div>
    </div>
  `;
}

function abilityAdminStatusMatches(status, filter) {
  const label = abilityStatusLabel(status);
  if (filter === "pending") return label === "审核中";
  if (filter === "published") return label === "已开放";
  if (filter === "rejected") return label.includes("驳回");
  if (filter === "offline") return label === "已下架" || label === "未上架";
  return true;
}

function renderAdminAbilityTable(abilities) {
  const showActions = state.adminStatusFilter !== "rejected";
  return `
    <table class="table admin-skill-table">
      <thead><tr><th>能力</th><th>分类</th><th>业务域</th><th>服务方式</th><th>发布人</th><th>服务范围</th><th>状态</th><th>更新时间</th>${showActions ? "<th>操作</th>" : ""}</tr></thead>
      <tbody>
        ${abilities.map((ability) => `
          <tr>
            <td><button class="link-btn skill-name-link" data-ability-detail="${ability.id}">${ability.name}</button><br><span class="muted">${ability.sourceApp}</span></td>
            <td>${ability.category}</td>
            <td>${ability.domain}</td>
            <td>${ability.serviceMethods.join(" / ")}</td>
            <td>${ability.owner}</td>
            <td>${renderScopeText(ability)}</td>
            <td>${statusTag(abilityStatusLabel(ability.status))}</td>
            <td>${ability.updatedAt}</td>
            ${showActions ? `<td>${renderAdminAbilityActions(ability)}</td>` : ""}
          </tr>
        `).join("") || `<tr><td colspan="${showActions ? 9 : 8}">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderAdminAbilityActions(ability) {
  if (state.adminStatusFilter === "published") {
    return `<div class="inline-actions"><button class="link-btn" data-admin-ability-offline="${ability.id}">下架</button></div>`;
  }
  if (state.adminStatusFilter === "offline") {
    return `<div class="inline-actions"><button class="link-btn" data-admin-ability-approve="${ability.id}">开放</button></div>`;
  }
  return `
    <div class="inline-actions">
      <button class="link-btn" data-review-ability="${ability.id}">审核</button>
    </div>
  `;
}

function renderEnterpriseAdminPanel() {
  const skills = state.skills.filter((s) => s.type === "enterprise" && s.org === TENANT);
  const statusTabs = [
    ["pending", "待审核"],
    ["published", "已上架"],
    ["rejected", "已驳回"],
    ["offline", "已下架"],
  ];
  const filtered = skills.filter((skill) => adminStatusMatches(skill.status, state.adminStatusFilter));
  return `
    <div class="subscribed-skill-panel">
      <div class="workbench-filter-row">
        <div class="segmented">
          ${statusTabs.map(([key, label]) => `<button class="${state.adminStatusFilter === key ? "active" : ""}" data-admin-status="${key}">${label}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap subscribed-skill-table-wrap">
        ${renderAdminSkillTable(filtered)}
      </div>
    </div>
  `;
}

function adminStatusMatches(status, filter) {
  if (filter === "pending") return status.includes("待审核");
  if (filter === "published") return status === "已上架";
  if (filter === "rejected") return status.includes("驳回");
  if (filter === "offline") return status === "已下架";
  return true;
}

function renderAdminSkillTable(skills) {
  const showActions = state.adminStatusFilter !== "rejected";
  return `
    <table class="table admin-skill-table">
      <thead><tr><th>Skill</th><th>分类</th><th>最新版本</th><th>发布人</th><th>所属组织</th><th>状态</th><th>更新时间</th>${showActions ? "<th>操作</th>" : ""}</tr></thead>
      <tbody>
        ${skills.map((skill) => `
          <tr>
            <td><button class="link-btn skill-name-link" data-detail="${skill.id}">${skill.name}</button></td>
            <td>${skill.category || skill.tags[0]}</td>
            <td>v${skill.version}</td>
            <td>${skill.owner}</td>
            <td>${skill.org}</td>
            <td>${statusTag(skill.status)}</td>
            <td>${skill.updatedAt}</td>
            ${showActions ? `<td>${renderAdminActions(skill)}</td>` : ""}
          </tr>
        `).join("") || `<tr><td colspan="${showActions ? 8 : 7}">${renderEmpty("暂无数据")}</td></tr>`}
      </tbody>
    </table>
  `;
}

function renderAdminActions(skill) {
  if (state.adminStatusFilter === "published") {
    return `<div class="inline-actions"><button class="link-btn" data-offline="${skill.id}">下架</button></div>`;
  }
  if (state.adminStatusFilter === "offline") {
    return `<div class="inline-actions"><button class="link-btn" data-approve="${skill.id}">上架</button></div>`;
  }
  return `
    <div class="inline-actions">
      <button class="link-btn" data-review-skill="${skill.id}">审核</button>
    </div>
  `;
}

function renderEmpty(text) {
  return `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--desc);">${text}</div>`;
}

function renderReviewDrawer() {
  if (!state.reviewItem) return "";
  const item = state.reviewItem;
  const type = item.type === "enterprise" ? "skill" : "ability";
  const selectedTenants = state.reviewSelectedTenants || (item.scopeTenants || []);
  const result = state.reviewResult;
  const scopeText = selectedTenants.length === TENANT_OPTIONS.length ? "全集团" : selectedTenants.join("、");

  if (result) {
    return `
      <div class="drawer-backdrop open" data-close-review>
        <aside class="drawer">
          <div class="drawer-head">
            <h2 class="modal-title">审核${type === "skill" ? " Skill" : "能力"}</h2>
            <button class="close-btn" data-close-review>×</button>
          </div>
          <div class="drawer-body">
            <div class="subscription-success-card review-result-card${result === "rejected" ? " rejected" : ""}">
              <div class="subscription-success-icon">${result === "approved" ? "✓" : "✗"}</div>
              <div>
                <strong>${result === "approved" ? "已通过审核" : "已驳回"}</strong>
                <p>${result === "approved"
                  ? `${escapeHtml(item.name)} 已开放，开放领域：${scopeText || "当前租户"}。`
                  : `${escapeHtml(item.name)} 的上架申请已被驳回，发布人可在修改后重新提交。`}</p>
              </div>
            </div>
          </div>
          <div class="drawer-foot">
            <button class="btn btn-primary" data-close-review>完成</button>
          </div>
        </aside>
      </div>
    `;
  }

  return `
    <div class="drawer-backdrop open" data-close-review>
      <aside class="drawer">
        <div class="drawer-head">
          <h2 class="modal-title">审核${type === "skill" ? " Skill" : "能力"}</h2>
          <button class="close-btn" data-close-review>×</button>
        </div>
        <div class="drawer-body">
          <div class="review-item-info">
            <div class="review-item-row"><span>名称</span><strong>${escapeHtml(item.name)}</strong></div>
            <div class="review-item-row"><span>版本</span><strong>v${escapeHtml(item.version)}</strong></div>
            <div class="review-item-row"><span>发布人</span><strong>${escapeHtml(item.owner)}</strong></div>
            ${item.intro ? `<div class="review-item-row wide"><span>简介</span><p>${escapeHtml(item.intro)}</p></div>` : ""}
          </div>
          <div class="review-scope-section">
            <h3>开放领域</h3>
            <div class="review-tenant-list">
              ${TENANT_OPTIONS.map((tenant) => `
                <label class="review-tenant-option ${selectedTenants.includes(tenant) ? "active" : ""}">
                  <input type="checkbox" data-review-tenant="${tenant}" ${selectedTenants.includes(tenant) ? "checked" : ""} />
                  <span>${tenant}</span>
                </label>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="drawer-foot">
          <button class="btn" data-close-review>取消</button>
          <button class="btn" data-review-reject>驳回</button>
          <button class="btn btn-primary" data-review-approve>通过</button>
        </div>
      </aside>
    </div>
  `;
}

function renderModal() {
  if (!state.modal) return `<div class="modal-backdrop"></div>`;
  if (state.modal.type === "detail") return renderDetailModal(state.modal.skillId);
  if (state.modal.type === "wizard") return renderWizardDrawer();
  if (state.modal.type === "ability-wizard") return renderAbilityWizardDrawer();
  if (state.modal.type === "subscription") return renderSubscriptionDrawer();
  if (state.modal.type === "auth") return renderAuthModal(state.modal.skillId);
  if (state.modal.type === "owner-transfer") return renderOwnerTransferModal(state.modal.skillId);
  return `<div class="modal-backdrop"></div>`;
}

function renderOverlays() {
  return renderReviewDrawer() + renderAbilityDetailDrawer() + renderAbilityCallDetailDrawer();
}

function renderDetailModal(skillId) {
  const skill = state.skills.find((s) => s.id === skillId);
  if (!skill) return renderMissingModal();
  const tabs = [
    ["resources", "资源包", "□"],
    ["versions", "版本历史", "↺"],
  ];
  return `
    <div class="drawer-backdrop open">
      <aside class="drawer detail-drawer">
        <div class="drawer-head">
          <h2 class="modal-title">Skill 详情</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="drawer-body">
          <div class="detail-page detail-drawer-page">
            <section class="detail-hero">
              <span class="detail-type-corner ${typeClass(skill.type)}">${skill.type === "common" ? "通用" : skill.type === "enterprise" ? "企业" : "个人"}</span>
              <div class="detail-logo">${typeIcon(skill.type)}</div>
              <div class="detail-main">
                <div class="detail-title-line">
                  <h1>${skill.name}</h1>
                  <span class="detail-version">v${skill.version}</span>
                </div>
                <div class="detail-meta">
                  <span class="detail-category">${skill.category || skill.tags[0]}</span>
                  <span>·</span>
                  <span class="detail-owner">by ${skill.owner}</span>
                  <span>·</span>
                  <span>${skill.publishedAt || skill.updatedAt}</span>
                </div>
                <p class="detail-description">${skill.intro}</p>
                <div class="tags">${skill.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
              </div>
              <div class="detail-actions">
                ${skill.type === "enterprise" ? `<span class="subscription-action-count">${getSkillDownloadCount(skill)}订阅</span>` : ""}
                ${skill.type === "personal" ? "" : `<button class="btn btn-primary btn-lg" data-download-skill="${skill.id}">${skill.type === "enterprise" ? "订阅" : "下载"}</button>`}
              </div>
            </section>
            <nav class="detail-tabs">
              ${tabs.map(([key, label, icon]) => `<button class="${state.detailTab === key ? "active" : ""}" data-detail-tab="${key}"><span>${icon}</span>${label}${key === "versions" ? `<em>${skill.versions.length}</em>` : ""}</button>`).join("")}
            </nav>
            <section class="detail-panel">
              ${renderDetailTabContent(skill)}
            </section>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function renderMissingModal() {
  return `
    <div class="modal-backdrop open">
      <div class="modal sm">
        <div class="modal-head">
          <h2 class="modal-title">数据已变化</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="modal-body">
          <p class="muted" style="margin:0;">当前记录不存在或已被更新，请关闭后刷新列表。</p>
        </div>
        <div class="modal-foot"><button class="btn btn-primary" data-close>关 闭</button></div>
      </div>
    </div>
  `;
}

function createWizard(type, sourceSkillId) {
  const source = sourceSkillId ? state.skills.find((s) => s.id === sourceSkillId) : null;
  return {
    step: 1,
    type,
    sourceSkillId,
    scan: null,
    form: {
      name: source ? source.name : "",
      version: source ? bumpVersion(source.version) : "1.0.0",
      intro: source ? source.intro : "",
      tags: source ? source.tags.join("，") : "",
      org: type === "enterprise" ? TENANT : "",
      linkedAbilityId: source ? resolveSkillLinkedAbilityId(source) : "",
      skillMd: source ? source.skillMd : "",
      resources: source ? [...(source.resources || [])] : [],
      statement: false,
      resourcePackage: null,
    },
  };
}

function createWizardResourcePackage(source) {
  if (!source) return null;
  if (source.resourcePackage?.name) {
    return { ...source.resourcePackage };
  }
  return { name: `${safeFileName(source.name)}-资源包.zip`, size: source.resources?.[0]?.size || "128 KB" };
}

function bumpVersion(version) {
  const parts = version.split(".").map(Number);
  parts[2] = (parts[2] || 0) + 1;
  return parts.join(".");
}

function renderWizardDrawer() {
  const wizard = state.wizard;
  const title = `${wizard.sourceSkillId ? "更新" : "添加"}${typeLabel(wizard.type)}`;
  const primaryAction = renderWizardPrimaryAction(wizard);
  const showStatement = wizard.step < 4;
  return `
    <div class="drawer-backdrop open">
      <aside class="drawer">
        <div class="drawer-head">
          <h2 class="modal-title">${title}</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="drawer-body">
          <div class="steps">
            ${renderStep(1, "上传", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(2, "扫描", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(3, "确认", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(4, "完成", wizard.step)}
          </div>
      ${showStatement ? renderStatementBlock(wizard) : ""}
      ${wizard.step === 1 || wizard.step === 2 ? renderUploadStep(wizard) : ""}
          ${wizard.step === 3 ? renderWizardForm(wizard) : ""}
          ${wizard.step === 4 ? renderFinishStep(wizard) : ""}
        </div>
        <div class="drawer-foot">
          ${wizard.step === 4 ? `<button class="btn" data-close>关 闭</button>` : `<button class="btn" data-close>取 消</button>`}
          ${primaryAction}
        </div>
      </aside>
    </div>
  `;
}

function renderWizardPrimaryAction(wizard) {
  if (wizard.step === 3) return `<button class="btn btn-primary" data-submit-skill>提 交</button>`;
  if (wizard.step === 4 && wizard.type === "personal") return `<button class="btn btn-primary" data-finish-share>去分享</button>`;
  if (wizard.step === 4) return `<button class="btn btn-primary" data-finish-listing>去上架</button>`;
  return "";
}

function renderStep(index, label, current) {
  const cls = current === index ? "active" : current > index ? "done" : "";
  return `<div class="step ${cls}"><span class="step-index">${current > index ? "✓" : index}</span><span>${label}</span></div>`;
}

function renderUploadStep(wizard) {
  const resource = wizard.form.resourcePackage;
  return `
    ${wizard.type === "enterprise" ? `
      <div class="form-grid wizard-enterprise-meta">
        <label class="form-item"><span class="form-label">所属组织</span><input class="input" value="${TENANT}" disabled /></label>
        ${renderEnterpriseSkillLinkedAbilityField(wizard)}
      </div>
    ` : ""}
    <div class="form-item full">
      <span class="form-label">资源包 <span class="required">*</span></span>
      <label class="upload-drop resource-package-drop ${wizard.step === 2 ? "is-scanning" : ""}">
        <input type="file" accept=".zip,.rar,.7z,.tar,.gz,.md,.txt,.doc,.docx,.pdf,.xlsx,.csv" data-resource-package />
        <strong>${resource ? resource.name : "拖拽或点击上传资源包"}</strong>
        <span>${resource ? `${resource.size} · 已上传，系统正在或已经完成安全扫描` : "支持上传包含 skill.md、prompts、templates、knowledge、examples 的资源包"}</span>
      </label>
      ${resource ? `<div class="uploaded-list"><span class="tag blue">${resource.name} · ${resource.size}</span><button class="link-btn" data-reset-upload>重新上传</button></div>` : `<div class="uploaded-list"><span class="muted">上传资源包后自动开始安全扫描</span></div>`}
    </div>
      ${wizard.step === 2 || (wizard.scan && !wizard.scan.ok) ? renderScanStep(wizard) : ""}
  `;
}

function renderStatementBlock(wizard) {
  return `
    <div class="statement">
      <h4>责任声明</h4>
      <p>创建者应确保 Skill 内容、资源包和说明合法合规，不包含敏感信息、密钥凭证、涉密资料、侵权内容或误导性说明。Skill 发布和授权后的使用风险由创建者按集团治理要求承担相应责任。</p>
      <div class="checkbox-row" role="checkbox" aria-checked="${wizard.form.statement ? "true" : "false"}" tabindex="0" data-wizard-statement-toggle>
        <input type="checkbox" data-field="statement" ${wizard.form.statement ? "checked" : ""} style="pointer-events:none" readonly />
        <span>我已阅读并确认责任声明</span>
      </div>
    </div>
  `;
}

function renderWizardForm(wizard) {
  const linkedAbilityClass = wizard.type === "enterprise" ? "" : "full";
  return `
    <div class="scan-result ok wizard-inline-success">
      <strong>扫描通过</strong>
      <p style="margin:8px 0 0;">当前显示资源包识别结果或已保存的基础信息，可继续修改后提交。</p>
    </div>
    <div class="form-grid">
      <label class="form-item"><span class="form-label">名称 <span class="required">*</span></span><input class="input" data-field="name" value="${escapeAttr(wizard.form.name)}" /></label>
      <label class="form-item"><span class="form-label">版本 <span class="required">*</span></span><input class="input" data-field="version" value="${escapeAttr(wizard.form.version)}" /></label>
      ${wizard.type === "enterprise" ? `<label class="form-item"><span class="form-label">所属组织</span><input class="input" value="${escapeAttr(wizard.form.org)}" disabled /></label>` : ""}
      ${wizard.type === "enterprise" ? renderEnterpriseSkillLinkedAbilityField(wizard) : ""}
      <label class="form-item ${linkedAbilityClass}"><span class="form-label">标签 <span class="required">*</span></span><input class="input" data-field="tags" value="${escapeAttr(wizard.form.tags)}" placeholder="多个标签用逗号分隔" /></label>
      <label class="form-item full"><span class="form-label">介绍 <span class="required">*</span></span><textarea class="textarea" data-field="intro">${escapeHtml(wizard.form.intro)}</textarea></label>
      <div class="form-item full">
        <span class="form-label">资源包 <span class="required">*</span></span>
        <div class="resource-package-summary">
          <span>${wizard.form.resourcePackage ? `${wizard.form.resourcePackage.name} · ${wizard.form.resourcePackage.size}` : "未上传"}</span>
          <button class="link-btn" data-reset-upload>重新上传</button>
        </div>
      </div>
    </div>
  `;
}

function renderScanStep(wizard) {
  return `
    <div class="scan-box">
      <h3 style="margin:0 0 8px;color:var(--title);">安全扫描</h3>
      <p class="muted" style="margin:0;">系统正在扫描资源包内容、文件名称和元数据，检查敏感信息、密钥凭证、违规内容、异常文件类型和潜在知识产权风险。</p>
      ${wizard.scan ? renderScanResult(wizard.scan) : `
        <div class="scan-progress">
          <span></span>
          <strong>正在扫描资源包</strong>
          <em>解析目录、识别 skill.md、检查资源文件</em>
        </div>
      `}
    </div>
  `;
}

function renderScanResult(scan) {
  if (scan.ok) {
    return `
      <div class="scan-result ok">
        <strong>扫描通过</strong>
        <p style="margin:8px 0 0;">未发现阻断项，可继续提交保存。系统已生成治理记录。</p>
        <div class="button-row" style="margin-top:14px;"><button class="btn btn-primary" data-submit-skill>提 交</button></div>
      </div>
    `;
  }
  return `
    <div class="scan-result fail">
      <strong>扫描不通过</strong>
      <ul>${scan.issues.map((issue) => `<li>${issue}</li>`).join("")}</ul>
      <p>请重新上传资源包，系统会再次自动扫描。</p>
      <div class="button-row" style="margin-top:14px;"><button class="btn btn-primary" data-reset-upload>重新上传</button></div>
    </div>
  `;
}

function renderFinishStep(wizard) {
  const action = wizard.type === "personal" ? "已添加至我的个人 Skill" : wizard.type === "enterprise" ? "已添加至企业 Skill，可继续申请上架" : "已添加至通用 Skill，可继续上架";
  return `
    <div class="finish-card">
      <div class="finish-icon">✓</div>
      <strong>添加成功</strong>
      <p>${action}。</p>
      <span class="muted">流程已完成，当前 Skill 版本为 v${escapeHtml(wizard.form.version)}。</span>
    </div>
  `;
}

function createAbilityWizard(sourceAbilityId) {
  const source = sourceAbilityId ? state.abilities.find((ability) => ability.id === sourceAbilityId) : null;
  const serviceMethods = sanitizeAbilityServiceMethods(source?.serviceMethods);
  const serviceConfigs = sanitizeAbilityServiceConfigs(source?.serviceConfigs, serviceMethods);
  const serviceFiles = sanitizeAbilityServiceFiles(source?.serviceFiles, serviceMethods);
  return {
    step: 1,
    sourceAbilityId,
    draftSaved: false,
    scan: null,
    originalServiceVersions: computeOriginalServiceVersions(source),
    form: {
      name: source?.name || "",
      version: source ? bumpVersion(source.version) : "1.0.0",
      sourceApp: source?.sourceApp || MANAGED_APPS[0].name,
      category: source?.category || "业务通用能力",
      domain: source?.domain || "办公",
      serviceScope: source?.serviceScope || (source?.scopeTenants?.length === TENANT_OPTIONS.length ? "全集团" : (source?.scopeTenants?.length ? "部分租户" : "当前租户")),
      scopeTenants: source?.scopeTenants?.length ? source.scopeTenants : [],
      intro: source?.intro || "",
      tags: source?.tags?.join("，") || "",
      serviceMethods,
      serviceConfigs,
      overview: normalizeAbilityOverview(source),
      docs: source?.docs || { mode: "markdown", markdown: "", file: "", link: "" },
      serviceFiles,
      skillMode: source?.skillMode || "new",
      linkedSkillId: source?.linkedSkillId || "",
      linkedSkillIds: normalizeAbilityLinkedSkillIds(source),
      skillDraft: source?.skillDraft || createAbilitySkillDraft(source),
      skillDrafts: normalizeAbilitySkillDrafts(source),
    },
  };
}

function computeOriginalServiceVersions(source) {
  if (!source) return {};
  const result = {};
  for (const method of source.serviceMethods) {
    const config = source.serviceConfigs[method] || {};
    const meta = config.meta || {};
    if (meta.version) result[method] = meta.version;
    else if (method === "API" && config.specVersion) result[method] = config.specVersion;
    else if (method === "CLI" && config.version) result[method] = config.version;
    else result[method] = source.version || "1.0.0";
  }
  return result;
}

function hasServiceVersionChanged(method) {
  if (!state.abilityWizard?.sourceAbilityId) return false;
  const originalVersion = state.abilityWizard.originalServiceVersions?.[method];
  if (!originalVersion) return false;
  const config = state.abilityWizard.form.serviceConfigs[method] || {};
  const meta = config.meta || {};
  const currentVersion = method === "CLI" ? config.version || meta.version : meta.version;
  const normalizedOriginal = String(originalVersion).replace(/^v/i, "");
  const normalizedCurrent = String(currentVersion || "").replace(/^v/i, "");
  return normalizedCurrent !== normalizedOriginal;
}

function normalizeAbilityOverview(source) {
  if (source?.overview) {
    return {
      mode: source.overview.mode || "markdown",
      markdown: source.overview.markdown || "",
      file: source.overview.file || "",
    };
  }
  return { mode: "markdown", markdown: source ? `# ${source.name}\n\n${source.intro || ""}` : "", file: "" };
}

function normalizeAbilityLinkedSkillIds(source) {
  const ids = source?.linkedSkillIds || (source?.linkedSkillId ? [source.linkedSkillId] : []);
  return Array.from(new Set(ids.filter(Boolean)));
}

function normalizeAbilitySkillDrafts(source) {
  if (Array.isArray(source?.skillDrafts) && source.skillDrafts.length) return source.skillDrafts;
  if (source?.skillDraft) return [source.skillDraft];
  return [createAbilitySkillDraft(source)];
}

function sanitizeAbilityServiceMethods(methods) {
  const allowed = new Set(SERVICE_METHODS);
  const selected = (methods?.length ? methods : ["API"]).filter((method) => allowed.has(method));
  return selected.length ? selected : ["API"];
}

function sanitizeAbilityServiceConfigs(configs, methods) {
  const emptyConfigs = buildEmptyServiceConfigs(methods);
  return methods.reduce((next, method) => ({
    ...next,
    [method]: {
      ...(emptyConfigs[method] || {}),
      ...(configs?.[method] || {}),
    },
  }), {});
}

function sanitizeAbilityServiceFiles(files, methods) {
  const allowed = new Set(methods);
  return Object.entries(files || {}).reduce((next, [method, value]) => {
    if (!allowed.has(method)) return next;
    const normalized = Array.isArray(value)
      ? value.map((file) => ({
        name: file?.name || String(file || ""),
        size: file?.size || "",
      })).filter((file) => file.name)
      : [];
    return { ...next, [method]: normalized };
  }, {});
}

function renderAbilityWizardDrawer() {
  const wizard = state.abilityWizard;
  const title = `${wizard.sourceAbilityId ? "编辑" : "创建"}能力`;
  const isEdit = Boolean(wizard.sourceAbilityId);
  return `
    <div class="drawer-backdrop open">
      <aside class="drawer ability-drawer">
        <div class="drawer-head">
          <h2 class="modal-title">${title}</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="drawer-body">
          <div class="steps ability-steps">
            ${renderStep(1, "基础信息", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(2, "服务方式", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(3, "服务内容", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(4, "使用文档", wizard.step)}
            <div class="step-line"></div>
            ${renderStep(5, "完成", wizard.step)}
          </div>
          ${wizard.draftSaved && wizard.step < 5 ? `<div class="scan-result ok wizard-inline-success"><strong>草稿已保存</strong><p style="margin:8px 0 0;">系统已保留当前填写内容，可继续创建或关闭后稍后维护。</p></div>` : ""}
          ${wizard.step === 1 ? renderAbilityBasicStep(wizard) : ""}
          ${wizard.step === 2 ? renderAbilityMethodStep(wizard) : ""}
          ${wizard.step === 3 ? renderAbilityServiceStep(wizard) : ""}
          ${wizard.step === 4 ? renderAbilityDocsStep(wizard) : ""}
          ${wizard.step === 5 ? renderAbilityFinishStep(wizard) : ""}
        </div>
        <div class="drawer-foot">
          ${wizard.step === 5 ? `<button class="btn" data-close>关 闭</button>` : isEdit ? `<button class="btn" data-close>取 消</button>` : `<button class="btn" data-save-ability-draft>存草稿</button>`}
          ${wizard.step > 1 && wizard.step < 5 ? `<button class="btn" data-ability-prev>上一步</button>` : ""}
          ${wizard.step < 4 ? `<button class="btn btn-primary" data-ability-next>下一步</button>` : ""}
          ${wizard.step === 4 ? `<button class="btn btn-primary" data-submit-ability>${isEdit ? "保 存" : "完成创建"}</button>` : ""}
          ${wizard.step === 5 && !isEdit ? `<button class="btn btn-primary" data-ability-finish-listing>申请上架</button>` : ""}
        </div>
      </aside>
    </div>
  `;
}

function renderAbilityBasicStep(wizard) {
  const form = wizard.form;
  const overview = form.overview || { mode: "markdown", markdown: "", file: "" };
  return `
    <div class="form-grid ability-form-grid">
      <label class="form-item"><span class="form-label">名称 <span class="required">*</span></span><input class="input" data-ability-field="name" value="${escapeAttr(form.name)}" placeholder="例如：合同要素识别能力" /></label>
      <label class="form-item"><span class="form-label">版本 <span class="required">*</span></span><input class="input" data-ability-field="version" value="${escapeAttr(form.version)}" /></label>
      <label class="form-item"><span class="form-label">来源应用 <span class="required">*</span></span><select class="input" data-ability-field="sourceApp">${MANAGED_APPS.map((app) => `<option value="${escapeAttr(app.name)}" ${form.sourceApp === app.name ? "selected" : ""}>${app.name}</option>`).join("")}</select></label>
      <label class="form-item"><span class="form-label">分类 <span class="required">*</span></span><select class="input" data-ability-field="category">${ABILITY_CATEGORIES.map((item) => `<option ${form.category === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
      <label class="form-item"><span class="form-label">业务域 <span class="required">*</span></span><select class="input" data-ability-field="domain">${BUSINESS_DOMAINS.map((item) => `<option ${form.domain === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
      <div class="form-item full"><span class="form-label">开放领域 <span class="required">*</span></span><div class="choice-grid">${TENANT_OPTIONS.map((tenant) => `<label class="choice-pill ${form.scopeTenants.includes(tenant) ? "selected" : ""}"><input type="checkbox" data-ability-scope="${tenant}" ${form.scopeTenants.includes(tenant) ? "checked" : ""} /><span>${tenant}</span></label>`).join("")}</div></div>
      <label class="form-item full"><span class="form-label">描述 <span class="required">*</span></span><textarea class="textarea" data-ability-field="intro" maxlength="200" placeholder="200字以内，说明能力解决的问题、适用对象和边界">${escapeHtml(form.intro)}</textarea><span class="field-hint">${String(form.intro || "").length}/200</span></label>
      <label class="form-item full"><span class="form-label">标签 <span class="required">*</span></span><input class="input" data-ability-field="tags" value="${escapeAttr(form.tags)}" placeholder="多个标签用逗号分隔" /></label>
      <div class="form-item full">
        <span class="form-label">概览介绍</span>
        <div class="doc-mode-tabs segmented compact-tabs">
          ${[["markdown", "在线 MD"], ["file", "上传 .md"]].map(([key, label]) => `<button class="${overview.mode === key ? "active" : ""}" data-overview-mode="${key}">${label}</button>`).join("")}
        </div>
        ${overview.mode === "markdown" ? `<textarea class="textarea markdown-textarea" data-ability-overview="markdown" placeholder="# 概览介绍&#10;&#10;说明能力定位、适用场景、核心价值和边界。">${escapeHtml(overview.markdown)}</textarea>` : ""}
        ${overview.mode === "file" ? `<label class="upload-drop"><input type="file" accept=".md" data-ability-overview-file /><strong>${overview.file || "上传概览介绍 .md"}</strong><span>仅支持 .md 文件，上传后读取 Markdown 内容。</span></label>` : ""}
      </div>
    </div>
  `;
}

function renderAbilityMethodStep(wizard) {
  const selected = wizard.form.serviceMethods;
  return `
    <div class="choice-grid service-method-grid">
      ${SERVICE_METHODS.map((method) => `
        <div class="service-method-card ${selected.includes(method) ? "active" : ""}" role="checkbox" aria-checked="${selected.includes(method) ? "true" : "false"}" tabindex="0" data-service-method="${method}">
          <input type="checkbox" data-service-method="${method}" ${selected.includes(method) ? "checked" : ""} style="pointer-events:none" readonly />
          <strong>${method}</strong>
          <span>${serviceMethodDesc(method)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function serviceMethodDesc(method) {
  const map = {
    API: "OpenAPI、接口地址、鉴权方式",
    MCP: "MCP Server、工具列表、调用授权",
    CLI: "命令行工具、运行环境、使用示例",
    Skill: "Skill 包、版本和加载说明",
  };
  return map[method] || "服务配置";
}

function renderAbilityServiceStep(wizard) {
  const form = wizard.form;
  return `
    <div class="service-config-list">
      ${form.serviceMethods.map((method) => {
        if (method === "Skill") return renderSkillServiceConfigCard(wizard);
        return renderAttachmentServiceCard(method, buildServiceConfig(method, form.serviceConfigs[method]), form.serviceFiles[method] || []);
      }).join("")}
    </div>
  `;
}

function renderAttachmentServiceCard(method, config, files) {
  const uploaded = Boolean(files.length);
  return `
    <section class="service-config-card">
      <div class="service-config-head">
        <div><strong>${method}</strong><span>${serviceMethodDesc(method)}</span></div>
        <span class="tag ${uploaded ? "green" : "gray"}">${uploaded ? "已上传" : "待上传"}</span>
      </div>
      ${renderServiceMethodAttachment(method, files)}
      ${["API", "MCP", "CLI"].includes(method) && uploaded ? renderServiceGeneratedForm(method, config) : ""}
      ${method === "API" && uploaded ? renderApiSpecPreview(config) : ""}
      ${method === "MCP" && uploaded ? renderMcpToolList(config) : ""}
      ${hasServiceVersionChanged(method) ? renderUpdateNoteField(method, config) : ""}
    </section>
  `;
}

function renderServiceGeneratedForm(method, config) {
  const meta = config.meta || {};
  const isCli = method === "CLI";
  return `
    <div class="service-generated-form">
      <label><span>${isCli ? "入口命令" : "名称"}</span><input class="input" data-service-meta="${method}" data-service-meta-key="${isCli ? "command" : "name"}" value="${escapeAttr(isCli ? (config.command || meta.command || "") : (meta.name || ""))}" placeholder="${isCli ? "上传 CLI 包后生成入口命令" : "上传附件后生成"}" /></label>
      <label><span>版本</span><input class="input" data-service-meta="${method}" data-service-meta-key="version" value="${escapeAttr(meta.version || "v1.0.0")}" placeholder="v1.0.0" /></label>
      <label><span>所属组织</span><input class="input" value="${TENANT}" disabled /></label>
      <label><span>标签</span><input class="input" data-service-meta="${method}" data-service-meta-key="tags" value="${escapeAttr(meta.tags || "")}" placeholder="多个标签用逗号分隔" /></label>
      <label class="full"><span>介绍</span><textarea class="textarea" data-service-meta="${method}" data-service-meta-key="intro" placeholder="上传附件后生成">${escapeHtml(meta.intro || "")}</textarea></label>
    </div>
  `;
}

function renderUpdateNoteField(method, config) {
  const meta = config.meta || {};
  return `
    <label class="form-item full"><span class="form-label">更新说明 <span class="required">*</span></span><textarea class="textarea" data-service-meta="${method}" data-service-meta-key="updateNote" placeholder="说明本次版本变更的内容和原因" rows="2">${escapeHtml(meta.updateNote || "")}</textarea></label>
  `;
}

function renderMcpToolList(config) {
  const tools = parseMcpTools(config.tools);
  return `
    <div class="mcp-tool-list">
      ${tools.map((tool) => `
        <article class="mcp-tool-card">
          <div class="mcp-tool-main">
            <strong><span class="mcp-tool-icon">⌕</span>${escapeHtml(tool.name)}</strong>
            <p>${escapeHtml(tool.desc)}</p>
          </div>
          <span class="mcp-tool-protocol">${escapeHtml(tool.protocol)}</span>
        </article>
      `).join("")}
    </div>
  `;
}

function parseMcpTools(value) {
  if (Array.isArray(value)) return value;
  const text = String(value || "");
  const parsed = text.split(/\n|，|,/).map((item) => item.trim()).filter(Boolean).map((item) => {
    const [name, desc = "MCP 工具能力"] = item.split(/\s*[-:：]\s*/);
    return { name, desc, protocol: "stdio/http" };
  });
  return parsed.length ? parsed : [
    { name: "register_account", desc: "注册新账号并返回账号ID，自动写入IAM", protocol: "stdio/http" },
    { name: "authenticate_user", desc: "用户名密码认证，返回会话Token", protocol: "stdio/http" },
    { name: "verify_mfa", desc: "多因子验证，支持TOTP/短信/邮箱", protocol: "http" },
    { name: "get_profile", desc: "获取账号完整信息（含角色/标签）", protocol: "stdio/http" },
  ];
}

function renderApiSpecPreview(config) {
  const endpoints = Array.isArray(config.endpoints)
    ? config.endpoints
    : parseApiEndpointLines(config.endpoints);
  return `
    <div class="api-spec-preview">
      <div class="api-endpoint-list">
        ${endpoints.map((endpoint) => `
          <article class="api-endpoint-item">
            <span class="api-method ${endpoint.method.toLowerCase()}">${endpoint.method}</span>
            <div>
              <strong>${escapeHtml(endpoint.path)}</strong>
              <span>${escapeHtml(endpoint.summary || "未命名接口")}</span>
            </div>
            <label class="api-check"><input type="checkbox" checked disabled />开放</label>
          </article>
        `).join("") || `<div class="api-empty-preview compact"><strong>未识别到接口</strong><span>请确认 OpenAPI paths 内容是否完整。</span></div>`}
      </div>
    </div>
  `;
}

function parseApiEndpointLines(value) {
  return String(value || "").split("\n").map((line) => {
    const match = line.match(/^([A-Z]+)\s+([^\s]+)(?:\s+-\s+(.+))?$/);
    return match ? { method: match[1], path: match[2], summary: match[3] || "" } : null;
  }).filter(Boolean);
}

function renderServiceConfigCard(method, config, files) {
  const rows = Object.entries(config);
  return `
    <section class="service-config-card">
      <div class="service-config-head">
        <div><strong>${method}</strong><span>${serviceMethodDesc(method)}</span></div>
        <span class="tag ${files.length ? "green" : "gray"}">${files.length ? "已上传" : "待上传"}</span>
      </div>
      ${renderServiceMethodAttachment(method, files)}
      <div class="service-config-body">
        ${rows.map(([key, value]) => renderServiceConfigField(method, key, value)).join("")}
      </div>
    </section>
  `;
}

function renderServiceConfigField(method, key, value) {
  const full = method !== "API" && ["endpoints", "requestExample", "responseExample", "errorCodes", "args"].includes(key);
  if (method === "API" && key === "auth") {
    const options = ["平台统一鉴权", "API Key", "AK/SK", "OAuth2", "Bearer Token", "无鉴权"];
    return `
      <label>
        <span>${serviceConfigLabel(key)}</span>
        <select class="input" data-service-config="${method}" data-service-config-key="${key}">
          ${options.map((option) => `<option value="${escapeAttr(option)}" ${value === option ? "selected" : ""}>${option}</option>`).join("")}
        </select>
      </label>
    `;
  }
  if (full) {
    return `
      <label class="full">
        <span>${serviceConfigLabel(key)}</span>
        <textarea class="textarea" data-service-config="${method}" data-service-config-key="${key}" placeholder="${escapeAttr(serviceConfigPlaceholder(key))}">${escapeHtml(value)}</textarea>
      </label>
    `;
  }
  return `
    <label>
      <span>${serviceConfigLabel(key)}</span>
      <input class="input" data-service-config="${method}" data-service-config-key="${key}" value="${escapeAttr(value)}" placeholder="${escapeAttr(serviceConfigPlaceholder(key))}" />
    </label>
  `;
}

function renderSkillServiceConfigCard(wizard) {
  const form = wizard.form;
  const newCount = (form.skillDrafts || []).filter((draft) => draft.resourcePackage).length;
  const linkedCount = (form.linkedSkillIds || []).length;
  const configuredCount = form.skillMode === "new" ? newCount : linkedCount;
  return `
    <section class="service-config-card">
      <div class="service-config-head">
        <div><strong>Skill</strong><span>新建一个或多个企业 Skill，或关联当前租户下我创建的多个企业 Skill</span></div>
        <span class="tag ${configuredCount ? "green" : "gray"}">${configuredCount ? `${configuredCount} 个` : "待配置"}</span>
      </div>
      <div class="skill-mode-tabs segmented">
        <button class="${form.skillMode === "new" ? "active" : ""}" data-skill-service-mode="new">新建企业 Skill</button>
        <button class="${form.skillMode === "link" ? "active" : ""}" data-skill-service-mode="link">选择已有企业 Skill</button>
      </div>
      ${form.skillMode === "new" ? renderAbilitySkillDraftList(form.skillDrafts) : renderAbilitySkillPicker(form.linkedSkillIds)}
    </section>
  `;
}

function renderAbilitySkillDraftList(drafts) {
  const normalized = drafts?.length ? drafts : [createAbilitySkillDraft()];
  return `
    <div class="skill-draft-list">
      ${normalized.map((draft, index) => renderAbilitySkillDraftForm(draft, index, normalized.length)).join("")}
      <div class="skill-draft-actions">
        <button class="btn" data-add-skill-draft>新增 Skill</button>
      </div>
    </div>
  `;
}

function renderAbilitySkillDraftForm(draft, index = 0, total = 1) {
  const hasPackage = Boolean(draft.resourcePackage);
  return `
    <div class="skill-draft-card">
      <div class="skill-draft-head">
        <strong>企业 Skill ${index + 1}</strong>
        ${total > 1 ? `<button class="link-btn" data-remove-skill-draft="${index}">移除</button>` : ""}
      </div>
      <label class="method-upload ${hasPackage ? "uploaded" : ""}">
        <input type="file" multiple accept=".zip,.md,.txt,.doc,.docx,.pdf,.xlsx,.csv" data-skill-draft-file="${index}" />
        ${hasPackage ? renderUploadedAttachmentRows([draft.resourcePackage]) : `
          <strong>上传企业 Skill 资源包</strong>
          <span>与 Skill 市场创建 Skill 一致，上传后生成名称、介绍、标签，版本默认 v1.0.0。</span>
        `}
      </label>
      ${hasPackage ? `
        <div class="service-config-body skill-draft-form">
          <label><span>名称</span><input class="input" data-skill-draft-index="${index}" data-skill-draft-field="name" value="${escapeAttr(draft.name)}" placeholder="例如：费用报销政策 Skill" /></label>
          <label><span>版本</span><input class="input" data-skill-draft-index="${index}" data-skill-draft-field="version" value="${escapeAttr(draft.version)}" placeholder="v1.0.0" /></label>
          <label><span>所属组织</span><input class="input" value="${TENANT}" disabled /></label>
          <label><span>标签</span><input class="input" data-skill-draft-index="${index}" data-skill-draft-field="tags" value="${escapeAttr(draft.tags)}" placeholder="多个标签用逗号分隔" /></label>
          <label class="full"><span>介绍</span><textarea class="textarea" data-skill-draft-index="${index}" data-skill-draft-field="intro" placeholder="说明 Skill 的目标、适用场景和边界">${escapeHtml(draft.intro)}</textarea></label>
        </div>
      ` : ""}
    </div>
  `;
}

function renderAbilitySkillPicker(linkedSkillIds) {
  const selected = new Set(linkedSkillIds || []);
  const selectedByOthers = new Set(state.abilities
    .filter((ability) => ability.id !== state.abilityWizard?.sourceAbilityId)
    .flatMap((ability) => ability.linkedSkillIds || (ability.linkedSkillId ? [ability.linkedSkillId] : [])));
  const skills = state.skills.filter((skill) => skill.type === "enterprise" && skill.org === TENANT && skill.owner === CURRENT_USER.name);
  return `
    <div class="skill-picker-list">
      ${skills.map((skill) => {
        const disabled = selectedByOthers.has(skill.id);
        return `
          <label class="skill-picker-item ${selected.has(skill.id) ? "active" : ""} ${disabled ? "disabled" : ""}">
            <input type="checkbox" data-linked-skill="${skill.id}" ${selected.has(skill.id) ? "checked" : ""} ${disabled ? "disabled" : ""} />
            <span><strong>${skill.name}</strong><em>v${skill.version} · ${skill.status} · ${skill.updatedAt}</em></span>
            ${disabled ? `<small>已被其他能力关联</small>` : ""}
          </label>
        `;
      }).join("") || `<div class="muted" style="padding:14px;">当前租户下暂无我创建的企业 Skill。</div>`}
    </div>
  `;
}

function renderServiceMethodAttachment(method, files) {
  const normalizedFiles = Array.isArray(files) ? files : [];
  const config = {
    API: {
      accept: ".yaml,.yml,.json",
      title: "上传 OpenAPI / Swagger 文件",
      desc: "支持 yaml、yml、json，上传后自动解析接口地址、路径和鉴权方式。",
    },
    MCP: {
      accept: ".json,.yaml,.yml,.md",
      title: "上传 MCP Server 配置",
      desc: "支持 server.json、mcp.yaml 或工具说明文档，自动识别 tools、resources 和 prompts。",
    },
    Skill: {
      accept: ".zip,.md",
      title: "上传 Skill 包或 SKILL.md",
      desc: "支持完整 Skill 资源包或单个 SKILL.md，自动识别名称、版本和资源目录。",
    },
    CLI: {
      accept: ".tgz,.zip,.tar.gz",
      title: "上传 CLI 包",
      desc: "按压缩包格式上传，系统自动识别入口命令、运行环境和参数说明。",
    },
  }[method] || { accept: "*", title: "上传服务材料", desc: "上传后自动识别配置。" };
  return `
    <div class="method-attachment">
      <label class="method-upload ${normalizedFiles.length ? "uploaded" : ""}">
        <input type="file" multiple accept="${config.accept}" data-ability-service-file="${method}" />
        ${normalizedFiles.length ? renderUploadedAttachmentRows(normalizedFiles) : `
          <strong>${config.title}</strong>
          <span>${config.desc}</span>
        `}
      </label>
    </div>
  `;
}

function renderEnterpriseSkillLinkedAbilityField(wizard) {
  const abilities = getManagedAbilityOptions();
  return `
    <label class="form-item">
      <span class="form-label">关联能力</span>
      <select class="input" data-field="linkedAbilityId">
        <option value="">暂不关联能力</option>
        ${abilities.map((ability) => `<option value="${escapeAttr(ability.id)}" ${wizard.form.linkedAbilityId === ability.id ? "selected" : ""}>${escapeHtml(ability.name)} · ${escapeHtml(ability.sourceApp)}</option>`).join("")}
      </select>
    </label>
  `;
}

function getManagedAbilityOptions() {
  return state.abilities.filter((ability) => isManagedByCurrentUser(ability));
}

function resolveSkillLinkedAbilityId(skill) {
  if (skill.linkedAbilityId) return skill.linkedAbilityId;
  if (!skill.linkedAbilityName) return "";
  return state.abilities.find((ability) => ability.name === skill.linkedAbilityName)?.id || "";
}

function renderSubscriptionDrawer() {
  const draft = state.subscriptionDraft;
  const asset = resolveSubscriptionAsset(draft);
  if (!draft || !asset) return renderMissingModal();
  const appOptions = getManagedAppOptions();
  const selectedAppIds = getSubscriptionSelectedAppIds(draft);
  const selectedApps = appOptions.filter((app) => selectedAppIds.includes(app.id));
  const methodLabel = getSubscriptionMethodLabel(draft, asset);
  const keyMap = draft.keys || {};
  const resourceLabel = draft.type === "ability" ? `${methodLabel} 资源包` : "企业 Skill 资源包";
  const success = draft.status === "success";
  return `
    <div class="drawer-backdrop open subscription-backdrop">
      <aside class="drawer subscription-drawer" aria-label="应用订阅">
        <div class="drawer-head subscription-head">
          <div>
            <h2 class="modal-title">为应用订阅</h2>
            <p>${escapeHtml(asset.name)} · ${escapeHtml(methodLabel)}</p>
          </div>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="drawer-body subscription-body">
          ${success ? `
            <section class="subscription-success-card">
              <div class="subscription-success-icon">✓</div>
              <div>
                <strong>订阅成功</strong>
                <p>${escapeHtml(resourceLabel)} 已开始下载。</p>
                <div class="subscription-success-key">
                  <span>应用调用凭证</span>
                  ${selectedApps.map((app) => `
                    <div class="subscription-key-row">
                      <strong>${escapeHtml(app.name)}</strong>
                      <code>${escapeHtml(keyMap[app.id] || "")}</code>
                      <button class="btn" data-copy-text="${escapeAttr(keyMap[app.id] || "")}">复制</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            </section>
          ` : `
          <div class="subscription-subject-tip">订阅以"应用"为主体（非个人用户），订阅成功后会获得本能力的调用凭证。</div>
          <section class="subscription-section">
            <div class="subscription-section-head">
              <h3>我管理的应用</h3>
              <span>可多选</span>
            </div>
            <div class="subscription-app-list">
              ${appOptions.map((app, index) => {
                const active = selectedAppIds.includes(app.id);
                const display = getManagedAppDisplay(app, index, asset, draft);
                return `
                <label class="subscription-app-option ${active ? "active" : ""} ${display.currentSubscribed ? "disabled" : ""}">
                  <input type="checkbox" value="${escapeAttr(app.id)}" data-subscription-app ${active ? "checked" : ""} ${display.currentSubscribed ? "disabled" : ""} />
                  <span class="subscription-app-mark ${display.iconClass}">${display.icon}</span>
                  <span class="subscription-app-text">
                    <strong>${escapeHtml(app.name)}</strong>
                    <em>${escapeHtml(display.meta)}</em>
                    <small class="${display.currentSubscribed ? "subscribed-current" : ""}">${display.subscriptionText}</small>
                  </span>
                  <span class="subscription-check" aria-hidden="true"></span>
                </label>
              `; }).join("")}
            </div>
          </section>
          `}
        </div>
        <div class="drawer-foot subscription-foot">
          <button class="btn" data-close>${success ? "关 闭" : "取 消"}</button>
          ${success ? "" : `<button class="btn btn-primary" data-confirm-subscription>确定订阅</button>`}
        </div>
      </aside>
    </div>
  `;
}

function renderUploadedAttachmentRows(files) {
  return `
    <div class="method-uploaded-files">
      ${files.map((file) => `
        <span class="method-uploaded-file">
          <span class="method-uploaded-name">${escapeHtml(file.name)}${file.size ? ` · ${escapeHtml(file.size)}` : ""}</span>
          <span class="method-uploaded-action">重新上传</span>
        </span>
      `).join("")}
    </div>
  `;
}

function serviceConfigLabel(key) {
  const map = {
    baseUrl: "Base URL",
    auth: "鉴权方式",
    specFile: "OpenAPI 文件",
    endpoints: "开放接口",
    timeout: "请求超时",
    rateLimit: "限流策略",
    requestExample: "请求示例",
    responseExample: "响应示例",
    errorCodes: "错误码说明",
    serverUrl: "Server 地址",
    tools: "工具列表",
    command: "入口命令",
    runtime: "运行环境",
    args: "参数说明",
    skillName: "Skill 名称",
    version: "版本",
    packageFile: "资源包",
  };
  return map[key] || key;
}

function serviceConfigPlaceholder(key) {
  const map = {
    baseUrl: "例如：https://api.example.com/v1",
    auth: "选择鉴权方式",
    specFile: "上传 OpenAPI / Swagger 文件后生成",
    endpoints: "每行一个接口，例如：POST /contract/extract - 合同要素识别",
    timeout: "例如：30s",
    rateLimit: "例如：100 QPS / 租户",
    requestExample: "上传 OpenAPI 后生成，可手动补充业务样例",
    responseExample: "上传 OpenAPI 后生成，可手动补充业务样例",
    errorCodes: "例如：400 参数错误；401 未授权；429 超出限流",
    serverUrl: "上传 MCP 配置后生成",
    tools: "上传后识别工具列表",
    command: "上传 CLI 包后生成入口命令",
    runtime: "上传后识别运行环境",
    args: "例如：--input <file> --format json",
    packageFile: "上传资源包后生成",
  };
  return map[key] || "上传附件后生成，支持修改";
}

function renderAbilityDocsStep(wizard) {
  const docs = wizard.form.docs;
  return `
    <div class="doc-mode-tabs segmented">
      ${[["markdown", "在线 MD"], ["file", "上传文件"], ["link", "链接"]].map(([key, label]) => `<button class="${docs.mode === key ? "active" : ""}" data-doc-mode="${key}">${label}</button>`).join("")}
    </div>
    ${docs.mode === "markdown" ? `<label class="form-item full"><span class="form-label">使用文档</span><textarea class="textarea markdown-textarea" data-ability-doc="markdown" placeholder="# 使用说明&#10;&#10;## 适用场景&#10;## 接入步骤&#10;## 输入输出">${escapeHtml(docs.markdown || buildDefaultAbilityDoc(wizard.form))}</textarea></label>` : ""}
    ${docs.mode === "file" ? `<div class="form-item full"><span class="form-label">文档文件</span><label class="upload-drop"><input type="file" accept=".md,.doc,.docx,.pdf,.html" data-ability-doc-file /><strong>${docs.file || "上传使用文档"}</strong><span>上传后自动识别标题、版本和接入章节</span></label></div>` : ""}
    ${docs.mode === "link" ? `<label class="form-item full"><span class="form-label">文档链接</span><input class="input" data-ability-doc="link" value="${escapeAttr(docs.link)}" placeholder="https://docs.example.com/ability" /></label>` : ""}
  `;
}

function renderAbilityFinishStep(wizard) {
  const isEdit = Boolean(wizard.sourceAbilityId);
  return `
    <div class="finish-card">
      <div class="finish-icon">✓</div>
      <strong>${isEdit ? "保存成功" : "创建成功"}</strong>
      <p>${isEdit ? "能力信息已更新，可回到我的能力继续管理服务内容和上架状态。" : "能力已保存到我的能力，当前状态为未上架，可继续申请上架并由产业管理员审核。"}</p>
      <span class="muted">${escapeHtml(wizard.form.name)} · v${escapeHtml(wizard.form.version)} · ${wizard.form.serviceMethods.join(" / ")}</span>
    </div>
  `;
}

function buildDefaultServiceConfigs(methods, abilityName) {
  const safeName = String(abilityName || "ability").toLowerCase().replace(/\s+/g, "-");
  const map = {
    API: {
      specFile: "openapi.yaml",
      baseUrl: `https://api.example.com/${safeName}`,
      auth: "平台统一鉴权",
      endpoints: `POST /${safeName}/execute - 执行能力\nGET /${safeName}/{id}/result - 查询结果`,
      timeout: "30s",
      rateLimit: "100 QPS / 租户",
      requestExample: `{\n  "input": "示例输入"\n}`,
      responseExample: `{\n  "code": "0",\n  "data": {}\n}`,
      errorCodes: "400 参数错误\n401 未授权\n429 超出限流\n500 服务异常",
    },
    MCP: { serverUrl: `mcp://${safeName}`, tools: "query,create,update", auth: "租户令牌" },
    CLI: { command: `${safeName} --help`, runtime: "Node.js / Python / Shell", args: "--input <file> --format json", packageFile: "cli-package.zip" },
    Skill: { skillName: `${abilityName || "能力"} Skill`, version: "1.0.0", packageFile: "skill-package.zip" },
  };
  return methods.reduce((configs, method) => ({ ...configs, [method]: buildServiceConfig(method, map[method] || { config: "默认配置" }) }), {});
}

function buildEmptyServiceConfigs(methods) {
  return methods.reduce((configs, method) => ({ ...configs, [method]: buildServiceConfig(method) }), {});
}

function serviceConfigTemplate(method) {
  return {
    API: { specFile: "", baseUrl: "", auth: "平台统一鉴权", endpoints: "", timeout: "", rateLimit: "", requestExample: "", responseExample: "", errorCodes: "" },
    MCP: { serverUrl: "", tools: "", auth: "" },
    CLI: { command: "", runtime: "", args: "", packageFile: "" },
    Skill: {},
  }[method] || { config: "" };
}

function buildServiceConfig(method, config = {}) {
  return {
    ...serviceConfigTemplate(method),
    ...normalizeServiceConfig(method, config),
  };
}

function normalizeServiceConfig(method, config = {}) {
  if (method !== "API") return config || {};
  const { endpoint, ...rest } = config || {};
  return {
    ...rest,
    baseUrl: rest.baseUrl || endpoint || "",
  };
}

function createAbilitySkillDraft(source) {
  const name = source?.name ? `${source.name} Skill` : "";
  const tags = Array.isArray(source?.tags) ? source.tags.join("，") : source?.tags || "";
  return {
    name,
    version: "v1.0.0",
    tags,
    intro: source?.intro || "",
    skillMd: name ? `# ${name}\n\n## Skill 目标\n${source?.intro || ""}\n\n## 输入要求\n\n## 执行步骤\n\n## 输出格式\n\n## 边界\n` : "",
    resourcePackage: null,
    resources: [],
  };
}

function buildDefaultAbilityDoc(form) {
  return `# ${form.name || "新建能力"}\n\n## 适用场景\n${form.intro || "说明能力适用的业务场景。"}\n\n## 服务方式\n${form.serviceMethods.map((method) => `- ${method}`).join("\n")}\n\n## 接入步骤\n1. 提交能力订阅或调用申请。\n2. 获取租户授权与鉴权凭证。\n3. 按服务配置完成联调。\n\n## 使用边界\n涉及审批、合规或对外输出时需按业务制度复核。`;
}

function renderAuthModal(skillId) {
  const skill = state.skills.find((s) => s.id === skillId);
  const shareLink = buildShareLink(skillId);
  return `
    <div class="modal-backdrop open">
      <div class="modal sm">
        <div class="modal-head">
          <h2 class="modal-title">分享个人 Skill</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <span class="form-label">${skill.name}</span>
            <p class="muted" style="margin:0;">复制分享链接发送给同事。对方打开链接后可查看 Skill 使用责任声明，确认后订阅到“我的订阅”。</p>
          </div>
          <div class="share-link-box">
            <input class="input" value="${escapeAttr(shareLink)}" readonly data-share-link />
            <button class="btn btn-primary" data-copy-share="${skillId}">复 制</button>
          </div>
          <div class="auth-scope-current"><strong>当前订阅</strong><span>${skill.authCount || 0} 人通过分享链接订阅，订阅人通过链接自行确认责任声明。</span></div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-primary" data-close>完 成</button>
        </div>
      </div>
    </div>
  `;
}

function buildShareLink(skillId) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("shareSkill", skillId);
  return url.toString();
}

function renderOwnerTransferModal(skillId) {
  const skill = state.skills.find((s) => s.id === skillId);
  return `
    <div class="modal-backdrop open">
      <div class="modal sm">
        <div class="modal-head">
          <h2 class="modal-title">转移企业 Skill</h2>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <span class="form-label">${skill.name}</span>
            <p class="muted" style="margin:0;">仅可转移给当前组织 ${TENANT} 下的其他员工。</p>
          </div>
          <label class="form-item" style="margin-top:16px;">
            <span class="form-label">接收人</span>
            <input class="input" placeholder="例如：丛一、陈晓辉、王岚" data-transfer-user />
          </label>
        </div>
        <div class="modal-foot">
          <button class="btn" data-close>取 消</button>
          <button class="btn btn-primary" data-confirm-owner-transfer="${skillId}">转 移</button>
        </div>
      </div>
    </div>
  `;
}

function validateWizard() {
  const form = state.wizard.form;
  const missing = [];
  ["name", "version", "intro", "tags"].forEach((key) => {
    if (!String(form[key] || "").trim()) missing.push(key);
  });
  if (!form.resourcePackage) missing.push("resourcePackage");
  if (!form.statement) {
    showToast("请先确认责任声明");
    return false;
  }
  if (missing.length) {
    showToast("请完整填写必填信息");
    return false;
  }
  return true;
}

function validateAbilityStep() {
  const wizard = state.abilityWizard;
  if (!wizard) return false;
  const form = wizard.form;
  if (wizard.step === 1) {
    const required = ["name", "version", "sourceApp", "category", "domain", "serviceScope", "intro", "tags"];
    if (required.some((key) => !String(form[key] || "").trim())) {
      showToast("请完整填写基础信息");
      return false;
    }
    if (String(form.intro || "").length > 200) {
      showToast("描述需控制在200字以内");
      return false;
    }
    if (form.serviceScope === "部分租户" && !form.scopeTenants.length) {
      showToast("请选择至少一个服务租户");
      return false;
    }
  }
  if (wizard.step === 2 && !form.serviceMethods.length) {
    showToast("请选择至少一种服务方式");
    return false;
  }
  if (wizard.step === 3 && form.serviceMethods.includes("Skill") && form.skillMode === "link" && !form.linkedSkillIds.length) {
    showToast("请选择至少一个要关联的企业 Skill，或切换为新建企业 Skill");
    return false;
  }
  return true;
}

function submitAbility() {
  const wizard = state.abilityWizard;
  if (!wizard) return;
  const form = wizard.form;
  const source = wizard.sourceAbilityId ? state.abilities.find((ability) => ability.id === wizard.sourceAbilityId) : null;
  const now = new Date().toISOString().slice(0, 10);
  const tags = form.tags.split(/[，,]/).map((tag) => tag.trim()).filter(Boolean);
  const abilityId = source ? source.id : `a-${Date.now()}`;
  const linkedSkillIds = resolveAbilitySkills(form, source, now, abilityId);
  if (linkedSkillIds === false) return;
  const next = normalizeAbility({
    id: abilityId,
    name: form.name.trim(),
    type: form.category === "技术通用能力" ? "platform" : "business",
    version: form.version.trim(),
    intro: form.intro.trim(),
    tags,
    category: form.category,
    domain: form.domain,
    provider: form.sourceApp,
    sourceApp: form.sourceApp,
    tenant: TENANT,
    owner: CURRENT_USER.name,
    serviceScope: form.serviceScope,
    scopeTenants: form.serviceScope === "全集团" ? TENANT_OPTIONS : form.serviceScope === "当前租户" ? [TENANT] : form.scopeTenants,
    serviceMethods: form.serviceMethods,
    serviceConfigs: form.serviceConfigs,
    serviceFiles: form.serviceFiles,
    overview: form.overview,
    skillMode: form.skillMode,
    linkedSkillId: linkedSkillIds[0] || "",
    linkedSkillIds,
    skillDraft: form.skillDraft,
    skillDrafts: form.skillDrafts,
    docs: {
      ...form.docs,
      markdown: form.docs.mode === "markdown" ? (form.docs.markdown || buildDefaultAbilityDoc(form)) : form.docs.markdown,
    },
    status: source ? source.status : "未上架",
    calls: source ? source.calls : 0,
    updatedAt: now,
    publishedAt: source ? source.publishedAt : "",
  });
  if (source) {
    state.abilities = state.abilities.map((ability) => (ability.id === source.id ? next : ability));
  } else {
    state.abilities = [next, ...state.abilities];
  }
  state.abilityWizard.createdAbilityId = next.id;
  state.abilityWizard.step = 5;
  saveAbilities();
  render();
}

function resolveAbilitySkills(form, source, now, abilityId = source?.id || "") {
  if (!form.serviceMethods.includes("Skill")) return [];
  if (form.skillMode === "link") {
    if (!form.linkedSkillIds.length) {
      showToast("请选择至少一个要关联的企业 Skill");
      return false;
    }
    const used = state.abilities.some((ability) => {
      if (ability.id === source?.id) return false;
      const ids = ability.linkedSkillIds || (ability.linkedSkillId ? [ability.linkedSkillId] : []);
      return ids.some((id) => form.linkedSkillIds.includes(id));
    });
    if (used) {
      showToast("所选企业 Skill 中存在已被其他能力关联的项");
      return false;
    }
    updateAbilitySkillConfigSummary(form, form.linkedSkillIds.map((id) => state.skills.find((skill) => skill.id === id)).filter(Boolean));
    return form.linkedSkillIds;
  }
  const drafts = (form.skillDrafts || []).map((draft) => ensureAbilitySkillDraftFromAttachment(form, draft));
  const validDrafts = drafts.filter((draft) => draft.resourcePackage);
  if (!validDrafts.length) {
    showToast("请至少上传一个 Skill 包或 SKILL.md");
    return false;
  }
  const existingIds = source?.linkedSkillIds || (source?.linkedSkillId ? [source.linkedSkillId] : []);
  const nextSkills = validDrafts.map((draft, index) => {
    const skillId = draft.id || existingIds[index] || `s-enterprise-${Date.now()}-${index}`;
    const skillTags = draft.tags.split(/[，,]/).map((tag) => tag.trim()).filter(Boolean);
    return {
      id: skillId,
      name: draft.name.trim(),
      type: "enterprise",
      version: draft.version.trim(),
      intro: draft.intro.trim(),
      tags: skillTags,
      category: skillTags[0] || form.domain || "其他",
      org: TENANT,
      owner: CURRENT_USER.name,
      manager: CURRENT_USER.name,
      status: "未上架",
      subscribed: false,
      subscribedVersion: "",
      subscriptions: 0,
      calls: 0,
      updatedAt: now,
      publishedAt: "",
      skillMd: draft.skillMd,
      resources: draft.resources || [],
      resourcePackage: draft.resourcePackage,
      linkedAbilityId: abilityId,
      linkedAbilityName: form.name,
      versions: [{ version: draft.version.trim(), date: now, status: "未上架", note: "随能力创建生成的企业 Skill" }],
    };
  });
  nextSkills.forEach((nextSkill) => {
    state.skills = state.skills.some((skill) => skill.id === nextSkill.id)
      ? state.skills.map((skill) => (skill.id === nextSkill.id ? { ...skill, ...nextSkill } : skill))
      : [nextSkill, ...state.skills];
  });
  saveSkills();
  updateAbilitySkillConfigSummary(form, nextSkills);
  form.linkedSkillIds = nextSkills.map((skill) => skill.id);
  form.linkedSkillId = form.linkedSkillIds[0] || "";
  form.skillDrafts = drafts;
  form.skillDraft = drafts[0] || createAbilitySkillDraft();
  return form.linkedSkillIds;
}

function updateAbilitySkillConfigSummary(form, skills) {
  form.serviceConfigs.Skill = {
    skillName: skills.map((skill) => skill.name).join("、"),
    version: skills.map((skill) => skill.version).join("、"),
    packageFile: skills.map((skill) => skill.resourcePackage?.name || getResourcePackageName(skill)).join("、"),
  };
}

function ensureAbilitySkillDraftFromAttachment(form, value) {
  const draft = value || form.skillDraft || createAbilitySkillDraft();
  const files = draft.resources?.length ? draft.resources : form.serviceFiles?.Skill || [];
  const packageName = draft.resourcePackage?.name || files[0]?.name || form.serviceConfigs?.Skill?.packageFile || "";
  const baseName = packageName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  if (!draft.resourcePackage && files[0]) draft.resourcePackage = files[0];
  if (!draft.resources?.length && files.length) draft.resources = files;
  if (!draft.name && (baseName || form.name)) draft.name = `${baseName || form.name} Skill`;
  if (!draft.version) draft.version = "v1.0.0";
  if (!draft.tags) draft.tags = form.tags || "Skill";
  if (!draft.intro) draft.intro = form.intro || `根据资源包“${baseName || packageName}”自动生成的企业 Skill。`;
  if (!draft.skillMd) {
    draft.skillMd = `# ${draft.name || "企业 Skill"}\n\n## Skill 目标\n${draft.intro || ""}\n\n## 输入要求\n业务材料、场景目标和期望输出。\n\n## 执行步骤\n1. 识别输入材料中的关键场景。\n2. 按资源包中的规则和模板生成结果。\n3. 对缺失信息标记待确认。\n\n## 输出格式\n结论摘要、结构化明细、风险提示、后续动作。\n\n## 边界\n关键业务结论需人工复核。`;
  }
  return draft;
}

function runScan() {
  const form = state.wizard.form;
  const text = [form.name, form.intro, form.tags, form.skillMd, form.resources.map((r) => r.name).join(" "), form.resourcePackage?.name].join(" ").toLowerCase();
  const issues = [];
  ["password", "secret", "token", "apikey", "api key", "私钥", "密钥", "涉密"].forEach((word) => {
    if (text.includes(word.toLowerCase())) issues.push(`发现疑似敏感词或凭证：${word}`);
  });
  form.resources.forEach((file) => {
    if (/\.(exe|bat|cmd|ps1|sh)$/i.test(file.name)) issues.push(`附件类型存在风险：${file.name}`);
  });
  if (form.resourcePackage && /\.(exe|bat|cmd|ps1|sh)$/i.test(form.resourcePackage.name)) issues.push(`资源包类型存在风险：${form.resourcePackage.name}`);
  state.wizard.scan = issues.length ? { ok: false, issues } : { ok: true, issues: [] };
  if (state.wizard.scan.ok) {
    autofillWizardFromPackage();
    state.wizard.step = 3;
  } else {
    state.wizard.step = 1;
  }
  render();
}

function autofillWizardFromPackage() {
  const wizard = state.wizard;
  if (!wizard) return;
  const form = wizard.form;
  const packageName = form.resourcePackage?.name || "";
  const baseName = packageName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  const detectedTags = inferTagsFromText([baseName, packageName, form.skillMd].join(" "));
  const skillName = form.name.trim() || `${baseName || typeLabel(wizard.type).replace(" Skill", "")} Skill`;
  form.name = skillName;
  form.tags = form.tags.trim() || detectedTags.join("，");
  form.intro = form.intro.trim() || `根据资源包“${baseName || packageName}”自动生成的 Skill，沉淀可复用的业务规则、操作步骤和输出要求。`;
  form.skillMd = form.skillMd.trim() || `# ${skillName}\n\n## Skill 目标\n${form.intro}\n\n## 输入要求\n业务材料、场景目标、适用规则和期望输出。\n\n## 执行步骤\n1. 识别输入材料中的关键场景和约束条件。\n2. 按资源包中的规则、模板和示例生成结果。\n3. 对缺失信息和不确定内容标记待确认。\n\n## 输出格式\n结论摘要、结构化明细、风险提示、后续动作。\n\n## 边界\n不得编造依据；涉及合规、安全或审批结论时提示人工复核。`;
}

function inferTagsFromText(text) {
  const source = String(text || "").toLowerCase();
  const rules = [
    ["合同", "法务"],
    ["legal", "法务"],
    ["采购", "采购"],
    ["供应商", "采购"],
    ["hr", "HR"],
    ["人资", "HR"],
    ["发票", "财税"],
    ["报销", "财税"],
    ["培训", "培训"],
    ["考试", "培训"],
    ["安全", "安全"],
    ["会议", "办公"],
    ["周报", "办公"],
    ["质量", "质量"],
    ["服务", "服务"],
  ];
  const tags = [];
  rules.forEach(([keyword, tag]) => {
    if (source.includes(keyword.toLowerCase()) && !tags.includes(tag)) tags.push(tag);
  });
  tags.push("规则包");
  return tags.slice(0, 3);
}

function submitSkill() {
  const wizard = state.wizard;
  const form = wizard.form;
  const now = new Date().toISOString().slice(0, 10);
  const tags = form.tags.split(/[，,]/).map((tag) => tag.trim()).filter(Boolean);
  const source = wizard.sourceSkillId ? state.skills.find((s) => s.id === wizard.sourceSkillId) : null;
  const linkedAbility = wizard.type === "enterprise" ? state.abilities.find((ability) => ability.id === form.linkedAbilityId) : null;
  const status = wizard.type === "personal" ? "可用" : wizard.type === "enterprise" ? "未上架" : "已下架";
  const next = {
    id: source ? source.id : `s-${wizard.type}-${Date.now()}`,
    name: form.name.trim(),
    type: wizard.type,
    version: form.version.trim(),
    intro: form.intro.trim(),
    tags,
    category: tags[0] || "其他",
    org: source ? source.org : form.org,
    owner: source ? source.owner : CURRENT_USER.name,
    manager: source ? source.manager : undefined,
    transferredTo: source ? source.transferredTo : undefined,
    status,
    subscribed: source ? source.subscribed : false,
    subscribedVersion: source ? source.subscribedVersion || (source.subscribed ? source.version : "") : "",
    subscriptions: source ? source.subscriptions : 0,
    downloadRecords: source ? source.downloadRecords || [] : [],
    calls: source ? source.calls : 0,
    authCount: source ? source.authCount || 0 : 0,
    updatedAt: now,
    publishedAt: source ? source.publishedAt : "",
    skillMd: form.skillMd,
    resources: form.resources,
    resourcePackage: form.resourcePackage,
    linkedAbilityId: wizard.type === "enterprise" ? linkedAbility?.id || "" : source?.linkedAbilityId,
    linkedAbilityName: wizard.type === "enterprise" ? linkedAbility?.name || "" : source?.linkedAbilityName,
    versions: [
      { version: form.version.trim(), date: now, status: wizard.type === "personal" ? "当前版本" : "未上架", note: source ? "基于旧版本更新，重新上架后覆盖旧版本" : "首次创建" },
      ...(source ? source.versions : []),
    ],
  };
  if (source) {
    state.skills = state.skills.map((skill) => (skill.id === source.id ? next : skill));
  } else {
    state.skills = [next, ...state.skills];
  }
  state.wizard.createdSkillId = next.id;
  state.wizard.step = 4;
  saveSkills();
  render();
}

function escapeHtml(value) {
  return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function bindEvents() {
  document.querySelectorAll("[data-route]").forEach((el) => {
    el.addEventListener("click", () => setState({ route: el.dataset.route, detailSkillId: null, detailAbilityId: null, detailAbilityAppId: "" }));
  });
  document.querySelectorAll("[data-workbench]").forEach((el) => {
    el.addEventListener("click", () => {
      const tab = el.dataset.workbench;
      const nextState = { route: "workbench", workbenchTab: normalizeWorkbenchTab(tab), detailAbilityTab: "overview" };
      if (tab === "personal" || tab === "enterprise") nextState.assetSkillTab = tab;
      setState(nextState);
    });
  });
  document.querySelectorAll("[data-asset-skill-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ workbenchTab: "skills", assetSkillTab: el.dataset.assetSkillTab }));
  });
  document.querySelectorAll("[data-subscription-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ subscriptionTab: el.dataset.subscriptionTab }));
  });
  document.querySelectorAll("[data-subscription-filter]").forEach((el) => {
    el.addEventListener("click", () => setState({ subscriptionSkillType: el.dataset.subscriptionFilter }));
  });
  document.querySelectorAll("[data-operation-range]").forEach((el) => {
    el.addEventListener("click", () => setState({ operationRange: el.dataset.operationRange }));
  });
  document.querySelectorAll("[data-industry-contribution]").forEach((el) => {
    el.addEventListener("click", () => setState({ industryContributionMetric: el.dataset.industryContribution }));
  });
  document.querySelectorAll("[data-business-coverage]").forEach((el) => {
    el.addEventListener("click", () => setState({ businessCoverageMetric: el.dataset.businessCoverage }));
  });
  document.querySelectorAll("[data-operation-custom]").forEach((el) => {
    el.addEventListener("change", (event) => {
      const patch = { operationRange: "custom" };
      if (el.dataset.operationCustom === "start") patch.operationCustomStart = event.target.value;
      if (el.dataset.operationCustom === "end") patch.operationCustomEnd = event.target.value;
      setState(patch);
    });
  });
  document.querySelectorAll("[data-admin-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ adminTab: el.dataset.adminTab }));
  });
  document.querySelectorAll("[data-admin-status]").forEach((el) => {
    el.addEventListener("click", () => setState({ adminStatusFilter: el.dataset.adminStatus }));
  });
  document.querySelectorAll("[data-market-filter]").forEach((el) => {
    el.addEventListener("click", () => setState({ marketFilter: el.dataset.marketFilter }));
  });
  document.querySelectorAll("[data-ability-category-filter]").forEach((el) => {
    el.addEventListener("click", () => setState({ abilityCategoryFilter: el.dataset.abilityCategoryFilter, activeAbilityGroup: "" }));
  });
  document.querySelectorAll("[data-search]").forEach((el) => {
    el.addEventListener("input", (event) => setState({ search: event.target.value }));
  });
  document.querySelectorAll("[data-keyword]").forEach((el) => {
    el.addEventListener("click", () => setState({ search: el.dataset.keyword }));
  });
  document.querySelectorAll("[data-toggle-group]").forEach((el) => {
    el.addEventListener("click", () => {
      state.expandedGroups = {
        ...state.expandedGroups,
        [el.dataset.toggleGroup]: !state.expandedGroups[el.dataset.toggleGroup],
      };
      render();
    });
  });
  document.querySelectorAll("[data-scroll-group]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = document.getElementById(el.dataset.scrollGroup);
      if (!target) return;
      state.activeAbilityGroup = el.dataset.scrollGroup;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      document.querySelectorAll("[data-scroll-group]").forEach((button) => {
        button.classList.toggle("active", button.dataset.scrollGroup === el.dataset.scrollGroup);
      });
    });
  });
  document.querySelectorAll("[data-detail]").forEach((el) => {
    const open = () => setState({ detailSkillId: el.dataset.detail, detailTab: "resources", modal: { type: "detail", skillId: el.dataset.detail } });
    el.addEventListener("click", open);
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
  document.querySelectorAll("[data-detail-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ detailTab: el.dataset.detailTab }));
  });
  document.querySelectorAll("[data-select-file]").forEach((el) => {
    el.addEventListener("click", () => setState({ selectedFile: el.dataset.selectFile }));
  });
  document.querySelectorAll("[data-ability-detail]").forEach((el) => {
    const open = () => setState({ detailAbilityId: el.dataset.abilityDetail, detailAbilityAppId: el.dataset.appId || "", detailAbilityTab: "overview", openApiExpanded: false });
    el.addEventListener("click", open);
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
  document.querySelectorAll("[data-operation-call-detail]").forEach((el) => {
    el.addEventListener("click", () => setState({ callDetailAbilityId: el.dataset.operationCallDetail, callDrawerTab: "overview", callRecordPage: 1 }));
  });
  document.querySelectorAll("[data-operation-call-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ callDrawerTab: el.dataset.operationCallTab, callRecordPage: 1 }));
  });
  document.querySelectorAll("[data-operation-call-page]").forEach((el) => {
    el.addEventListener("click", () => {
      const direction = el.dataset.operationCallPage;
      setState({ callRecordPage: direction === "prev" ? Math.max(1, state.callRecordPage - 1) : state.callRecordPage + 1 });
    });
  });
  document.querySelectorAll("[data-close-operation-call]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (event.target !== el && !el.matches("button")) return;
      setState({ callDetailAbilityId: null, callDrawerTab: "overview", callRecordPage: 1 });
    });
  });
  document.querySelectorAll("[data-ability-detail-tab]").forEach((el) => {
    el.addEventListener("click", () => setState({ detailAbilityTab: el.dataset.abilityDetailTab, openApiExpanded: false }));
  });
  document.querySelectorAll("[data-ability-detail-tab-jump]").forEach((el) => {
    el.addEventListener("click", () => setState({ detailAbilityTab: el.dataset.abilityDetailTabJump }));
  });
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => setState({ modal: null, wizard: null, abilityWizard: null, subscriptionDraft: null }));
  });
  document.querySelectorAll("[data-open-wizard]").forEach((el) => {
    el.addEventListener("click", () => {
      const wizard = createWizard(el.dataset.openWizard);
      setState({ modal: { type: "wizard" }, wizard });
    });
  });
  document.querySelectorAll("[data-open-ability-wizard]").forEach((el) => {
    el.addEventListener("click", () => {
      const abilityWizard = createAbilityWizard();
      setState({ modal: { type: "ability-wizard" }, abilityWizard });
    });
  });
  document.querySelectorAll("[data-new-version]").forEach((el) => {
    el.addEventListener("click", () => {
      const skill = state.skills.find((s) => s.id === el.dataset.newVersion);
      const wizard = createWizard(skill.type, skill.id);
      setState({ modal: { type: "wizard" }, wizard });
    });
  });
  document.querySelectorAll("[data-field]").forEach((el) => {
    el.addEventListener("input", updateWizardField);
    el.addEventListener("change", updateWizardField);
  });
  document.querySelectorAll("[data-wizard-statement-toggle]").forEach((el) => {
    const toggle = () => {
      state.wizard.form.statement = !state.wizard.form.statement;
      renderKeepingDrawerScroll();
    };
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
  document.querySelectorAll("[data-ability-field]").forEach((el) => {
    el.addEventListener("input", updateAbilityField);
    el.addEventListener("change", updateAbilityField);
  });
  document.querySelectorAll("[data-overview-mode]").forEach((el) => {
    el.addEventListener("click", () => {
      state.abilityWizard.form.overview.mode = el.dataset.overviewMode;
      renderKeepingDrawerScroll();
    });
  });
  document.querySelectorAll("[data-ability-overview]").forEach((el) => {
    el.addEventListener("input", updateAbilityOverview);
  });
  document.querySelectorAll("[data-ability-overview-file]").forEach((el) => {
    el.addEventListener("change", readAbilityOverviewFile);
  });
  document.querySelectorAll("[data-ability-scope]").forEach((el) => {
    el.addEventListener("change", updateAbilityScope);
  });
  document.querySelectorAll("[data-service-method]").forEach((el) => {
    const toggle = () => {
      const method = el.dataset.serviceMethod;
      const selected = new Set(state.abilityWizard.form.serviceMethods);
      if (selected.has(method)) selected.delete(method);
      else selected.add(method);
      if (selected.size === 0) selected.add("API");
      state.abilityWizard.form.serviceMethods = Array.from(selected);
      state.abilityWizard.form.serviceConfigs = {
        ...buildEmptyServiceConfigs(state.abilityWizard.form.serviceMethods),
        ...state.abilityWizard.form.serviceConfigs,
      };
      Object.keys(state.abilityWizard.form.serviceConfigs).forEach((key) => {
        if (!state.abilityWizard.form.serviceMethods.includes(key)) delete state.abilityWizard.form.serviceConfigs[key];
      });
      renderKeepingDrawerScroll();
    };
    el.addEventListener("click", (event) => {
      if (event.target.tagName === "INPUT") return;
      toggle();
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    const input = el.querySelector("input[type=checkbox]");
    if (input) input.addEventListener("change", updateAbilityMethods);
  });
  document.querySelectorAll("[data-service-config]").forEach((el) => {
    el.addEventListener("input", updateServiceConfig);
    el.addEventListener("change", updateServiceConfig);
  });
  document.querySelectorAll("[data-service-meta]").forEach((el) => {
    el.addEventListener("input", updateServiceMeta);
  });
  document.querySelectorAll("[data-skill-service-mode]").forEach((el) => {
    el.addEventListener("click", () => {
      state.abilityWizard.form.skillMode = el.dataset.skillServiceMode;
      renderKeepingDrawerScroll();
    });
  });
  document.querySelectorAll("[data-linked-skill]").forEach((el) => {
    el.addEventListener("change", updateLinkedSkill);
  });
  document.querySelectorAll("[data-skill-draft-field]").forEach((el) => {
    el.addEventListener("input", updateSkillDraftField);
  });
  document.querySelectorAll("[data-add-skill-draft]").forEach((el) => {
    el.addEventListener("click", addAbilitySkillDraft);
  });
  document.querySelectorAll("[data-remove-skill-draft]").forEach((el) => {
    el.addEventListener("click", removeAbilitySkillDraft);
  });
  document.querySelectorAll("[data-doc-mode]").forEach((el) => {
    el.addEventListener("click", () => {
      state.abilityWizard.form.docs.mode = el.dataset.docMode;
      render();
    });
  });
  document.querySelectorAll("[data-ability-doc]").forEach((el) => {
    el.addEventListener("input", updateAbilityDoc);
  });
  document.querySelectorAll("[data-ability-next]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!validateAbilityStep()) return;
      state.abilityWizard.step += 1;
      render();
    });
  });
  document.querySelectorAll("[data-ability-prev]").forEach((el) => {
    el.addEventListener("click", () => {
      state.abilityWizard.step = Math.max(1, state.abilityWizard.step - 1);
      render();
    });
  });
  document.querySelectorAll("[data-save-ability-draft]").forEach((el) => {
    el.addEventListener("click", () => {
      if (state.abilityWizard) state.abilityWizard.draftSaved = true;
      showToast("草稿已保存");
    });
  });
  document.querySelectorAll("[data-submit-ability]").forEach((el) => {
    el.addEventListener("click", submitAbility);
  });
  document.querySelectorAll("[data-ability-finish-listing]").forEach((el) => {
    el.addEventListener("click", finishAbilityToListing);
  });
  document.querySelectorAll("[data-edit-ability]").forEach((el) => {
    el.addEventListener("click", () => {
      const abilityWizard = createAbilityWizard(el.dataset.editAbility);
      setState({ modal: { type: "ability-wizard" }, abilityWizard });
    });
  });
  document.querySelectorAll("[data-submit-skill]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!validateWizard()) return;
      submitSkill();
    });
  });
  document.querySelectorAll("[data-reset-upload]").forEach((el) => {
    el.addEventListener("click", resetWizardUpload);
  });
  document.querySelectorAll("[data-finish-share]").forEach((el) => {
    el.addEventListener("click", finishToShare);
  });
  document.querySelectorAll("[data-finish-listing]").forEach((el) => {
    el.addEventListener("click", finishToListing);
  });
  document.querySelectorAll("[data-download-skill]").forEach((el) => {
    el.addEventListener("click", () => downloadSkill(el.dataset.downloadSkill));
  });
  document.querySelectorAll("[data-download-version]").forEach((el) => {
    el.addEventListener("click", () => downloadSkill(el.dataset.downloadVersion, el.dataset.version));
  });
  document.querySelectorAll("[data-open-subscription]").forEach((el) => {
    el.addEventListener("click", () => openSubscriptionDrawer(el.dataset.subscriptionType, el.dataset.subscriptionId, el.dataset.method, el.dataset.version));
  });
  document.querySelectorAll("[data-download-ability-app]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      downloadAbilityForSubscribedApp(el.dataset.downloadAbilityApp, el.dataset.method, el.dataset.version, el.dataset.appId);
    });
  });
  document.querySelectorAll("[data-subscription-app]").forEach((el) => {
    el.addEventListener("change", () => updateSubscriptionApp(el.value));
  });
  document.querySelectorAll("[data-confirm-subscription]").forEach((el) => {
    el.addEventListener("click", confirmSubscription);
  });
  document.querySelectorAll("[data-auth]").forEach((el) => {
    el.addEventListener("click", () => setState({ modal: { type: "auth", skillId: el.dataset.auth } }));
  });
  document.querySelectorAll("[data-copy-share]").forEach((el) => {
    el.addEventListener("click", () => copyShareLink(el.dataset.copyShare));
  });
  document.querySelectorAll("[data-subscribe-shared]").forEach((el) => {
    el.addEventListener("click", () => subscribeSharedSkill(el.dataset.subscribeShared));
  });
  document.querySelectorAll("[data-transfer]").forEach((el) => {
    el.addEventListener("click", () => transferSkill(el.dataset.transfer));
  });
  document.querySelectorAll("[data-transfer-owner]").forEach((el) => {
    el.addEventListener("click", () => setState({ modal: { type: "owner-transfer", skillId: el.dataset.transferOwner } }));
  });
  document.querySelectorAll("[data-confirm-owner-transfer]").forEach((el) => {
    el.addEventListener("click", () => transferEnterpriseSkillOwner(el.dataset.confirmOwnerTransfer));
  });
  document.querySelectorAll("[data-enterprise-apply]").forEach((el) => {
    el.addEventListener("click", () => updateEnterpriseShelfStatus(el.dataset.enterpriseApply, "审核中"));
  });
  document.querySelectorAll("[data-enterprise-offline]").forEach((el) => {
    el.addEventListener("click", () => updateEnterpriseShelfStatus(el.dataset.enterpriseOffline, "已下架"));
  });
  document.querySelectorAll("[data-common-online]").forEach((el) => {
    el.addEventListener("click", () => updateCommonShelfStatus(el.dataset.commonOnline, "已上架"));
  });
  document.querySelectorAll("[data-common-offline]").forEach((el) => {
    el.addEventListener("click", () => updateCommonShelfStatus(el.dataset.commonOffline, "已下架"));
  });
  document.querySelectorAll("[data-approve]").forEach((el) => {
    el.addEventListener("click", () => updateStatus(el.dataset.approve, "已上架"));
  });
  document.querySelectorAll("[data-offline]").forEach((el) => {
    el.addEventListener("click", () => updateStatus(el.dataset.offline, "已下架"));
  });
  document.querySelectorAll("[data-review-skill]").forEach((el) => {
    el.addEventListener("click", () => {
      const skill = state.skills.find((s) => s.id === el.dataset.reviewSkill);
      if (skill) setState({ reviewItem: skill, reviewSelectedTenants: skill.scopeTenants || [TENANT], reviewResult: null });
    });
  });
  document.querySelectorAll("[data-review-ability]").forEach((el) => {
    el.addEventListener("click", () => {
      const ability = state.abilities.find((a) => a.id === el.dataset.reviewAbility);
      if (ability) setState({ reviewItem: ability, reviewSelectedTenants: ability.scopeTenants || [TENANT], reviewResult: null });
    });
  });
  document.querySelectorAll("[data-review-tenant]").forEach((el) => {
    el.addEventListener("change", () => {
      const tenant = el.dataset.reviewTenant;
      const current = state.reviewSelectedTenants || [];
      const next = el.checked ? [...current, tenant] : current.filter((t) => t !== tenant);
      setState({ reviewSelectedTenants: next });
    });
  });
  document.querySelectorAll("[data-review-approve]").forEach((el) => {
    el.addEventListener("click", () => {
      const item = state.reviewItem;
      if (!item) return;
      if (item.type === "enterprise") updateStatus(item.id, "已上架");
      else updateAbilityStatus(item.id, "已开放");
      setState({ reviewResult: "approved" });
    });
  });
  document.querySelectorAll("[data-review-reject]").forEach((el) => {
    el.addEventListener("click", () => {
      const item = state.reviewItem;
      if (!item) return;
      if (item.type === "enterprise") updateStatus(item.id, "审核驳回");
      else updateAbilityStatus(item.id, "已驳回");
      setState({ reviewResult: "rejected" });
    });
  });
  document.querySelectorAll("[data-close-review]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (el.tagName === "BUTTON") {
        setState({ reviewItem: null, reviewSelectedTenants: [], reviewResult: null });
        return;
      }
      if (!event.target.closest("aside")) {
        setState({ reviewItem: null, reviewSelectedTenants: [], reviewResult: null });
      }
    });
  });
  document.querySelectorAll("[data-close-ability-detail]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (el.tagName === "BUTTON") {
        setState({ detailAbilityId: null, detailAbilityAppId: "", detailAbilityTab: "overview" });
        return;
      }
      if (!event.target.closest("aside")) {
        setState({ detailAbilityId: null, detailAbilityAppId: "", detailAbilityTab: "overview" });
      }
    });
  });
  document.querySelectorAll("[data-ability-apply]").forEach((el) => {
    el.addEventListener("click", () => updateAbilityStatus(el.dataset.abilityApply, "审核中"));
  });
  document.querySelectorAll("[data-ability-offline]").forEach((el) => {
    el.addEventListener("click", () => updateAbilityStatus(el.dataset.abilityOffline, "已下架"));
  });
  document.querySelectorAll("[data-admin-ability-offline]").forEach((el) => {
    el.addEventListener("click", () => updateAbilityStatus(el.dataset.adminAbilityOffline, "已下架"));
  });
  document.querySelectorAll("[data-copy-text]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      copyText(el.dataset.copyText);
    });
  });
  document.querySelectorAll("[data-openapi-expand]").forEach((el) => {
    el.addEventListener("click", () => setState({ openApiExpanded: el.dataset.openapiExpand === "true" }));
  });
  document.querySelectorAll("[data-download-ability-doc]").forEach((el) => {
    el.addEventListener("click", () => downloadAbilityDoc(el.dataset.downloadAbilityDoc));
  });
  document.querySelectorAll("[data-open-ability-doc]").forEach((el) => {
    el.addEventListener("click", () => showToast("已打开文档链接"));
  });
  document.querySelectorAll("[data-resource-package]").forEach((el) => {
    el.addEventListener("change", readResources);
  });
  document.querySelectorAll("[data-resource-file]").forEach((el) => {
    el.addEventListener("change", readResources);
  });
  document.querySelectorAll("[data-ability-service-file]").forEach((el) => {
    el.addEventListener("change", readAbilityServiceFiles);
  });
  document.querySelectorAll("[data-ability-doc-file]").forEach((el) => {
    el.addEventListener("change", readAbilityDocFile);
  });
  document.querySelectorAll("[data-skill-draft-file]").forEach((el) => {
    el.addEventListener("change", readSkillDraftFiles);
  });
}

function updateWizardField(event) {
  const key = event.target.dataset.field;
  if (!key || !state.wizard) return;
  state.wizard.form[key] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
}

function updateAbilityField(event) {
  const key = event.target.dataset.abilityField;
  if (!key || !state.abilityWizard) return;
  state.abilityWizard.form[key] = event.target.value;
  let shouldRender = false;
  if (key === "serviceScope") {
    if (event.target.value === "当前租户") state.abilityWizard.form.scopeTenants = [TENANT];
    if (event.target.value === "全集团") state.abilityWizard.form.scopeTenants = TENANT_OPTIONS;
    shouldRender = true;
  }
  if (shouldRender) render();
}

function updateAbilityScope(event) {
  const tenant = event.target.dataset.abilityScope;
  const selected = new Set(state.abilityWizard.form.scopeTenants);
  if (event.target.checked) selected.add(tenant);
  else selected.delete(tenant);
  state.abilityWizard.form.scopeTenants = Array.from(selected);
  const count = state.abilityWizard.form.scopeTenants.length;
  if (count === 0) state.abilityWizard.form.serviceScope = "当前租户";
  else if (count === TENANT_OPTIONS.length) state.abilityWizard.form.serviceScope = "全集团";
  else state.abilityWizard.form.serviceScope = "部分租户";
  render();
}

function updateAbilityMethods(event) {
  const method = event.target.dataset.serviceMethod;
  const selected = new Set(state.abilityWizard.form.serviceMethods);
  if (event.target.checked) selected.add(method);
  else selected.delete(method);
  state.abilityWizard.form.serviceMethods = Array.from(selected);
  state.abilityWizard.form.serviceConfigs = {
    ...buildEmptyServiceConfigs(state.abilityWizard.form.serviceMethods),
    ...state.abilityWizard.form.serviceConfigs,
  };
  Object.keys(state.abilityWizard.form.serviceConfigs).forEach((key) => {
    if (!selected.has(key)) delete state.abilityWizard.form.serviceConfigs[key];
  });
  render();
}

function updateServiceConfig(event) {
  const method = event.target.dataset.serviceConfig;
  const key = event.target.dataset.serviceConfigKey;
  if (!method || !key || !state.abilityWizard) return;
  state.abilityWizard.form.serviceConfigs[method] = {
    ...(state.abilityWizard.form.serviceConfigs[method] || {}),
    [key]: event.target.value,
  };
}

function updateServiceMeta(event) {
  const method = event.target.dataset.serviceMeta;
  const key = event.target.dataset.serviceMetaKey;
  if (!method || !key || !state.abilityWizard) return;
  const current = state.abilityWizard.form.serviceConfigs[method] || {};
  state.abilityWizard.form.serviceConfigs[method] = {
    ...current,
    meta: {
      ...(current.meta || {}),
      [key]: event.target.value,
    },
  };
}

function updateLinkedSkill(event) {
  if (!state.abilityWizard) return;
  const skillId = event.target.dataset.linkedSkill;
  const used = state.abilities.some((ability) => {
    if (ability.id === state.abilityWizard.sourceAbilityId) return false;
    const ids = ability.linkedSkillIds || (ability.linkedSkillId ? [ability.linkedSkillId] : []);
    return ids.includes(skillId);
  });
  if (used) {
    showToast("该企业 Skill 已被其他能力关联");
    return;
  }
  const selected = new Set(state.abilityWizard.form.linkedSkillIds || []);
  if (event.target.checked) selected.add(skillId);
  else selected.delete(skillId);
  state.abilityWizard.form.linkedSkillIds = Array.from(selected);
  state.abilityWizard.form.linkedSkillId = state.abilityWizard.form.linkedSkillIds[0] || "";
  const skills = state.abilityWizard.form.linkedSkillIds.map((id) => state.skills.find((item) => item.id === id)).filter(Boolean);
  updateAbilitySkillConfigSummary(state.abilityWizard.form, skills);
  renderKeepingDrawerScroll();
}

function updateSkillDraftField(event) {
  const key = event.target.dataset.skillDraftField;
  if (!key || !state.abilityWizard) return;
  const index = Number(event.target.dataset.skillDraftIndex || 0);
  const drafts = state.abilityWizard.form.skillDrafts?.length ? state.abilityWizard.form.skillDrafts : [state.abilityWizard.form.skillDraft || createAbilitySkillDraft()];
  drafts[index] = {
    ...(drafts[index] || createAbilitySkillDraft()),
    [key]: event.target.value,
  };
  state.abilityWizard.form.skillDrafts = drafts;
  state.abilityWizard.form.skillDraft = drafts[0];
}

function addAbilitySkillDraft() {
  if (!state.abilityWizard) return;
  state.abilityWizard.form.skillDrafts = [...(state.abilityWizard.form.skillDrafts || []), createAbilitySkillDraft(state.abilityWizard.form)];
  renderKeepingDrawerScroll();
}

function removeAbilitySkillDraft(event) {
  if (!state.abilityWizard) return;
  const index = Number(event.currentTarget.dataset.removeSkillDraft);
  const drafts = state.abilityWizard.form.skillDrafts || [];
  if (drafts.length <= 1) return;
  state.abilityWizard.form.skillDrafts = drafts.filter((_, itemIndex) => itemIndex !== index);
  state.abilityWizard.form.skillDraft = state.abilityWizard.form.skillDrafts[0] || createAbilitySkillDraft();
  render();
}

function updateAbilityDoc(event) {
  const key = event.target.dataset.abilityDoc;
  if (!key || !state.abilityWizard) return;
  state.abilityWizard.form.docs[key] = event.target.value;
}

function updateAbilityOverview(event) {
  const key = event.target.dataset.abilityOverview;
  if (!key || !state.abilityWizard) return;
  state.abilityWizard.form.overview[key] = event.target.value;
}

function readResources(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length || !state.wizard) return;
  const packageFile = files[0];
  state.wizard.form.resourcePackage = {
    name: packageFile.name,
    size: formatSize(packageFile.size),
  };
  state.wizard.form.resources = files.map((file) => ({
    name: file.name,
    size: formatSize(file.size),
  }));
  state.wizard.step = 2;
  state.wizard.scan = null;
  render();
  const scheduleScan = () => window.setTimeout(() => {
    if (state.wizard && state.wizard.form.resourcePackage?.name === packageFile.name && state.wizard.step === 2) {
      runScan();
    }
  }, 900);
  if (/\.(md|txt|csv)$/i.test(packageFile.name)) {
    const reader = new FileReader();
    reader.onload = () => {
      if (state.wizard && state.wizard.form.resourcePackage?.name === packageFile.name) {
        state.wizard.form.skillMd = String(reader.result || "");
      }
      scheduleScan();
    };
    reader.onerror = scheduleScan;
    reader.readAsText(packageFile);
  } else {
    scheduleScan();
  }
}

function readAbilityServiceFiles(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length || !state.abilityWizard) return;
  const method = event.target.dataset.abilityServiceFile;
  if (!method) return;
  const uploaded = files.map((file) => ({ name: file.name, size: formatSize(file.size) }));
  state.abilityWizard.form.serviceFiles = {
    ...state.abilityWizard.form.serviceFiles,
    [method]: uploaded,
  };
  const configs = { ...state.abilityWizard.form.serviceConfigs };
  files.forEach((file) => {
    const name = file.name;
    if (method === "API" && /\.(yaml|yml|json)$/i.test(name) && configs.API) {
      configs.API = {
        ...buildServiceConfig("API", configs.API),
        specFile: name,
        meta: buildServiceMetaFromFile("API", file, state.abilityWizard.form, configs.API),
      };
    }
    if (method === "CLI" && configs.CLI) {
      configs.CLI.command = configs.CLI.command || name.replace(/\.[^.]+$/, "");
      configs.CLI.packageFile = name;
    }
    if (method === "MCP" && configs.MCP) {
      configs.MCP = {
        ...configs.MCP,
        meta: buildServiceMetaFromFile("MCP", file, state.abilityWizard.form, configs.MCP),
        tools: [
        { name: "register_account", desc: "注册新账号并返回账号ID，自动写入IAM", protocol: "stdio/http" },
        { name: "authenticate_user", desc: "用户名密码认证，返回会话Token", protocol: "stdio/http" },
        { name: "verify_mfa", desc: "多因子验证，支持TOTP/短信/邮箱", protocol: "http" },
        { name: "get_profile", desc: "获取账号完整信息（含角色/标签）", protocol: "stdio/http" },
        ],
      };
    }
    if (method === "CLI" && configs.CLI) {
      configs.CLI.packageFile = name;
      if (!configs.CLI.command) configs.CLI.command = name.replace(/\.[^.]+$/, "");
    }
  });
  state.abilityWizard.form.serviceConfigs = configs;
  if (method === "API") readApiSpecFile(files[0]);
  showToast(`${method} 服务材料已扫描`);
}

function readApiSpecFile(file) {
  if (!file || !/\.json$/i.test(file.name) || !state.abilityWizard) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (!state.abilityWizard) return;
    try {
      const spec = JSON.parse(String(reader.result || "{}"));
      const parsed = parseOpenApiSpec(spec, file.name);
      state.abilityWizard.form.serviceConfigs.API = {
        ...buildServiceConfig("API", state.abilityWizard.form.serviceConfigs.API),
        ...parsed,
        meta: buildApiServiceMetaFromSpec(spec, file, state.abilityWizard.form, state.abilityWizard.form.serviceConfigs.API?.meta),
      };
      showToast("OpenAPI JSON 已上传并生成 API 配置");
      render();
    } catch {
      showToast("OpenAPI JSON 解析失败，请检查文件格式");
    }
  };
  reader.readAsText(file);
}

function parseOpenApiSpec(spec, filename) {
  const paths = spec.paths || {};
  const endpoints = Object.entries(paths).flatMap(([path, methods]) => (
    Object.entries(methods || {})
      .filter(([verb]) => ["get", "post", "put", "patch", "delete"].includes(verb.toLowerCase()))
      .map(([verb, item]) => ({
        method: verb.toUpperCase(),
        path,
        summary: item?.summary || "",
      }))
  ));
  const firstOperation = Object.values(paths).flatMap((methods) => Object.entries(methods || {}))
    .find(([verb]) => ["get", "post", "put", "patch", "delete"].includes(verb.toLowerCase()))?.[1] || {};
  const securitySchemes = spec.components?.securitySchemes || {};
  const auth = inferApiAuth(securitySchemes);
  const baseUrl = spec.servers?.[0]?.url || "";
  return {
    specFile: filename,
    baseUrl,
    auth,
    endpoints,
    timeout: "30s",
    rateLimit: "100 QPS / 租户",
    requestExample: JSON.stringify(buildOpenApiExample(firstOperation.requestBody?.content), null, 2),
    responseExample: JSON.stringify(buildOpenApiExample(firstOperation.responses?.["200"]?.content || firstOperation.responses?.["201"]?.content), null, 2),
    errorCodes: buildOpenApiErrorCodes(firstOperation.responses),
  };
}

function buildServiceMetaFromFile(method, file, form, current = {}) {
  const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  const methodLabel = method === "API" ? "API" : method === "MCP" ? "MCP 服务" : method;
  return {
    name: current.meta?.name || `${baseName || form.name || methodLabel} ${methodLabel}`,
    version: current.meta?.version || "v1.0.0",
    tags: current.meta?.tags || buildServiceTagsFromFile(method, file.name, form),
    intro: current.meta?.intro || `根据附件“${file.name}”生成的${methodLabel}服务，用于支撑${form.name || "当前能力"}接入。`,
  };
}

function buildApiServiceMetaFromSpec(spec, file, form, current = {}) {
  const title = spec.info?.title || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  const desc = spec.info?.description || `根据附件“${file.name}”生成的 API 服务，用于支撑${form.name || "当前能力"}接入。`;
  return {
    name: current.name || `${title} API`,
    version: current.version || `v${spec.info?.version || "1.0.0"}`.replace(/^vv/i, "v"),
    tags: current.tags || buildServiceTagsFromFile("API", file.name, form),
    intro: current.intro || desc,
  };
}

function buildServiceTagsFromFile(method, filename, form) {
  const baseTags = String(form.tags || "").split(/[，,]/).map((tag) => tag.trim()).filter(Boolean);
  const inferred = filename.replace(/\.[^.]+$/, "").split(/[-_\s]+/).filter(Boolean).slice(0, 2);
  return Array.from(new Set([...baseTags.slice(0, 2), method, ...inferred])).join("，");
}

function inferApiAuth(securitySchemes) {
  const schemes = Object.values(securitySchemes);
  if (schemes.some((scheme) => scheme.type === "oauth2")) return "OAuth2";
  if (schemes.some((scheme) => scheme.scheme === "bearer")) return "Bearer Token";
  if (schemes.some((scheme) => scheme.type === "apiKey")) return "API Key";
  return "平台统一鉴权";
}

function buildOpenApiExample(content) {
  const schema = Object.values(content || {})[0]?.schema;
  return buildSchemaExample(schema) || { input: "示例输入" };
}

function buildSchemaExample(schema) {
  if (!schema) return null;
  if (schema.example !== undefined) return schema.example;
  if (schema.type === "object" || schema.properties) {
    return Object.entries(schema.properties || {}).reduce((result, [key, value]) => ({
      ...result,
      [key]: buildSchemaExample(value),
    }), {});
  }
  if (schema.type === "array") return [buildSchemaExample(schema.items) || "item"];
  if (schema.type === "integer" || schema.type === "number") return 1;
  if (schema.type === "boolean") return true;
  return schema.enum?.[0] || "string";
}

function buildOpenApiErrorCodes(responses = {}) {
  const lines = Object.entries(responses)
    .filter(([code]) => Number(code) >= 400)
    .map(([code, response]) => `${code} ${response?.description || "错误"}`);
  return lines.length ? lines.join("\n") : "400 参数错误\n401 未授权\n429 超出限流\n500 服务异常";
}

function readAbilityDocFile(event) {
  const file = Array.from(event.target.files || [])[0];
  if (!file || !state.abilityWizard) return;
  state.abilityWizard.form.docs.file = file.name;
  showToast("文档已上传并识别");
}

function readAbilityOverviewFile(event) {
  const file = Array.from(event.target.files || [])[0];
  if (!file || !state.abilityWizard) return;
  if (!/\.md$/i.test(file.name)) {
    showToast("概览介绍仅支持上传 .md 文件");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (!state.abilityWizard) return;
    state.abilityWizard.form.overview = {
      mode: "file",
      file: file.name,
      markdown: String(reader.result || ""),
    };
    showToast("概览介绍已上传");
    renderKeepingDrawerScroll();
  };
  reader.onerror = () => showToast("概览介绍读取失败，请重新上传");
  reader.readAsText(file);
}

function readSkillDraftFiles(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length || !state.abilityWizard) return;
  const packageFile = files[0];
  const index = Number(event.target.dataset.skillDraftFile || 0);
  const drafts = state.abilityWizard.form.skillDrafts?.length ? state.abilityWizard.form.skillDrafts : [state.abilityWizard.form.skillDraft || createAbilitySkillDraft()];
  const draft = drafts[index] || createAbilitySkillDraft(state.abilityWizard.form);
  const baseName = packageFile.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  draft.resourcePackage = { name: packageFile.name, size: formatSize(packageFile.size) };
  draft.resources = files.map((file) => ({ name: file.name, size: formatSize(file.size) }));
  draft.name = `${baseName || packageFile.name} Skill`;
  draft.version = "v1.0.0";
  draft.tags = buildSkillTagsFromPackage(packageFile.name, state.abilityWizard.form);
  draft.intro = `根据资源包“${packageFile.name}”自动生成的企业 Skill，用于支撑能力的 Skill 服务方式。`;
  draft.skillMd = `# ${draft.name}\n\n## Skill 目标\n${draft.intro}\n\n## 输入要求\n业务材料、场景目标和期望输出。\n\n## 执行步骤\n1. 识别输入材料中的关键场景。\n2. 按资源包中的规则和模板生成结果。\n3. 对缺失信息标记待确认。\n\n## 输出格式\n结论摘要、结构化明细、风险提示、后续动作。\n\n## 边界\n关键业务结论需人工复核。`;
  drafts[index] = draft;
  state.abilityWizard.form.skillDrafts = drafts;
  state.abilityWizard.form.skillDraft = drafts[0];
  updateAbilitySkillConfigSummary(state.abilityWizard.form, drafts.filter((item) => item.resourcePackage).map((item) => ({
    name: item.name,
    version: item.version,
    resourcePackage: item.resourcePackage,
  })));
  showToast("企业 Skill 资源包已扫描");
  render();
}

function buildSkillTagsFromPackage(filename, form) {
  const baseTags = String(form.tags || "").split(/[，,]/).map((tag) => tag.trim()).filter(Boolean);
  const inferred = filename.replace(/\.[^.]+$/, "").split(/[-_\s]+/).filter((part) => part && !/^\d+(\.\d+)*$/.test(part)).slice(0, 2);
  return Array.from(new Set([...baseTags.slice(0, 2), ...inferred, "Skill"])).join("，");
}

function resetWizardUpload() {
  if (!state.wizard) return;
  state.wizard.step = 1;
  state.wizard.scan = null;
  state.wizard.form.resourcePackage = null;
  state.wizard.form.resources = [];
  state.wizard.form.name = "";
  state.wizard.form.intro = "";
  state.wizard.form.tags = "";
  render();
}

function finishToShare() {
  const skillId = state.wizard?.createdSkillId;
  if (!skillId) return;
  setState({ modal: { type: "auth", skillId }, wizard: null, workbenchTab: "skills", assetSkillTab: "personal", route: "workbench" });
}

function finishToListing() {
  const skillId = state.wizard?.createdSkillId;
  const skill = state.skills.find((item) => item.id === skillId);
  if (skill?.type === "common") {
    setState({ modal: null, wizard: null, route: "workbench", workbenchTab: "common" });
    return;
  }
  setState({ modal: null, wizard: null, route: "workbench", workbenchTab: "skills", assetSkillTab: "enterprise" });
}

function finishAbilityToListing() {
  const abilityId = state.abilityWizard?.createdAbilityId;
  if (abilityId) updateAbilityStatus(abilityId, "审核中", false);
  setState({ modal: null, abilityWizard: null, route: "workbench", workbenchTab: "abilities" });
  showToast("已提交能力上架申请");
}

function formatSize(size) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function openSubscriptionDrawer(type, id, method = "", version = "") {
  const asset = type === "ability" ? state.abilities.find((item) => item.id === id) : state.skills.find((item) => item.id === id);
  if (!asset) return;
  const app = getManagedAppOptions().find((item, index) => !getManagedAppDisplay(item, index, asset, { version: version || asset.version }).currentSubscribed);
  state.subscriptionDraft = {
    type,
    id,
    method: method || (type === "ability" ? "ALL" : "Skill"),
    version: version || asset.version,
    appIds: app?.id ? [app.id] : [],
    status: "editing",
    keys: {},
  };
  setState({ modal: { type: "subscription" } });
}

function getManagedAppOptions() {
  return MANAGED_APPS.filter((app) => app.tenant === CURRENT_USER.tenant);
}

function resolveSubscriptionAsset(draft = state.subscriptionDraft) {
  if (!draft) return null;
  return draft.type === "ability"
    ? state.abilities.find((item) => item.id === draft.id)
    : state.skills.find((item) => item.id === draft.id);
}

function getSubscriptionMethodLabel(draft, asset) {
  if (!draft || !asset) return "订阅";
  if (draft.type === "skill") return "企业 Skill";
  if (draft.method === "ALL") return "全部服务";
  return draft.method || asset.serviceMethods?.[0] || "能力服务";
}

function getSubscriptionSelectedAppIds(draft = state.subscriptionDraft) {
  if (!draft) return [];
  if (Array.isArray(draft.appIds)) return draft.appIds;
  return draft.appId ? [draft.appId] : [];
}

function updateSubscriptionApp(appId) {
  if (!state.subscriptionDraft || state.subscriptionDraft.status === "success") return;
  const asset = resolveSubscriptionAsset(state.subscriptionDraft);
  const appIndex = getManagedAppOptions().findIndex((app) => app.id === appId);
  const app = getManagedAppOptions()[appIndex];
  if (app && getManagedAppDisplay(app, appIndex, asset, state.subscriptionDraft).currentSubscribed) return;
  const selected = new Set(getSubscriptionSelectedAppIds(state.subscriptionDraft));
  if (selected.has(appId)) selected.delete(appId);
  else selected.add(appId);
  state.subscriptionDraft = { ...state.subscriptionDraft, appIds: Array.from(selected), appId: "" };
  render();
}

function confirmSubscription() {
  const draft = state.subscriptionDraft;
  const asset = resolveSubscriptionAsset(draft);
  const selectedApps = getManagedAppOptions().filter((item, index) => (
    getSubscriptionSelectedAppIds(draft).includes(item.id)
    && !getManagedAppDisplay(item, index, asset, draft).currentSubscribed
  ));
  if (!draft || !asset || !selectedApps.length) {
    showToast("请至少选择一个要订阅的应用");
    return;
  }
  const keys = Object.fromEntries(selectedApps.map((app) => [app.id, buildSubscriptionKey(draft, app, asset)]));
  state.subscriptionDraft = { ...draft, appIds: selectedApps.map((app) => app.id), keys, status: "success" };
  selectedApps.forEach((app) => {
    const key = keys[app.id];
    if (draft.type === "ability") {
      subscribeAbilityForApp({ ...draft, key }, app, key);
    } else {
      subscribeEnterpriseSkillForApp({ ...draft, key }, app, key);
    }
  });
  state.toast = "订阅成功，已生成应用调用凭证";
  render();
  window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function buildSubscriptionKey(draft, app, asset) {
  const raw = `${draft.type}:${asset.id}:${draft.method}:${app.id}:${normalizeVersionText(draft.version || asset.version)}`;
  return `gw_${app.id.replace(/^app-/, "")}_${Math.abs(hashCode(raw)).toString(36).slice(0, 8)}_${Date.now().toString(36).slice(-5)}`;
}

function buildSubscriptionKeysText(apps, keyMap) {
  return apps.map((app) => `${app.name}：${keyMap[app.id] || ""}`).join("\n");
}

function getManagedAppDisplay(app, index, asset, draft) {
  const currentSubscribed = isSubscriptionCompleteForApp(asset, draft, app);
  return {
    icon: ["▣", "▤", "▥", "▦"][index % 4],
    iconClass: ["blue", "teal", "green", "violet"][index % 4],
    meta: `S${String(10012 + index * 97).padStart(5, "0")} · 集团总部 · ${app.tenant === TENANT ? ["人力资源部", "法务合规中心", "财税事业部", "数字化平台部"][index % 4] : app.tenant}`,
    subscriptionText: buildAppSubscriptionProgressText(asset, draft, app),
    currentSubscribed,
  };
}

function buildAppSubscriptionProgressText(asset, draft, app) {
  if (!asset || !draft || !app) return "";
  if (draft.type === "skill") return isSkillSubscribedByApp(asset, app.id) ? "已订阅本能力的全部服务" : "勾选后将订阅企业Skill";
  const serviceMethods = normalizeAbilityServiceMethods(asset.serviceMethods);
  const subscribedServices = serviceMethods.filter((method) => isAbilityMethodSubscribedByApp(asset, method, app.id));
  const remainingServices = serviceMethods.filter((method) => !isAbilityMethodSubscribedByApp(asset, method, app.id));
  const linkedSkills = getAbilityEnterpriseSkills(asset);
  const subscribedSkillCount = linkedSkills.filter((skill) => isSkillSubscribedByApp(skill, app.id)).length;
  const remainingSkillCount = linkedSkills.length - subscribedSkillCount;
  const allDone = !remainingServices.length && remainingSkillCount === 0;
  if (allDone) return "已订阅本能力的全部服务";
  const subscribedParts = [];
  if (subscribedServices.length) subscribedParts.push(...subscribedServices);
  if (subscribedSkillCount) subscribedParts.push(subscribedSkillCount === linkedSkills.length ? "全部Skills" : "部分Skills");
  const remainingParts = [...remainingServices];
  if (remainingSkillCount) remainingParts.push(remainingSkillCount === linkedSkills.length ? "全部Skills" : "剩余Skills");
  if (!subscribedParts.length) return `勾选后将订阅${remainingParts.join("、") || "本能力"}`;
  return `已订阅${subscribedParts.join("、")}，勾选后将订阅${remainingParts.join("、") || "剩余服务"}`;
}

function isSubscriptionCompleteForApp(asset, draft, app) {
  if (!asset || !draft || !app) return false;
  if (draft.type === "skill") return isSkillSubscribedByApp(asset, app.id);
  if (draft.method !== "ALL") return isAbilityMethodSubscribedByApp(asset, draft.method, app.id);
  const serviceMethods = normalizeAbilityServiceMethods(asset.serviceMethods);
  const servicesDone = serviceMethods.every((method) => isAbilityMethodSubscribedByApp(asset, method, app.id));
  const skillsDone = getAbilityEnterpriseSkills(asset).every((skill) => isSkillSubscribedByApp(skill, app.id));
  return servicesDone && skillsDone;
}

function isAbilityMethodSubscribedByApp(ability, method, appId) {
  return (ability.downloadRecords || []).some((record) => record.appId === appId && record.method === method);
}

function isAbilityLatestSubscribedByApp(ability, appId) {
  const latest = normalizeVersionText(ability.version);
  return normalizeAbilityServiceMethods(ability.serviceMethods).some((method) => (
    (ability.downloadRecords || []).some((record) => record.appId === appId && record.method === method && normalizeVersionText(record.version) === latest)
  ));
}

function getAbilityEnterpriseSkills(ability) {
  if (!normalizeAbilityServiceMethods(ability.serviceMethods).includes("Skill")) return [];
  return resolveAbilitySkillList(ability).filter((skill) => skill.type === "enterprise" && !String(skill.id || "").endsWith("-skill-preview"));
}

function isSkillSubscribedByApp(skill, appId) {
  return (skill.downloadRecords || []).some((record) => record.appId === appId);
}

function subscribeEnterpriseSkillForApp(draft, app, key, shouldDownload = true) {
  const target = state.skills.find((skill) => skill.id === draft.id);
  if (!target) return;
  const version = draft.version || target.version;
  state.skills = state.skills.map((skill) => {
    if (skill.id !== draft.id) return skill;
    const records = Array.isArray(skill.downloadRecords) ? [...skill.downloadRecords] : [];
    const recordKey = skillDownloadRecordKey(CURRENT_USER.id, skill.id, version, app.id);
    const hasRecord = records.some((record) => skillDownloadRecordKey(record.userId, skill.id, record.version, record.appId) === recordKey);
    if (!hasRecord) {
      records.push({
        userId: CURRENT_USER.id,
        userName: CURRENT_USER.name,
        appId: app.id,
        appName: app.name,
        gatewayKey: key,
        version: normalizeVersionText(version),
        downloadedAt: new Date().toISOString(),
      });
    }
    return {
      ...skill,
      subscribed: true,
      subscribedVersion: version,
      subscriptions: skill.subscribed ? skill.subscriptions || 0 : (skill.subscriptions || 0) + 1,
      downloadRecords: records,
    };
  });
  saveSkills();
  if (shouldDownload) downloadSkillPackage(target, version, app, key);
}

function downloadSkill(skillId, version) {
  const target = state.skills.find((skill) => skill.id === skillId);
  if (!target) return;
  if (target.type === "enterprise") {
    openSubscriptionDrawer("skill", skillId, "Skill", version || target.version);
    return;
  }
  const downloadVersion = version || target.version;
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    const records = Array.isArray(skill.downloadRecords) ? [...skill.downloadRecords] : [];
    const key = skillDownloadRecordKey(CURRENT_USER.id, skill.id, downloadVersion);
    const hasRecord = records.some((record) => skillDownloadRecordKey(record.userId, skill.id, record.version, record.appId) === key);
    if (!hasRecord) {
      records.push({
        userId: CURRENT_USER.id,
        userName: CURRENT_USER.name,
        version: normalizeVersionText(downloadVersion),
        downloadedAt: new Date().toISOString(),
      });
    }
    return {
      ...skill,
      subscribed: true,
      subscribedVersion: downloadVersion,
      subscriptions: skill.subscribed ? skill.subscriptions || 0 : (skill.subscriptions || 0) + 1,
      downloadRecords: records,
   };
  });
  saveSkills();
  downloadSkillPackage(target, downloadVersion);
  const currentModal = state.modal;
  state.toast = `已下载 v${downloadVersion}，并加入我的订阅`;
  state.modal = currentModal;
  render();
  window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function downloadSkillPackage(skill, version = skill.version, app = null, key = "") {
  const header = app ? `订阅应用：${app.name}\n应用使用 Key：${key}\n` : "";
  downloadTextFile(`${safeFileName(skill.name)}-v${version}-SKILL.md`, skill.skillMd);
  skill.resources.forEach((resource) => {
    downloadTextFile(`${safeFileName(skill.name)}-v${version}-${resource.name}.txt`, `${header}资源名称：${resource.name}\n资源大小：${resource.size}\n所属 Skill：${skill.name}\n版本：v${version}\n`);
  });
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function safeFileName(value) {
  return String(value || "skill").replace(/[\\/:*?"<>|]/g, "_");
}

function copyShareLink(skillId) {
  const link = buildShareLink(skillId);
  const input = document.querySelector("[data-share-link]");
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(link).then(() => showToast("分享链接已复制")).catch(() => fallbackCopyShare(input));
    return;
  }
  fallbackCopyShare(input);
}

function fallbackCopyShare(input) {
  if (input) {
    input.focus();
    input.select();
    document.execCommand("copy");
  }
  showToast("分享链接已复制");
}


function subscribeSharedSkill(skillId) {
  let found = false;
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId || skill.type !== "personal") return skill;
    found = true;
    return {
      ...skill,
      subscribed: true,
      subscribedVersion: skill.version,
      subscriptions: skill.subscribed ? skill.subscriptions || 0 : (skill.subscriptions || 0) + 1,
      authCount: skill.subscribed ? skill.authCount || 0 : (skill.authCount || 0) + 1,
    };
  });
  if (!found) {
    showToast("分享 Skill 不存在");
    return;
  }
  saveSkills();
  window.history.replaceState({}, "", window.location.pathname);
  state.sharedSkillId = "";
  setState({ route: "workbench", workbenchTab: "subscribed", subscriptionTab: "skills", subscriptionSkillType: "personal" });
  showToast("已订阅个人 Skill");
}

function transferSkill(skillId) {
  const source = state.skills.find((s) => s.id === skillId);
  if (!source) return;
  const next = {
    ...source,
    id: `s-enterprise-${Date.now()}`,
    type: "enterprise",
    org: TENANT,
    status: "待审核",
    linkedAbilityId: "",
    linkedAbilityName: "",
    subscriptions: 0,
    subscribed: false,
    publishedAt: "",
    updatedAt: new Date().toISOString().slice(0, 10),
    versions: [{ version: source.version, date: new Date().toISOString().slice(0, 10), status: "待审核", note: "由个人 Skill 申请转企业 Skill" }, ...source.versions],
  };
  state.skills = [next, ...state.skills];
  saveSkills();
  showToast("已提交转企业 Skill 申请");
}

function transferEnterpriseSkillOwner(skillId) {
  const receiver = String(document.querySelector("[data-transfer-user]")?.value || "").trim();
  if (!receiver) {
    showToast("请填写接收人");
    return;
  }
  if (receiver === CURRENT_USER.name) {
    showToast("接收人需为当前组织下的其他员工");
    return;
  }
  const now = new Date().toISOString().slice(0, 10);
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    return {
      ...skill,
      owner: receiver,
      manager: receiver,
      transferredTo: receiver,
      transferredFrom: CURRENT_USER.name,
      updatedAt: now,
    };
  });
  state.modal = null;
  saveSkills();
  showToast(`已转移给${receiver}`);
}

function updateEnterpriseShelfStatus(skillId, status) {
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    return {
      ...skill,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
      versions: skill.versions.map((version, index) => (index === 0 ? { ...version, status } : version)),
    };
  });
  saveSkills();
  showToast(status === "审核中" ? "已提交上架申请" : "已下架");
}

function updateCommonShelfStatus(skillId, status) {
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    return {
      ...skill,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
      publishedAt: status === "已上架" ? new Date().toISOString().slice(0, 10) : skill.publishedAt,
      versions: skill.versions.map((version, index) => (index === 0 ? { ...version, status } : version)),
    };
  });
  saveSkills();
  showToast(status === "已上架" ? "已上架" : "已下架");
}

function updateStatus(skillId, status) {
  state.skills = state.skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    const now = new Date().toISOString().slice(0, 10);
    return {
      ...skill,
      status,
      publishedAt: status === "已上架" ? now : skill.publishedAt,
      versions: skill.versions.map((version, index) => (index === 0 ? { ...version, status: status === "已上架" ? "当前上架" : status } : version)),
    };
  });
  saveSkills();
  showToast(`状态已更新为：${status}`);
}

function updateAbilityStatus(abilityId, status, notify = true) {
  state.abilities = state.abilities.map((ability) => {
    if (ability.id !== abilityId) return ability;
    const now = new Date().toISOString().slice(0, 10);
    return {
      ...ability,
      status,
      updatedAt: now,
      publishedAt: status === "已开放" ? now : ability.publishedAt,
    };
  });
  saveAbilities();
  if (notify) showToast(`能力状态已更新为：${status}`);
}

function copyText(value) {
  if (!value) return;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(value).then(() => showToast("内容已复制")).catch(() => showToast("内容已复制"));
    return;
  }
  showToast("内容已复制");
}

function subscribeAbilityForApp(draft, app, key) {
  const ability = state.abilities.find((item) => item.id === draft.id);
  if (!ability) return;
  if (draft.method === "使用文档") {
    downloadAbilityDocPackage(ability, app, key);
    markAbilitySubscribed(ability.id, "使用文档", draft.version || ability.version, app, key);
    return;
  }
  if (draft.method === "ALL") {
    downloadAbilityAllServices(ability, draft.version || ability.version, app, key);
    return;
  }
  downloadAbilityMethod(ability.id, draft.method, draft.version || ability.version, app, key);
}

function downloadAbilityForSubscribedApp(abilityId, method, version, appId) {
  const ability = state.abilities.find((item) => item.id === abilityId);
  const app = getManagedAppOptions().find((item) => item.id === appId);
  if (!ability || !app) return;
  const key = getAbilitySubscriptionKeyForApp(ability, appId) || buildSubscriptionKey({ type: "ability", id: ability.id, method, version }, app, ability);
  if (method === "ALL") downloadAbilityAllServices(ability, version || ability.version, app, key);
  else downloadAbilityMethod(ability.id, method, version || ability.version, app, key);
  showToast("资源包已开始下载");
}

function getAbilitySubscriptionKeyForApp(ability, appId) {
  return (ability.downloadRecords || []).find((record) => record.appId === appId && record.gatewayKey)?.gatewayKey || "";
}

function downloadAbilityMethod(abilityId, method, version, app = null, key = "") {
  const ability = state.abilities.find((item) => item.id === abilityId);
  if (!ability) return;
  if (method === "ALL") {
    openSubscriptionDrawer("ability", abilityId, "ALL", version || ability.version);
    return;
  }
  if (!app) {
    openSubscriptionDrawer("ability", abilityId, method, version || ability.version);
    return;
  }
  const downloadVersion = version || ability.version;
  const config = ability.serviceConfigs?.[method] || {};
  const content = [
    `能力：${ability.name}`,
    `版本：v${downloadVersion}`,
    `服务方式：${method}`,
    `订阅应用：${app.name}`,
    `应用使用 Key：${key}`,
    `来源应用：${ability.sourceApp}`,
    `服务范围：${renderScopeText(ability)}`,
    "",
    "服务配置：",
    ...Object.entries(config).map(([key, value]) => `${serviceConfigLabel(key)}：${value}`),
    "",
    "使用文档：",
    ability.docs?.markdown || ability.docs?.link || ability.docs?.file || ability.intro,
  ].join("\n");
  downloadTextFile(`${safeFileName(ability.name)}-v${downloadVersion}-${method}.txt`, content);
  markAbilitySubscribed(abilityId, method, downloadVersion, app, key);
}

function downloadAbilityAllServices(ability, version, app = null, key = "") {
  if (!app) {
    openSubscriptionDrawer("ability", ability.id, "ALL", version || ability.version);
    return;
  }
  const downloadVersion = version || ability.version;
  const sections = ability.serviceMethods.map((method) => {
    const config = ability.serviceConfigs?.[method] || {};
    return [
      `## ${method}`,
      `服务名称：${abilityServiceTitle(method, config, ability)}`,
      `服务版本：v${normalizeVersionText(resolveServiceVersion(ability, method, config))}`,
      "",
      "服务配置：",
      ...Object.entries(config).map(([key, value]) => `${serviceConfigLabel(key)}：${value || "-"}`),
    ].join("\n");
  });
  const content = [
    `# ${ability.name} 全部服务资源包`,
    "",
    `能力版本：v${downloadVersion}`,
    `订阅应用：${app.name}`,
    `应用使用 Key：${key}`,
    `来源应用：${ability.sourceApp}`,
    `服务范围：${renderScopeText(ability)}`,
    `包含服务方式：${ability.serviceMethods.join(" / ")}`,
    "",
    ...sections,
    "",
    "## 使用文档",
    ability.docs?.markdown || ability.docs?.link || ability.docs?.file || ability.intro || "-",
  ].join("\n\n");
  downloadTextFile(`${safeFileName(ability.name)}-v${downloadVersion}-全部服务资源包.txt`, content);
  markAbilitySubscribed(ability.id, ability.serviceMethods, downloadVersion, app, key);
  getAbilityEnterpriseSkills(ability).forEach((skill) => subscribeEnterpriseSkillForApp({ id: skill.id, version: skill.version }, app, key, false));
}

function downloadAbilityDoc(abilityId) {
  openSubscriptionDrawer("ability", abilityId, "使用文档");
}

function downloadAbilityDocPackage(ability, app, key) {
  const docs = ability.docs || {};
  const content = [
    `# ${ability.name} 使用文档`,
    "",
    `订阅应用：${app.name}`,
    `应用使用 Key：${key}`,
    `能力版本：v${ability.version}`,
    "",
    docs.markdown || `文档文件：${docs.file || ""}\n${ability.intro || ""}`,
  ].join("\n");
  downloadTextFile(`${safeFileName(ability.name)}-使用文档.md`, content);
}

function markAbilitySubscribed(abilityId, method, version, app = null, key = "") {
  let addedCount = 0;
  state.abilities = state.abilities.map((ability) => {
    if (ability.id !== abilityId) return ability;
    const methods = new Set(ability.subscribedMethods || []);
    const methodList = Array.isArray(method) ? method : method ? [method] : [];
    methodList.forEach((item) => methods.add(item));
    const records = Array.isArray(ability.downloadRecords) ? [...ability.downloadRecords] : [];
    const existing = new Set(records.map((record) => abilityDownloadRecordKey(record.userId, ability.id, record.method, record.version, record.appId)));
    methodList.filter((item) => ability.serviceMethods.includes(item) || item === "使用文档").forEach((item) => {
      const recordVersion = resolveDownloadedServiceVersion(ability, item, version || ability.version);
      const key = abilityDownloadRecordKey(CURRENT_USER.id, ability.id, item, recordVersion, app?.id);
      if (existing.has(key)) return;
      existing.add(key);
      addedCount += 1;
      records.push({
        userId: CURRENT_USER.id,
        userName: CURRENT_USER.name,
        appId: app?.id || "",
        appName: app?.name || "",
        gatewayKey: key,
        method: item,
        version: normalizeVersionText(recordVersion),
        downloadedAt: new Date().toISOString(),
      });
    });
    return {
      ...ability,
      subscribed: true,
      subscribedVersion: version || ability.version,
      subscribedMethods: Array.from(methods),
      downloadRecords: records,
    };
  });
  saveAbilities();
  return addedCount;
}

function resolveDownloadedServiceVersion(ability, method, fallbackVersion) {
  if (method === "使用文档") return fallbackVersion || ability.version;
  return resolveServiceVersion(ability, method, ability.serviceConfigs?.[method] || {}) || fallbackVersion || ability.version;
}

function getAbilityDownloadCount(ability) {
  return new Set((ability.downloadRecords || [])
    .filter((record) => record.appId)
    .map((record) => record.appId)).size;
}

function skillDownloadRecordKey(userId, skillId, version, appId = "") {
  return `${userId || CURRENT_USER.id}::${skillId}::${normalizeVersionText(version)}::${appId || "user"}`;
}

function getSkillVersionDownloadCount(skill, version) {
  const targetVersion = normalizeVersionText(version);
  return new Set((skill.downloadRecords || [])
    .filter((record) => normalizeVersionText(record.version) === targetVersion)
    .map((record) => skillDownloadRecordKey(record.userId, skill.id, record.version, record.appId))).size;
}

function getSkillDownloadCount(skill) {
  if (skill.type !== "enterprise") {
    return new Set((skill.downloadRecords || []).map((record) => skillDownloadRecordKey(record.userId, skill.id, record.version, record.appId))).size;
  }
  return new Set((skill.downloadRecords || [])
    .filter((record) => record.appId)
    .map((record) => record.appId)).size;
}

function getSkillSubscriptionDisplayCount(skill) {
  return skill.type === "enterprise" ? getSkillDownloadCount(skill) : skill.subscriptions || 0;
}

function bindAbilityDomainObserver() {
  if (state.route !== "abilities") return;
  if (state.abilityCategoryFilter === "all") return;
  const sections = Array.from(document.querySelectorAll("[data-ability-domain]"));
  if (!sections.length || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!visible) return;
    const key = visible.target.dataset.abilityDomain;
    state.activeAbilityGroup = key;
    document.querySelectorAll("[data-scroll-group]").forEach((button) => {
      button.classList.toggle("active", button.dataset.scrollGroup === key);
    });
  }, {
    rootMargin: "-108px 0px -55% 0px",
    threshold: [0.15, 0.35],
  });
  sections.forEach((section) => observer.observe(section));
}

render();
