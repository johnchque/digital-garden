import { visit } from "unist-util-visit";
import type { Root, Element } from "hast";

// Styles plain Markdown links (`[text](url)`) like the rest of the site's
// links: the `link` class, and for links to other sites a new tab with the
// external-link arrow, as on the home page. Runs last, so links that other
// plugins already turned into photos or videos are gone by then, and
// wikilinks, which carry their own class, are left alone. Footnote markers
// and back-references are styled on their own in global.css.
export function rehypeLinks() {
	return (tree: Root) => {
		visit(tree, "element", (node: Element) => {
			if (node.tagName !== "a") return;
			const props = (node.properties ??= {});
			if (props.className || "dataFootnoteRef" in props || "dataFootnoteBackref" in props) return;

			props.className = ["link"];
			if (/^https?:\/\//.test(String(props.href ?? ""))) {
				props.target = "_blank";
				props.rel = ["noopener", "noreferrer"];
			}
		});
	};
}
