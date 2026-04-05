---
description: step-by-step workflow to review a provided component, enforce TypeScript strictness, fix import paths, and optimize architecture based on our workspace rules.
---

# Title: Standardize and Refactor React Component

# Description: A step-by-step workflow to review a provided component, enforce TypeScript strictness, fix import paths, and optimize architecture based on our workspace rules.

## Steps:

1. **Code Analysis & Context Gathering:**
   - Read the provided file or code snippet.
   - Identify the primary purpose of the component or function.
   - Quietly review `@.agents/rules` to ensure you understand the current workspace standards before making any changes.

2. **Fix Imports & Module Paths:**
   - Scan all `import` statements.
   - Automatically convert any relative paths (e.g., `../../components/Button`) to the correct absolute paths (e.g., `@/components/Button`).
   - Ensure cross-package imports use the proper workspace namespace (e.g., `@my-workspace/ui`).

3. **Enforce TypeScript Strictness:**
   - Locate any implicit or explicit `any` types and replace them with properly defined `interface` or `type` aliases.
   - Ensure all component props and state variables have strict type definitions.
   - update normal function to arrow function

4. **Architecture & Readability Refactoring:**
   - If the component exceeds 100-150 lines, identify sections of the UI or business logic that can be extracted.
   - Extract complex logic into custom hooks (e.g., `use[Feature]Data.ts`).
   - If it's a Next.js App Router component, verify if it correctly utilizes Server Components. If it requires interactivity, ensure `"use client"` is placed only at the top of the file.

5. **Generate Output:**
   - First, output a brief bulleted list (max 4 bullets) explaining exactly what you refactored and why.
   - Second, output the fully refactored code block.
   - Do NOT output the entire file if the changes are very small; just provide the updated sections if applicable.
