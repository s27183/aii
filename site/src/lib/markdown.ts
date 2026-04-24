import MarkdownIt from 'markdown-it';
import GithubSlugger from 'github-slugger';

export type Section = {
	id: string;
	number: string | null;
	label: string;
	title: string;
	html: string;
	/** Position of the section as it appears in the source markdown (0..N-1).
	 *  Stable across languages and unaffected by post-parse reordering. */
	origIndex: number;
};

export type ParsedDoc = {
	title: string;
	subtitle: string;
	byline: string;
	sections: Section[];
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

function createMd(slugger: GithubSlugger): MarkdownIt {
	const md: MarkdownIt = new MarkdownIt({
		html: true,
		linkify: true,
		typographer: true,
		breaks: false
	});

	const defaultRender =
		md.renderer.rules.heading_open ||
		function (tokens, idx, options, _env, self) {
			return self.renderToken(tokens, idx, options);
		};

	md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
		const token = tokens[idx];
		const nextToken = tokens[idx + 1];
		const text = nextToken && nextToken.type === 'inline' ? nextToken.content : '';
		const id = slugger.slug(stripInlineMarkup(text));
		token.attrSet('id', id);
		return defaultRender(tokens, idx, options, env, self);
	};

	md.renderer.rules.table_open = () => `<div class="table-wrap"><table>`;
	md.renderer.rules.table_close = () => `</table></div>`;

	const defaultLinkOpen =
		md.renderer.rules.link_open ||
		function (tokens, idx, options, _env, self) {
			return self.renderToken(tokens, idx, options);
		};

	md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
		const token = tokens[idx];
		const href = token.attrGet('href') ?? '';
		const isExternal = /^(https?:)?\/\//i.test(href);
		if (isExternal) {
			token.attrSet('target', '_blank');
			token.attrSet('rel', 'noopener noreferrer');
		}
		return defaultLinkOpen(tokens, idx, options, env, self);
	};

	return md;
}

export function parseMarkdown(source: string): ParsedDoc {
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
		if (
			title &&
			!byline &&
			(line.startsWith('Prepared by') || /^Người soạn:/.test(line))
		) {
			byline = line.replace(/\*/g, '').trim();
		}
		if (line === '---' && title) {
			bodyStart = i + 1;
			break;
		}
	}

	const body = lines.slice(bodyStart).join('\n');
	const slugger = new GithubSlugger();
	const md = createMd(slugger);

	const chunks: { title: string; bodyMd: string }[] = [];
	let currentTitle: string | null = null;
	let currentLines: string[] = [];

	for (const line of body.split('\n')) {
		if (line.startsWith('## ')) {
			if (currentTitle !== null) {
				chunks.push({ title: currentTitle, bodyMd: currentLines.join('\n') });
			}
			currentTitle = line.slice(3).trim();
			currentLines = [];
		} else {
			currentLines.push(line);
		}
	}
	if (currentTitle !== null) {
		chunks.push({ title: currentTitle, bodyMd: currentLines.join('\n') });
	}

	const sections: Section[] = chunks.map((c, i) => {
		const stripped = stripInlineMarkup(c.title);
		const id = slugger.slug(stripped);
		const numMatch = stripped.match(/^(\d+)\.\s+(.+)$/);
		const number = numMatch ? numMatch[1] : null;
		const label = numMatch ? numMatch[2] : stripped;
		return {
			id,
			number,
			label,
			title: stripped,
			html: md.render(c.bodyMd),
			origIndex: i
		};
	});

	return { title, subtitle, byline, sections };
}
