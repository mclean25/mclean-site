import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { projects } from "../data/projects";

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://mclean.sh");
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const recipes = (await getCollection("recipes")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const url = (path: string) => new URL(path, origin).href;

  const postLines = posts.map((post) => {
    const desc = post.data.description ? `: ${post.data.description}` : "";
    return `- [${post.data.title}](${url(`/posts/${post.id}/`)})${desc}`;
  });

  const projectLines = projects.map(
    (project) => `- [${project.title}](${project.url}): ${project.description}`,
  );

  const recipeLines = recipes.map((recipe) => {
    const desc = recipe.data.description ? `: ${recipe.data.description}` : "";
    return `- [${recipe.data.title}](${url(`/recipes/${recipe.data.slug}/`)})${desc}`;
  });

  const content = `# Alex McLean

> Personal site of Alex McLean, a finance grad turned full-stack software engineer in Vancouver, Canada. He is a Lead Engineer at [Cozee](https://getcozee.ai), where he builds AI agents that help franchisors and franchisees communicate more clearly and get more done in less time.

## Pages

- [About](${url("/")}): Bio and background
- [Posts](${url("/posts/")}): Technical writing and notes
- [Projects](${url("/projects/")}): Personal software projects
- [Recipes](${url("/recipes/")}): Visual step-chart recipes
- [Contact](${url("/contact/")}): Email and social profiles
- [RSS Feed](${url("/rss.xml")}): XML feed of posts

## Posts

${postLines.join("\n")}

## Projects

${projectLines.join("\n")}

## Recipes

${recipeLines.join("\n")}

## Links

- GitHub: https://github.com/mclean25
- X: https://x.com/amclean25
- LinkedIn: https://www.linkedin.com/in/alexmclean25/
- Email: mailto:alex.mclean25@gmail.com
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
