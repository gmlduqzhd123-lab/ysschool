import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');

const errors = [];
const checks = [];

function pass(label, detail) {
  checks.push({ ok: true, label, detail });
}

function fail(label, detail) {
  checks.push({ ok: false, label, detail });
  errors.push(`${label}: ${detail}`);
}

function walkFiles(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => full.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function parseTsFile(relPath) {
  const full = path.join(ROOT, relPath);
  const src = fs.readFileSync(full, 'utf8');
  const kind = relPath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  return {
    full,
    src,
    sf: ts.createSourceFile(full, src, ts.ScriptTarget.Latest, true, kind),
  };
}

function readSiteCounts() {
  const { sf } = parseTsFile('src/data/siteMeta.ts');
  const counts = {};
  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'SITE_COUNTS' &&
      node.initializer
    ) {
      let expr = node.initializer;
      while (ts.isAsExpression(expr) || ts.isSatisfiesExpression(expr) || ts.isParenthesizedExpression(expr)) {
        expr = expr.expression;
      }
      if (ts.isObjectLiteralExpression(expr)) {
        for (const prop of expr.properties) {
          if (ts.isPropertyAssignment(prop) && ts.isNumericLiteral(prop.initializer)) {
            const key = prop.name.getText(sf).replace(/^['"]|['"]$/g, '');
            counts[key] = Number(prop.initializer.text);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return counts;
}

function countExportedArray(relPath, exportName) {
  const { sf } = parseTsFile(relPath);
  let count = null;
  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === exportName &&
      node.initializer
    ) {
      let expr = node.initializer;
      while (ts.isAsExpression(expr) || ts.isSatisfiesExpression(expr) || ts.isParenthesizedExpression(expr)) {
        expr = expr.expression;
      }
      if (ts.isArrayLiteralExpression(expr)) {
        count = expr.elements.length;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return count;
}

// 1. Verify SITE_COUNTS matches actual data arrays
const siteCounts = readSiteCounts();
const countSpecs = [
  { key: 'yscodeApps', file: 'src/data/yscodeData.ts', exportName: 'yscodeApps' },
  { key: 'learningGames', file: 'src/data/learningGamesData.ts', exportName: 'learningGamesData' },
  { key: 'teachingMaterials', file: 'src/data/teachingMaterialsData.ts', exportName: 'teachingMaterialsData' },
  { key: 'trainingMaterials', file: 'src/data/trainingData.ts', exportName: 'trainingData' },
  { key: 'libraryKnowhow', file: 'src/data/libraryData.ts', exportName: 'libraryData' },
  { key: 'eduTools', file: 'src/data/eduToolsData.ts', exportName: 'eduToolsList' },
  { key: 'publications', file: 'src/data/dummyData.ts', exportName: 'publicationsData' },
  { key: 'awards', file: 'src/data/dummyData.ts', exportName: 'awardsData' },
  { key: 'acappellaVideos', file: 'src/data/cvData.ts', exportName: 'acappellaData' },
  { key: 'blogPosts', file: 'src/data/blogPosts.ts', exportName: 'blogPosts' },
];

const countMismatches = [];
for (const spec of countSpecs) {
  const expected = siteCounts[spec.key];
  const actual = countExportedArray(spec.file, spec.exportName);
  if (typeof expected !== 'number' || typeof actual !== 'number' || expected !== actual) {
    countMismatches.push(`${spec.key} (siteMeta=${expected}, ${spec.file}#${spec.exportName}=${actual})`);
  }
}
if (countMismatches.length === 0) {
  pass('SITE_COUNTS 동기화', `${countSpecs.length}개 데이터셋 수치 100% 일치`);
} else {
  fail('SITE_COUNTS 동기화', `불일치: ${countMismatches.join(', ')}`);
}

// 1-B. Verify YScode category sub-counts in SITE_COUNTS
const ysSrc = fs.readFileSync(path.join(ROOT, 'src/data/yscodeData.ts'), 'utf8');
const actualClassroom = (ysSrc.match(/category:\s*'수업용'/g) || []).length;
const actualWork = (ysSrc.match(/category:\s*'업무용'/g) || []).length;
if (
  siteCounts.yscodeClassroomApps === actualClassroom &&
  siteCounts.yscodeWorkApps === actualWork
) {
  pass('YScode 세부 분류 수치', `수업용 ${actualClassroom}종 · 업무용 ${actualWork}종 일치`);
} else {
  fail(
    'YScode 세부 분류 수치',
    `불일치: classroom(${siteCounts.yscodeClassroomApps} vs ${actualClassroom}), work(${siteCounts.yscodeWorkApps} vs ${actualWork})`,
  );
}

// 2. Verify zero native alert/confirm/prompt calls in src/
const allTsFiles = walkFiles(SRC_DIR, ['.ts', '.tsx']);
const nativeDialogHits = [];
const NATIVE_DIALOGS = new Set(['alert', 'confirm', 'prompt']);

for (const full of allTsFiles) {
  const rel = path.relative(ROOT, full).replace(/\\/g, '/');
  const { sf } = parseTsFile(rel);
  function visit(node) {
    if (ts.isCallExpression(node)) {
      const expr = node.expression;
      const isDirect = ts.isIdentifier(expr) && NATIVE_DIALOGS.has(expr.text);
      const isWindow =
        ts.isPropertyAccessExpression(expr) &&
        ts.isIdentifier(expr.expression) &&
        (expr.expression.text === 'window' || expr.expression.text === 'globalThis') &&
        NATIVE_DIALOGS.has(expr.name.text);
      if (isDirect || isWindow) {
        const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
        nativeDialogHits.push(`${rel}:${line + 1} (${expr.getText(sf)})`);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
}
if (nativeDialogHits.length === 0) {
  pass('네이티브 대화상자 제거', 'alert / confirm / prompt 호출 0건');
} else {
  fail('네이티브 대화상자 제거', nativeDialogHits.join(', '));
}

// 2-B. Detect hardcoded site counts in UI strings (must come from SITE_COUNTS)
// Scans string literals, template literal text and JSX text via AST (comments are ignored).
// Blog MDX bodies and src/data are excluded. Add `count-literal-ok` on a line to allow an exception.
const COUNT_UNITS = {
  yscodeApps: ['종'],
  yscodeClassroomApps: ['종'],
  yscodeWorkApps: ['종'],
  learningGames: ['종'],
  teachingMaterials: ['종'],
  trainingMaterials: ['종', '개'],
  libraryKnowhow: ['종'],
  eduTools: ['종'],
  publications: ['권'],
  acappellaVideos: ['편'],
  blogPosts: ['편'],
  lecturesAndStages: ['회'],
  acappellaStages: ['회'],
};
const countPatterns = [];
for (const [key, units] of Object.entries(COUNT_UNITS)) {
  const value = siteCounts[key];
  if (typeof value !== 'number') continue;
  for (const unit of units) {
    countPatterns.push(new RegExp(`(?<![\\d.,])${value}\\+?\\s?${unit}`));
  }
}
countPatterns.push(/9[0-4]0\s?(여|\+)/);

const hardcodedCountHits = [];
for (const full of allTsFiles) {
  const rel = path.relative(ROOT, full).replace(/\\/g, '/');
  if (rel.startsWith('src/data/')) continue;
  const { sf, src } = parseTsFile(rel);
  const srcLines = src.split(/\r?\n/);
  function visit(node) {
    let text = null;
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) text = node.text;
    else if (ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) text = node.text;
    else if (ts.isJsxText(node)) text = node.getText(sf);
    if (text && countPatterns.some((re) => re.test(text))) {
      const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
      if (!srcLines[line].includes('count-literal-ok')) {
        hardcodedCountHits.push(`${rel}:${line + 1} "${text.trim().slice(0, 40)}"`);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
}
if (hardcodedCountHits.length === 0) {
  pass('하드코딩 수치 제거', '화면 문구의 콘텐츠 수치 100% SITE_COUNTS 참조');
} else {
  fail('하드코딩 수치 제거', hardcodedCountHits.join(', '));
}

// 3. Verify zero heavy data imports in global layout components
const GLOBAL_LAYOUT_FILES = [
  'src/app/layout.tsx',
  'src/components/Header.tsx',
  'src/components/Footer.tsx',
  'src/components/MobileBottomNav.tsx',
  'src/components/NewsBanner.tsx',
  'src/components/OnboardingTour.tsx',
  'src/components/ScrollToTopButton.tsx',
  'src/components/ClassroomFloatingHUD.tsx',
  'src/components/SplashScreen.tsx',
  'src/components/ChatBot.tsx',
];
const HEAVY_DATA_RE = /\/data\/(dummyData|yscodeData|libraryData|eduToolsData|teachingMaterialsData|trainingData|learningGamesData|blogPosts|cvData|showcaseData)\b/;
const heavyImportHits = [];

for (const rel of GLOBAL_LAYOUT_FILES) {
  if (!fs.existsSync(path.join(ROOT, rel))) continue;
  const { sf } = parseTsFile(rel);
  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
      const target = stmt.moduleSpecifier.text;
      if (HEAVY_DATA_RE.test(target) && !stmt.importClause?.isTypeOnly) {
        heavyImportHits.push(`${rel} -> ${target}`);
      }
    }
  }
}
if (heavyImportHits.length === 0) {
  pass('전역 레이아웃 경량 번들 유지', `${GLOBAL_LAYOUT_FILES.length}개 전역 컴포넌트 대용량 데이터 임포트 0건`);
} else {
  fail('전역 레이아웃 경량 번들 유지', heavyImportHits.join(', '));
}

// 4. Verify all <button> and <motion.button> elements specify type=
const tsxFiles = walkFiles(SRC_DIR, ['.tsx']);
const missingButtonTypeHits = [];
for (const full of tsxFiles) {
  const rel = path.relative(ROOT, full).replace(/\\/g, '/');
  const { sf } = parseTsFile(rel);
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const name = node.tagName.getText(sf);
      if (name === 'button' || name === 'motion.button') {
        const hasType = node.attributes.properties.some(
          (p) => ts.isJsxAttribute(p) && p.name.getText(sf) === 'type',
        );
        if (!hasType) {
          const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
          missingButtonTypeHits.push(`${rel}:${line + 1} <${name}>`);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
}
if (missingButtonTypeHits.length === 0) {
  pass('버튼 type 속성 접근성', `${tsxFiles.length}개 TSX 파일 누락 0건`);
} else {
  fail('버튼 type 속성 접근성', missingButtonTypeHits.join(', '));
}

// 5. Verify all fixed inset-0 modals use ModalPortal/createPortal (outside root allowlist)
const DIRECT_OVERLAY_ALLOWLIST = new Set([
  'src/components/ClassroomMorningDesk.tsx',
  'src/components/OnboardingTour.tsx',
  'src/components/SearchModal.tsx',
  'src/components/SplashScreen.tsx',
]);
const nonPortaledModalHits = [];
let portaledModalCount = 0;

for (const full of tsxFiles) {
  const rel = path.relative(ROOT, full).replace(/\\/g, '/');
  const src = fs.readFileSync(full, 'utf8');
  if (!src.includes('fixed inset-0')) continue;
  if (DIRECT_OVERLAY_ALLOWLIST.has(rel)) continue;
  if (src.includes('ModalPortal') || src.includes('createPortal')) {
    portaledModalCount += 1;
  } else {
    nonPortaledModalHits.push(rel);
  }
}
if (nonPortaledModalHits.length === 0) {
  pass('모달 포털(Stacking Context 격리)', `${portaledModalCount}개 모달 컴포넌트 100% 포털 렌더링`);
} else {
  fail('모달 포털(Stacking Context 격리)', `포털 미적용: ${nonPortaledModalHits.join(', ')}`);
}

// 6. Verify Next.js / @next/mdx version alignment & PWA manifest validity
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const nextVer = pkg.dependencies?.next;
const mdxVer = pkg.dependencies?.['@next/mdx'];
if (nextVer && mdxVer && nextVer === mdxVer) {
  pass('Next.js / @next/mdx 버전 정렬', `next@${nextVer} === @next/mdx@${mdxVer}`);
} else {
  fail('Next.js / @next/mdx 버전 정렬', `next=${nextVer}, @next/mdx=${mdxVer}`);
}

try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/manifest.json'), 'utf8'));
  const combinedPurpose = (manifest.icons || []).some((icon) => String(icon.purpose || '').includes('any maskable'));
  if (combinedPurpose) {
    fail('PWA manifest.json', 'any maskable 통합 선언이 남아 있습니다');
  } else {
    pass('PWA manifest.json', `유효한 JSON · 아이콘 ${manifest.icons?.length || 0}개 · 단축메뉴 ${manifest.shortcuts?.length || 0}개`);
  }
} catch (err) {
  fail('PWA manifest.json', err instanceof Error ? err.message : String(err));
}

// Summary output
console.log('\n=== YSSCHOOL Site Integrity Check ===');
for (const c of checks) {
  const icon = c.ok ? 'PASS' : 'FAIL';
  console.log(`[${icon}] ${c.label} - ${c.detail}`);
}

if (errors.length > 0) {
  console.error(`\nFailed ${errors.length} integrity check(s).`);
  process.exit(1);
}
console.log('\nAll integrity checks passed!\n');
