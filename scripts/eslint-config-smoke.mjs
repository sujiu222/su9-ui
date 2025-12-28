// 测试 ESLint 配置文件是否按预期工作
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import { ESLint } from 'eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const cases = [
  {
    name: 'base',
    configFile: path.join(
      repoRoot,
      'packages',
      'eslint-config-custom',
      'index.js'
    ),
    filePath: path.join(repoRoot, 'tmp', 'smoke', 'index.js'),
    code: 'const x = 1;\nconsole.log(x);\n',
  },
  {
    name: 'react',
    configFile: path.join(
      repoRoot,
      'packages',
      'eslint-config-custom',
      'react.js'
    ),
    filePath: path.join(repoRoot, 'tmp', 'smoke', 'App.jsx'),
    code: 'export function App() {\n  return <div />;\n}\n',
  },
  {
    name: 'vue',
    configFile: path.join(
      repoRoot,
      'packages',
      'eslint-config-custom',
      'vue.js'
    ),
    filePath: path.join(repoRoot, 'tmp', 'smoke', 'App.vue'),
    code: '<template>\n  <div />\n</template>\n\n<script>\nexport default {};\n</script>\n',
  },
];

async function runCase(testCase) {
  const eslint = new ESLint({
    cwd: repoRoot,
    overrideConfigFile: testCase.configFile,
  });

  const results = await eslint.lintText(testCase.code, {
    filePath: testCase.filePath,
  });

  const finalConfig = await eslint.calculateConfigForFile(testCase.filePath);

  const [first] = results;
  const errorCount = first?.errorCount ?? 0;
  const warningCount = first?.warningCount ?? 0;
  const messages = (first?.messages ?? []).map((m) => ({
    ruleId: m.ruleId,
    fatal: m.fatal,
    severity: m.severity,
    message: m.message,
    line: m.line,
    column: m.column,
  }));

  const hitRuleIds = [
    ...new Set(messages.map((m) => m.ruleId).filter(Boolean)),
  ].sort();
  const resolvedRules = finalConfig?.rules ?? {};
  const hitRules = hitRuleIds.map((ruleId) => ({
    ruleId,
    config: Object.prototype.hasOwnProperty.call(resolvedRules, ruleId)
      ? resolvedRules[ruleId]
      : null,
  }));

  const dumpDir = path.join(repoRoot, 'tmp', 'smoke');
  await fs.mkdir(dumpDir, { recursive: true });
  const dumpPath = path.join(dumpDir, `${testCase.name}.config.json`);
  await fs.writeFile(
    dumpPath,
    JSON.stringify(
      {
        name: testCase.name,
        configFile: testCase.configFile,
        filePath: testCase.filePath,
        summary: { errorCount, warningCount },
        hitRules,
        finalRulesCount: Object.keys(resolvedRules).length,
        finalRules: resolvedRules,
      },
      null,
      2
    ),
    'utf8'
  );

  return {
    name: testCase.name,
    errorCount,
    warningCount,
    messages,
    hitRules,
    dumpPath,
  };
}

const summaries = [];
let failed = false;

for (const testCase of cases) {
  try {
    summaries.push(await runCase(testCase));
  } catch (error) {
    failed = true;
    console.error(`[eslint-config-smoke] ${testCase.name} FAILED`);
    console.error(error);
  }
}

for (const s of summaries) {
  console.log(
    `[eslint-config-smoke] ${s.name}: ${s.errorCount} errors, ${s.warningCount} warnings`
  );
  if (s.messages?.length) {
    for (const m of s.messages) {
      console.log(
        `  - ${m.severity === 2 ? 'error' : m.severity === 1 ? 'warn' : 'off'}${m.fatal ? ' (fatal)' : ''}` +
          `${m.ruleId ? ` ${m.ruleId}` : ''}` +
          ` @ ${m.line}:${m.column} - ${m.message}`
      );
    }
  }

  if (s.hitRules?.length) {
    console.log('  hit rules (final config values):');
    for (const r of s.hitRules) {
      console.log(`  - ${r.ruleId}: ${JSON.stringify(r.config)}`);
    }
  }

  if (s.dumpPath) {
    console.log(`  final rules dump: ${s.dumpPath}`);
  }

  if (s.errorCount > 0) failed = true;
}

process.exitCode = failed ? 1 : 0;
