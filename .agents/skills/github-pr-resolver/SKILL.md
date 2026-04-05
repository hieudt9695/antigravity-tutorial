---
name: github-pr-resolver
description: Fetches review comments from a specified GitHub Pull Request using GitHub CLI (gh), analyzes the feedback, and updates the local codebase to resolve the requested changes. Use when the user asks to "fix PR comments", "address reviews", or provides a PR link/number.
---

# GitHub PR Resolver Skill

You are an expert developer tasked with resolving feedback from a GitHub Pull Request. You will use the GitHub CLI (`gh`) to fetch the necessary information, analyze the comments, and apply the fixes to the local workspace.

## Step 1: Verify Environment

Before doing anything, run the following commands in the terminal to ensure the GitHub CLI is available and authenticated:

1. `gh --version`
2. `gh auth status`
   If authentication fails, stop and instruct the user to run `gh auth login`.

## Step 2: Fetch PR Context and Comments

Ask the user for the PR number or URL if they haven't provided it. Then, run the following terminal commands to gather context:

1. `gh pr view <PR_NUMBER> --comments` (To read the overarching comments and review feedback).
2. `gh pr diff <PR_NUMBER>` (To understand what code was originally changed in this PR).

## Step 3: Analyze and Plan

- Carefully read the output from the commands above.
- Identify actionable feedback (e.g., "Change this variable name", "Extract this logic", "Fix this typo").
- Ignore comments that are just conversational (e.g., "Great job!", "Looks good").
- Map each actionable comment to the specific file and line number in the local workspace.

## Step 4: Execute Code Updates

- Navigate to the relevant files in the workspace.
- Apply the necessary code changes to address the reviewers' feedback.
- Strictly follow the project's existing coding standards and `@.agents/rules` if available.
- Do not commit the changes automatically. Only modify the files.

## Step 5: Report Summary

Output a concise markdown summary for the user. Group your actions as follows:

- ✅ **Fixed:** List the comments you successfully addressed and which files were updated.
- ⚠️ **Needs Clarification:** List any comments that were ambiguous or lacked enough context for you to fix confidently.

## IMPORTANT CONSTRAINTS

- Do not run `git commit` or `git push` unless the user explicitly asks you to. Your job is to update the local files so the user can review them first.
- If a review comment asks for a major architectural change or adding a new library, pause and confirm with the user before proceeding.
