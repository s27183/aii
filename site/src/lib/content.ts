import enSource from '../../../docs/ai-venture-plan.md?raw';
import viSource from '../../../docs/ai-venture-plan-vi.md?raw';
import { parseMarkdown, type ParsedDoc } from './markdown';

export type Lang = 'en' | 'vi';

export const docs: Record<Lang, ParsedDoc> = {
	en: parseMarkdown(enSource),
	vi: parseMarkdown(viSource)
};

export const uiStrings = {
	en: {
		language: 'Language',
		theme: 'Theme',
		contents: 'Contents',
		light: 'Light',
		dark: 'Dark',
		menu: 'Menu',
		close: 'Close',
		source: 'Source',
		twoPillars: 'Two pillars, one product line',
		pillarOne: 'Pillar 1',
		pillarOneName: 'Agentic Instruments',
		pillarOneBlurb:
			'Client-side Claude plugins built to 12 structural properties. Reference instance: Mindgap.',
		pillarTwo: 'Pillar 2',
		pillarTwoName: 'Agentic Systems',
		pillarTwoBlurb:
			'Remote MCP backends with multi-agent pipelines, tenanted identity, cross-venture composition. Reference instance: ATP.',
		shared: 'Shared',
		sharedList:
			'Vietnamese connector library · Reference architecture · Rendering contract · Validator discipline · Cybersec + IoT composition',
		jumpTo: 'Jump to section',
		openingDate: '24 April 2026',
		openSource: 'View Markdown source',
		readTime: 'Reading time ~ 35 min',
		heroKicker: 'AI Venture under the Innovation Centre',
		heroTagline:
			'What we can build — an AI feasibility plan for agentic instruments and agentic systems.',
		download: 'Download DOCX'
	},
	vi: {
		language: 'Ngôn ngữ',
		theme: 'Giao diện',
		contents: 'Mục lục',
		light: 'Sáng',
		dark: 'Tối',
		menu: 'Mục lục',
		close: 'Đóng',
		source: 'Nguồn',
		twoPillars: 'Hai trụ cột, một dòng sản phẩm',
		pillarOne: 'Trụ cột 1',
		pillarOneName: 'Công cụ AI tác tử',
		pillarOneBlurb:
			'Plugin Claude phía client, xây theo 12 thuộc tính cấu trúc. Phiên bản tham chiếu: Mindgap.',
		pillarTwo: 'Trụ cột 2',
		pillarTwoName: 'Hệ thống AI tác tử',
		pillarTwoBlurb:
			'Backend MCP từ xa với pipeline đa tác tử, định danh theo tenant, kết hợp giữa các công ty. Phiên bản tham chiếu: ATP.',
		shared: 'Dùng chung',
		sharedList:
			'Thư viện connector Việt Nam · Kiến trúc tham chiếu · Rendering contract · Kỷ luật validator · Tổng hợp Cybersec + IoT',
		jumpTo: 'Chuyển đến mục',
		openingDate: '24 tháng 4 năm 2026',
		openSource: 'Xem nguồn Markdown',
		readTime: 'Thời gian đọc ~ 35 phút',
		heroKicker: 'Công ty AI trong Trung tâm Đổi mới Sáng tạo',
		heroTagline:
			'Những gì chúng tôi có thể xây dựng — kế hoạch khả thi AI cho công cụ và hệ thống tác tử.',
		download: 'Tải DOCX'
	}
} as const;

export type UiStrings = (typeof uiStrings)[Lang];