import enSource from '../../../docs/ai-venture-plan.md?raw';
import viSource from '../../../docs/ai-venture-plan-vi.md?raw';
import { parseMarkdown, type ParsedDoc } from './markdown';

export type Lang = 'en' | 'vi';

/**
 * Remove the first <h3> sub-section from the "At a glance" section (§ 0).
 * In both EN and VI, the first h3 is the "Two-pillar overview" table, which
 * the dedicated pillars card (§ 3) already presents visually. Stripping it
 * here removes duplication from the hero-card modal without touching the
 * canonical markdown sources.
 */
function stripFirstH3Block(html: string): string {
	return html.replace(/<h3[^>]*>[\s\S]*?(?=<h3|$)/, '');
}

/**
 * Merge "§ 1 Executive framing" into "§ 3 The two-pillar foundation" and drop
 * the § 1 card. Executive framing is a two-paragraph restatement of the
 * two-pillar thesis — it reads as a prologue to § 3, so we prepend its HTML
 * to § 3's body. Source order is otherwise preserved, so the pillars card
 * still sits after "§ 2 Context assumed".
 *
 * Also strips the redundant two-pillar-overview subsection from the hero
 * modal (§ 0 At a glance), since the pillars card is the canonical home for
 * that overview.
 */
function reshape(doc: ParsedDoc): ParsedDoc {
	const exec = doc.sections.find((s) => s.number === '1');
	const pillars = doc.sections.find((s) => s.number === '3');
	const glance = doc.sections[0];
	if (!exec || !pillars || !glance) return doc;

	pillars.html = exec.html + pillars.html;
	glance.html = stripFirstH3Block(glance.html);

	return {
		...doc,
		sections: doc.sections.filter((s) => s !== exec)
	};
}

export const docs: Record<Lang, ParsedDoc> = {
	en: reshape(parseMarkdown(enSource)),
	vi: reshape(parseMarkdown(viSource))
};

/**
 * One-line, insight-forward summaries keyed by each section's position in the
 * source markdown (origIndex). Stable across languages and unaffected by
 * post-parse reshape(). Index 2 (§ 1 Executive framing) is intentionally
 * omitted — its content was merged into the pillars card.
 */
export const summaries: Record<Lang, Record<number, string>> = {
	en: {
		0: "The plan's thesis in thirty seconds — two pillars, one product line, three reference instances.",
		1: 'What this document argues and what it refuses to argue. Cost physics, not pricing.',
		3: 'The givens: team, Mindgap · ATP · Agent Rung, Innovation Centre siblings, Vietnamese market, BigSmall partnership.',
		4: 'Twelve structural properties. Three tiers of client engagement. Cross-venture synergy with cybersec and IoT.',
		5: 'What the venture can build that client self-build and freelancers cannot — a property-by-property comparison.',
		6: 'Pillar 1 catalogue with three readiness zones. Pillar 2 reference-architecture mobilisation — one-to-two-week scoping.',
		7: 'Two standing, one per-engagement. Six expansion roles — hired by workload triggers, not calendar.',
		8: 'Both pillars run a venture backend. Pillar-1 shared multi-tenant, pilot-measured. Pillar-2 ~$30/deliverable. QS quote anchors the salaries.',
		9: 'Seven AI-operating risks. Mitigations are engineering-operational — KB cadence, validator, deployment posture.',
		10: 'The entire plan in one page — feasibility claim in its shortest form.',
		11: 'Reference instances, Vietnamese regulatory context, Anthropic platform, and the claims original to this drafting.'
	},
	vi: {
		0: 'Luận điểm kế hoạch trong ba mươi giây — hai trụ cột, một dòng sản phẩm, ba phiên bản tham chiếu.',
		1: 'Tài liệu này tranh luận gì và từ chối tranh luận gì. Vật lý chi phí, không phải định giá.',
		3: 'Các đầu vào: đội ngũ, Mindgap · ATP · Agent Rung, các công ty anh em trong Trung tâm, thị trường Việt Nam, đối tác BigSmall.',
		4: 'Mười hai thuộc tính cấu trúc. Ba tầng dự án khách hàng. Synergy cross-venture với Cybersec và IoT.',
		5: 'Những gì công ty có thể xây mà khách hàng tự build và freelancer không thể — so sánh từng thuộc tính.',
		6: 'Catalogue Trụ cột 1 với ba vùng sẵn sàng. Sẵn sàng huy động Trụ cột 2 — scoping 1–2 tuần.',
		7: 'Hai thường trực, một theo dự án. Sáu vai trò mở rộng — tuyển theo trigger khối lượng công việc, không theo lịch.',
		8: 'Cả hai trụ cột đều chạy backend của công ty. Trụ cột 1 dùng chung đa tenant, đo trong pilot. Trụ cột 2 ~30 USD/kết quả. Báo giá QS neo mức lương.',
		9: 'Bảy rủi ro vận hành AI. Giảm thiểu là engineering-operational — chu kỳ KB, validator, deployment posture.',
		10: 'Toàn bộ kế hoạch trong một trang — tuyên bố khả thi ở dạng ngắn nhất.',
		11: 'Các phiên bản tham chiếu, bối cảnh pháp lý Việt Nam, nền tảng Anthropic, và các đóng góp gốc của kế hoạch này.'
	}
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
		next: 'Next',
		previous: 'Previous',
		readMore: 'Read section',
		openingDate: '24 April 2026',
		readTime: 'Reading time ~ 35 min',
		heroKicker: 'AI Venture under the Innovation Centre',
		heroTagline:
			'What we can build — an AI feasibility plan for agentic instruments and agentic systems.',
		download: 'Download DOCX',
		pillarOne: 'Pillar 1',
		pillarOneName: 'Agentic Instruments',
		pillarOneBlurb:
			'Thin skill interface on the client, 12-property instrument on a shared venture backend. IP stays server-side. Reference: Mindgap.',
		pillarTwo: 'Pillar 2',
		pillarTwoName: 'Agentic Systems',
		pillarTwoBlurb:
			'Bespoke venture backend per engagement. Regulated-industry audit, cyber-physical integration, cross-venture composition. References: ATP, Agent Rung.',
		planTitle: 'AI Plan'
	},
	vi: {
		language: 'Ngôn ngữ',
		theme: 'Giao diện',
		contents: 'Mục lục',
		light: 'Sáng',
		dark: 'Tối',
		menu: 'Mục lục',
		close: 'Đóng',
		next: 'Tiếp',
		previous: 'Trước',
		readMore: 'Đọc mục',
		openingDate: '24 tháng 4 năm 2026',
		readTime: 'Thời gian đọc ~ 35 phút',
		heroKicker: 'Công ty AI trong Trung tâm Đổi mới Sáng tạo',
		heroTagline:
			'Những gì chúng tôi có thể xây dựng — kế hoạch khả thi AI cho công cụ và hệ thống tác tử.',
		download: 'Tải DOCX',
		pillarOne: 'Trụ cột 1',
		pillarOneName: 'Công cụ AI tác tử',
		pillarOneBlurb:
			'Skill interface mỏng phía client, instrument 12 thuộc tính trên backend dùng chung của công ty. IP ở server. Tham chiếu: Mindgap.',
		pillarTwo: 'Trụ cột 2',
		pillarTwoName: 'Hệ thống AI tác tử',
		pillarTwoBlurb:
			'Backend riêng theo dự án. Audit ngành quy định, tích hợp cyber-physical, cross-venture. Tham chiếu: ATP, Agent Rung.',
		planTitle: 'Kế hoạch AI'
	}
} as const;

export type UiStrings = (typeof uiStrings)[Lang];
