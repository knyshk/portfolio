"use client";

import { GitHubCalendar } from "react-github-calendar";

export default function GithubGraph() {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950 sm:p-4">
      <div className="flex min-w-max justify-center">
        <GitHubCalendar username="knyshk" colorScheme="light" blockSize={8} blockMargin={3} fontSize={11} />
      </div>
    </div>
  );
}
