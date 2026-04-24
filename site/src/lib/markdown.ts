import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';

export type TocEntry = {
	id: string;
	level: number;
	text: string;
	children: TocEntry[];
};

export type ParsedDoc = {
	html: string;
	toc: TocEntry[];
	title: string;
	subtitle: string;
	byline: string;
};

function stripInlineMarkup(md: string): string {
	return md
		.replace(/`([^`]+)`/g, '$1')
		.replace(/\*\*([^*]+)\*\*/g, '$1')
		.replace(/\*([^*]+)\*/g, '$1')
		.replace(/_([^_]+)_/g, '$1')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.trim();
}

export function parseMarkdown(source: string): ParsedDoc {
	const md: MarkdownIt = new MarkdownIt({
		html: true,
		linkify: true,
		typographer: true,
		breaks: false
	});

	const slugger = new GithubSlugger();
	const toc: TocEntry[] = [];
	const stack: TocEntry[] = [];

	const defaultRender =
		md.renderer.rules.heading_open ||
		function (tokens, idx, options, _env, self) {
			return self.renderToken(tokens, idx, options);
		};

	md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
		const token = tokens[idx];
		const nextToken = tokens[idx + 1];
		const level = parseInt(token.tag.slice(1), 10);
		const text = nextToken && nextToken.type === 'inline' ? nextToken.content : '';
		const id = slugger.slug(stripInlineMarkup(text));
		token.attrSet('id', id);

		if (level === 2 || level === 3) {
			const entry: TocEntry = { id, level, text: stripInlineMarkup(text), children: [] };
			while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
			if (stack.length === 0) {
				toc.push(entry);
			} else {
				stack[stack.length - 1].children.push(entry);
			}
			stack.push(entry);
		}

		return defaultRender(tokens, idx, options, env, self);
	};

	md.renderer.rules.table_open = () => `<div class="table-wrap"><table>`;
	md.renderer.rules.table_close = () => `</table></div>`;

	// Extract title, subtitle, byline from the opening lines.
	const lines = source.split('\n');
	let title = '';
	let subtitle = '';
	let byline = '';
	let bodyStart = 0;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();
		if (!title && line.startsWith('# ')) {
			title = line.slice(2).trim();
			continue;
		}
		if (title && !subtitle && line.startsWith('**') && line.endsWith('**')) {
			subtitle = line.slice(2, -2).trim();
			continue;
		}
		if (title && subtitle && !byline && line.startsWith('*') && line.endsWith('*')) {
			// tagline — skip for now; we use the first ** line as subtitle.
			continue;
		}
		if (title && line.startsWith('Prepared by') || (title && line.match(/^Người soạn:/))) {
			byline = line.replace(/\*/g, '').trim();
		}
		if (line === '---' && title) {
			bodyStart = i + 1;
			break;
		}
	}

	// Drop title block from body so we can render a custom hero.
	const body = lines.slice(bodyStart).join('\n');
	const html = md.render(body);

	return { html, toc, title, subtitle, byline };
}