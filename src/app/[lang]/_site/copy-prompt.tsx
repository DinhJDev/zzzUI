"use client";

import { useState } from "react";
import { Button } from "@/components/zero/button";
import { CheckIcon, CopyIcon } from "@/components/zero/icons";
import { SETUP_PROMPT } from "@/lib/agent-prompt";
import { usePick } from "@/lib/i18n/client";

/** Copies the setup prompt (lib/agent-prompt.ts), for pasting into a coding agent. */
export function CopyPrompt({
  variant = "secondary",
}: {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const [copied, setCopied] = useState(false);
  const { pick } = usePick();
  return (
    <Button
      variant={variant}
      onClick={async () => {
        await navigator.clipboard.writeText(SETUP_PROMPT);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied
        ? pick({ en: "Copied, paste it in", zh: "已复制，粘贴给它即可" })
        : pick({ en: "Copy the setup prompt", zh: "复制安装提示词" })}
    </Button>
  );
}
