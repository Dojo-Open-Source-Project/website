import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { blogSchema } from "starlight-blog/schema";

export const collections = {
	docs: defineCollection({
		// Render Markdown with the active Expressive Code theme so the content
		// cache never stores HTML referencing an obsolete stylesheet hash.
		loader: glob({
			base: "./src/content/docs",
			pattern: "**/[^_]*.{markdown,mdown,mkdn,mkd,mdwn,md,mdx}",
			deferRender: true,
		}),
		schema: docsSchema({
			extend: (context) => blogSchema(context),
		}),
	}),
};
