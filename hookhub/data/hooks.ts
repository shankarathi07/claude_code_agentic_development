export type HookCategory =
  | "Security"
  | "Notifications"
  | "Formatting"
  | "Testing"
  | "Git"
  | "Logging"
  | "Productivity"
  | "Other";

export interface Hook {
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
}

export const hooks: Hook[] = [
  {
    name: "claude-code-guard",
    category: "Security",
    description:
      "Blocks dangerous shell commands (rm -rf, force pushes, curl | sh) before they reach a PreToolUse hook.",
    repoUrl: "https://github.com/hookhub-community/claude-code-guard",
  },
  {
    name: "prompt-injection-scanner",
    category: "Security",
    description:
      "Scans tool output and fetched web content for prompt-injection patterns and flags suspicious matches.",
    repoUrl: "https://github.com/hookhub-community/prompt-injection-scanner",
  },
  {
    name: "notify-on-stop",
    category: "Notifications",
    description:
      "Fires a desktop notification and sound when Claude finishes a turn or needs your attention.",
    repoUrl: "https://github.com/hookhub-community/notify-on-stop",
  },
  {
    name: "slack-ping",
    category: "Notifications",
    description:
      "Sends a Slack DM when a long-running task completes or a permission prompt is waiting.",
    repoUrl: "https://github.com/hookhub-community/slack-ping",
  },
  {
    name: "prettier-on-save",
    category: "Formatting",
    description:
      "Runs Prettier on any file Claude edits via a PostToolUse hook, keeping diffs clean automatically.",
    repoUrl: "https://github.com/hookhub-community/prettier-on-save",
  },
  {
    name: "eslint-autofix",
    category: "Formatting",
    description:
      "Applies eslint --fix after every edit so lint errors never accumulate across a session.",
    repoUrl: "https://github.com/hookhub-community/eslint-autofix",
  },
  {
    name: "run-tests-on-change",
    category: "Testing",
    description:
      "Watches edited files and reruns the nearest test suite, surfacing failures back to Claude immediately.",
    repoUrl: "https://github.com/hookhub-community/run-tests-on-change",
  },
  {
    name: "coverage-gate",
    category: "Testing",
    description:
      "Blocks commits when a PostToolUse hook detects test coverage has dropped below a configured threshold.",
    repoUrl: "https://github.com/hookhub-community/coverage-gate",
  },
  {
    name: "auto-commit",
    category: "Git",
    description:
      "Creates a checkpoint commit after each accepted edit so every step of a session is individually revertible.",
    repoUrl: "https://github.com/hookhub-community/auto-commit",
  },
  {
    name: "branch-namer",
    category: "Git",
    description:
      "Suggests and creates a conventionally named branch based on the task description at session start.",
    repoUrl: "https://github.com/hookhub-community/branch-namer",
  },
  {
    name: "session-audit-log",
    category: "Logging",
    description:
      "Writes every tool call and its arguments to a structured JSONL audit log for later review.",
    repoUrl: "https://github.com/hookhub-community/session-audit-log",
  },
  {
    name: "token-usage-tracker",
    category: "Logging",
    description:
      "Logs per-session token and cost usage to a local SQLite database for tracking spend over time.",
    repoUrl: "https://github.com/hookhub-community/token-usage-tracker",
  },
  {
    name: "todo-sync",
    category: "Productivity",
    description:
      "Mirrors Claude's TodoWrite list into a local markdown file so progress is visible outside the terminal.",
    repoUrl: "https://github.com/hookhub-community/todo-sync",
  },
  {
    name: "context-injector",
    category: "Productivity",
    description:
      "Injects recent Linear ticket details into the session context automatically based on the branch name.",
    repoUrl: "https://github.com/hookhub-community/context-injector",
  },
  {
    name: "emoji-blocker",
    category: "Other",
    description:
      "A tongue-in-cheek PostToolUse hook that strips emoji from generated code unless explicitly requested.",
    repoUrl: "https://github.com/hookhub-community/emoji-blocker",
  },
];
