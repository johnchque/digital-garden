import { visit, SKIP } from "unist-util-visit";
import type { Root, Element, ElementContent } from "hast";

// Markdown footnotes (`text[^1]` … `[^1]: the note`) as sidenotes.
//
// GFM already turns footnotes into a numbered reference and a "Footnotes"
// list at the end of the post. This copies each note in next to its
// reference, as a <span class="sidenote">, and leaves the list in place.
// global.css then picks one per screen: on wide screens the sidenotes sit
// in the empty margin right of the text, beside the line that cites them,
// and the list at the end is hidden; on narrow ones there is no margin, so
// the sidenotes are hidden and the list at the end is what's read. Only
// one of the two is ever displayed, so screen readers get each note once.
//
// Kept as plain Markdown footnotes so they preview in Obsidian as usual.

const isElement = (node: unknown): node is Element =>
	(node as Element)?.type === "element";

// A note's content, minus the ↩ link back to the text (pointless beside
// it), with its paragraphs turned into block-level spans: a sidenote sits
// inside the paragraph that cites it, where a <p> isn't allowed.
function noteContent(item: Element): ElementContent[] {
	const content: ElementContent[] = [];
	for (const child of item.children) {
		if (!isElement(child)) continue;
		const children = child.children.filter(
			(node) =>
				!(isElement(node) && node.properties?.dataFootnoteBackref !== undefined),
		);
		// The backref leaves a trailing space behind it.
		const last = children.at(-1);
		if (last?.type === "text") last.value = last.value.trimEnd();
		content.push({
			type: "element",
			tagName: "span",
			properties: { className: ["sidenote-paragraph"] },
			children: child.tagName === "p" ? children : [child],
		});
	}
	return content;
}

export function rehypeSidenotes() {
	return (tree: Root) => {
		// id of each note (`user-content-fn-1`) → its list item.
		const notes = new Map<string, Element>();
		visit(tree, "element", (node: Element) => {
			// GFM labels the list "Footnotes" for screen readers only, with a
			// class Tailwind never sees in Markdown. It's shown, as "Notes".
			if (node.tagName === "section" && node.properties?.dataFootnotes !== undefined) {
				const heading = node.children.find(
					(child): child is Element => isElement(child) && child.tagName === "h2",
				);
				if (heading) {
					heading.properties.className = [];
					heading.children = [{ type: "text", value: "Notes" }];
				}
			}
			if (node.tagName === "li" && String(node.properties?.id ?? "").includes("fn-")) {
				notes.set(String(node.properties.id), node);
			}
		});
		if (notes.size === 0) return;

		visit(tree, "element", (node: Element, index, parent) => {
			if (node.tagName !== "sup" || !parent || index == null) return;
			const ref = node.children.find(
				(child): child is Element =>
					isElement(child) && child.properties?.dataFootnoteRef !== undefined,
			);
			if (!ref) return;

			const id = String(ref.properties.href ?? "").replace(/^#/, "");
			const item = notes.get(id);
			if (!item) return;

			const number = ref.children
				.map((child) => (child.type === "text" ? child.value : ""))
				.join("");
			const sidenote: Element = {
				type: "element",
				tagName: "span",
				properties: { className: ["sidenote"] },
				children: [
					{
						type: "element",
						tagName: "span",
						properties: { className: ["sidenote-number"] },
						children: [{ type: "text", value: number }],
					},
					...noteContent(item),
				],
			};

			parent.children.splice(index + 1, 0, sidenote);
			return [SKIP, index + 2];
		});
	};
}
