export interface Project {
  title: string;
  url: string;
  description: string;
}

export const projects: Project[] = [
  {
    title: "Tadu",
    url: "https://taduapp.com",
    description:
      'An iOS app (formerly Prioritizer) that sorts your to-do list by asking a few quick "this or that" questions, so you always know what to do first',
  },
  {
    title: "wt",
    url: "https://github.com/micthiesen/wt",
    description:
      "A terminal UI for managing git worktrees, pull requests, and AI coding agents in one place",
  },
  {
    title: "workoutintervals.com",
    url: "https://workoutintervals.com",
    description:
      "A dead simple app I made for my fiancé that has configurable workout timers you can run",
  },
  {
    title: "Review Corral",
    url: "https://reviewcorral.com",
    description:
      "A Slack & GitHub bot made to handle pull-request notifications for small engineering teams much more efficiently",
  },
];
