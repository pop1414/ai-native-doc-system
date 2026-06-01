#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const repoRoot = process.cwd();
const manifestPath = path.join(repoRoot, ".claude-plugin", "plugin.json");
const skillsRoot = path.join(repoRoot, "skills");
const readmePath = path.join(repoRoot, "README.md");

const errors = [];

function fail(message) {
  errors.push(message);
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function rel(filePath) {
  return path.relative(repoRoot, filePath).replaceAll(path.sep, "/");
}

function walkFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function parseFrontmatter(markdown, filePath) {
  if (!markdown.startsWith("---\n") && !markdown.startsWith("---\r\n")) {
    fail(`${rel(filePath)}: missing YAML frontmatter`);
    return {};
  }

  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    fail(`${rel(filePath)}: unterminated YAML frontmatter`);
    return {};
  }

  const body = match[1];
  const frontmatter = {};

  for (const line of body.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) {
      frontmatter[match[1]] = match[2].trim();
    }
  }

  return frontmatter;
}

function ensureManifest() {
  if (!fs.existsSync(manifestPath)) {
    fail("missing .claude-plugin/plugin.json");
    return { skills: [] };
  }

  try {
    const manifest = JSON.parse(readText(manifestPath));
    if (!Array.isArray(manifest.skills)) {
      fail(".claude-plugin/plugin.json: skills must be an array");
      return { skills: [] };
    }
    return manifest;
  } catch (error) {
    fail(`.claude-plugin/plugin.json: invalid JSON (${error.message})`);
    return { skills: [] };
  }
}

function validateSkillPath(skillPath) {
  if (typeof skillPath !== "string") {
    fail(`manifest skill entry must be a string: ${String(skillPath)}`);
    return null;
  }

  if (!skillPath.startsWith("./skills/")) {
    fail(`manifest skill path must start with ./skills/: ${skillPath}`);
  }

  const resolved = path.resolve(repoRoot, skillPath);
  const relative = path.relative(repoRoot, resolved);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    fail(`manifest skill path escapes repo root: ${skillPath}`);
    return null;
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    fail(`manifest skill path does not exist or is not a directory: ${skillPath}`);
    return null;
  }

  return resolved;
}

function validateSkillDirectory(skillDir) {
  const skillName = path.basename(skillDir);
  const skillFile = path.join(skillDir, "SKILL.md");

  if (!fs.existsSync(skillFile)) {
    fail(`${rel(skillDir)}: missing SKILL.md`);
    return;
  }

  const markdown = readText(skillFile);
  const frontmatter = parseFrontmatter(markdown, skillFile);

  if (!frontmatter.name) {
    fail(`${rel(skillFile)}: missing frontmatter name`);
  } else if (frontmatter.name !== skillName) {
    fail(`${rel(skillFile)}: frontmatter name "${frontmatter.name}" does not match directory "${skillName}"`);
  }

  if (!frontmatter.description) {
    fail(`${rel(skillFile)}: missing frontmatter description`);
  }
}

function validateManifestCoverage(activeSkillDirs) {
  if (!fs.existsSync(skillsRoot)) {
    fail("missing skills directory");
    return;
  }

  const manifestNames = new Set(activeSkillDirs.map((skillDir) => path.basename(skillDir)));
  const rootSkillNames = fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  for (const skillName of rootSkillNames) {
    if (!manifestNames.has(skillName)) {
      fail(`skills/${skillName}: root skill directory is not listed in .claude-plugin/plugin.json`);
    }
  }

  if (!fs.existsSync(readmePath)) {
    fail("missing README.md");
    return;
  }

  const readme = readText(readmePath);
  for (const skillName of manifestNames) {
    if (!readme.includes(`\`${skillName}\``)) {
      fail(`README.md: active skill "${skillName}" is not mentioned in backticks`);
    }
  }
}

function validateForbiddenPatterns(activeSkillDirs) {
  const checks = [
    {
      pattern: /setup-matt-pocock-skills/g,
      message: "active skills must use setup-ai-document-system, not setup-matt-pocock-skills",
    },
    {
      pattern: /\.scratch/g,
      message: "active skills must use docs/features/<feature>/..., not .scratch",
    },
    {
      pattern: /GitHub issue 上|发布在 GitHub|GitHub issue 上的|gh issue/g,
      message: "GitHub-only issue wording belongs in setup-ai-document-system/issue-tracker-github.md",
      allow: new Set(["skills/setup-ai-document-system/issue-tracker-github.md"]),
    },
    {
      pattern: /commit message、ADR、issue/g,
      message: "prototype outcomes must be routed through PRD/Spec/Plan/Issue/ADR/CONTEXT layers, not generic commit-message notes",
    },
  ];

  for (const skillDir of activeSkillDirs) {
    for (const filePath of walkFiles(skillDir)) {
      const relative = rel(filePath);
      const text = readText(filePath);

      for (const check of checks) {
        if (check.allow?.has(relative)) {
          continue;
        }

        const matches = text.match(check.pattern);
        if (!matches) {
          continue;
        }

        fail(`${relative}: ${check.message} (${[...new Set(matches)].join(", ")})`);
      }
    }
  }
}

const manifest = ensureManifest();
const activeSkillDirs = [];
const seenSkillPaths = new Set();

for (const skillPath of manifest.skills) {
  if (seenSkillPaths.has(skillPath)) {
    fail(`duplicate manifest skill path: ${skillPath}`);
    continue;
  }
  seenSkillPaths.add(skillPath);

  const skillDir = validateSkillPath(skillPath);
  if (skillDir) {
    activeSkillDirs.push(skillDir);
  }
}

for (const skillDir of activeSkillDirs) {
  validateSkillDirectory(skillDir);
}

validateManifestCoverage(activeSkillDirs);
validateForbiddenPatterns(activeSkillDirs);

if (errors.length > 0) {
  console.error(`Skill validation failed with ${errors.length} issue(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Skill validation passed: ${activeSkillDirs.length} active skills checked.`);
