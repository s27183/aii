# Kế hoạch AI

**Công ty AI trong Trung tâm Đổi mới Sáng tạo**

*Những gì chúng tôi có thể xây dựng — kế hoạch khả thi về AI cho công cụ AI tác tử (agentic instruments) và hệ thống AI tác tử (agentic systems)*

Người soạn: Sơn · son@bigsmallai.com · 24 tháng 4 năm 2026

---

## Tóm lược

Biểu đồ và bảng dưới đây tóm tắt cấu trúc của kế hoạch. Mọi nội dung phía sau đều triển khai chi tiết một trong các ô này.

### Tổng quan hai trụ cột

| Trụ cột 1 — Công cụ AI tác tử (Agentic Instruments) | Trụ cột 2 — Hệ thống AI tác tử (Agentic Systems) |
| --- | --- |
| Plugin Claude vận hành phía client, được xây dựng theo 12 thuộc tính cấu trúc.<br><br>**Phiên bản tham chiếu:** Mindgap (marketing intelligence).<br><br>Chạy trên gói Claude Max của khách hàng — công ty không chịu chi phí tính toán tại thời điểm vận hành.<br><br>**Bán dưới dạng:** xây dựng + triển khai + đào tạo + bảo trì. | Backend MCP từ xa với pipeline đa tác tử, định danh theo tenant, kết hợp giữa các công ty thành viên.<br><br>**Phiên bản tham chiếu:** ATP (phân tích quản trị cho sàn crypto Việt Nam).<br><br>~10 USD/báo cáo × 3 lần lặp ≈ 30 USD/kết quả giao đến người dùng (chi phí tính toán).<br><br>**Bán dưới dạng:** xây dựng hệ thống + triển khai + đào tạo + vận hành. |

**Chia sẻ giữa hai trụ cột:** Thư viện connector cho thị trường Việt Nam · Kiến trúc tham chiếu · Rendering contract · Kỷ luật validator · Thành phần chéo với công ty Cybersecurity + IoT.

### Thông số chính của kế hoạch

| Trường | Nội dung |
| --- | --- |
| **Phạm vi kế hoạch này** | Tính khả thi về AI của việc xây dựng công cụ AI tác tử (Trụ cột 1) và hệ thống AI tác tử (Trụ cột 2) cho doanh nghiệp và cơ quan nhà nước tại Việt Nam, với bối cảnh: đội ngũ, hai phiên bản tham chiếu đã chạy thực tế (Mindgap, ATP), và năng lực Cybersecurity + IoT của Trung tâm Đổi mới Sáng tạo. Nhu cầu thị trường và chiến lược giá thuộc phạm vi kế hoạch kinh doanh, không thuộc kế hoạch này. |
| **Khung định hình** | Một dòng sản phẩm duy nhất ở hai mức độ phức tạp vận hành. Cả hai trụ cột vận hành một backend phía công ty nơi IP nhạy cảm cư trú (nguyên tắc bảo vệ IP); bề mặt phía client là một skill giao diện mỏng trong cả hai trường hợp. Backend Trụ cột 1 là đa-tenant chia sẻ; backend Trụ cột 2 là tuỳ chỉnh theo từng dự án. Instrument nâng cấp từ Trụ cột 1 lên Trụ cột 2 khi độ phức tạp backend đòi hỏi. |
| **Bối cảnh đầu vào** | Đội ngũ khởi điểm 3 người (2 thường trực, 1 theo từng dự án); ba phiên bản tham chiếu cấp production — Mindgap (Trụ cột 1, BigSmall), ATP (Trụ cột 2 backend, BigSmall), Agent Rung (Trụ cột 2 cyber-physical, Panalogy Lab); công ty Cybersecurity và IoT trong Trung tâm; thị trường Việt Nam là mặt bằng triển khai. Giả định có nhu cầu; không tranh luận về nhu cầu trong tài liệu này. |
| **Định nghĩa Instrument** | 12 thuộc tính cấu trúc — KB đã curate, luồng đa tác tử, calculator xác định, risk gate, rendering contract, cross-cutting references, validator, code hạ tầng hỗ trợ, deployment posture, connector (commodity + tuỳ chỉnh), web search tác tử chất lượng, tích hợp mô hình sinh. |
| **Mô hình khả năng xây dựng** | Trụ cột 1: catalogue với ba vùng sẵn sàng (sẵn sàng ngay, một-chu-kỳ, hai-chu-kỳ) và nguyên tắc triển khai production nhanh nhất có thể. Trụ cột 2: kiến trúc tham chiếu + sẵn sàng huy động, không phải danh sách sản phẩm. |
| **Đội ngũ khởi điểm** | AI Lead (Sơn — vai trò cấp Chief AI Officer, 1/3 tải danh nghĩa nhưng output ≈ full-FTE, 120 triệu VND/tháng, mức đối tác BigSmall) + Agentic AI Dev (toàn thời gian, do BigSmall cử, 50 triệu VND/tháng theo mức tối thiểu senior full-stack Việt Nam, kiêm PO) + Bằng (Software Architect BigSmall, tính theo dự án cho công việc Trụ cột 2, 30 triệu VND/tháng, không phải chi phí thường xuyên của công ty). Tất cả các con số truy xuất từ báo giá dự án QS của Bằng. Các trigger tuyển dụng được nêu cho PO, dev thứ hai, KB lead, deployment engineer, backend engineer, security engineer. |
| **Cơ sở chi phí** | Khách hàng gánh Claude Max (100 USD/tháng) cho skill giao diện mỏng; công ty vận hành backend nơi phần thực chất của instrument cư trú. Chi phí tính toán Trụ cột 2 ≈ 30 USD/kết quả giao (quan sát từ ATP, hệ số lặp 3× trên ~10 USD/báo cáo). Chi phí tính toán Trụ cột 1 thấp hơn đáng kể (backend đa-tenant chia sẻ) — sẽ được đo trong pilot. |
| **Cross-venture** | Công ty Cybersecurity = bề mặt tin cậy phía client + quản lý định danh/audit phía server cho Trụ cột 2. Công ty IoT = tích hợp thế giới vật lý + telemetry/actuation cho Trụ cột 2. |
| **Đối tác BigSmall** | Mindgap và ATP được trích dẫn như portfolio của BigSmall — bằng chứng cho năng lực đã được chứng minh của đội, không phải tài sản mà công ty sở hữu. BigSmall mang đến cho đối tác: brain power đã được chứng minh, nhân lực (Sơn, Agentic Dev, Bằng), và cơ sở chi phí thấp cho các dự án như báo giá QS. Đổi lại, BigSmall dự kiến nắm cổ phần lớn trong công ty AI. Các điều khoản cổ phần, điều khoản license IP, và quản trị nằm ngoài phạm vi kế hoạch này. |
| **Ngoài phạm vi** | Định giá, đóng gói gói dịch vụ, mục tiêu doanh thu, ước lượng thị trường, go-to-market, định vị cạnh tranh trên thị trường, và các điều khoản cổ phần/quản trị giữa các công ty thuộc phạm vi kế hoạch kinh doanh. Kế hoạch này chỉ cung cấp đầu vào về tính khả thi AI. |

---

## Phạm vi tài liệu

Đây là một Kế hoạch AI. Tài liệu trả lời một câu hỏi duy nhất: với bối cảnh hiện có — đội ngũ khởi điểm 3 người (2 thường trực, 1 theo từng dự án), hai phiên bản tham chiếu đã chạy thực tế ở mức production (Mindgap, ATP) được trích dẫn như portfolio của BigSmall, và một Trung tâm Đổi mới Sáng tạo có sẵn công ty Cybersecurity và công ty IoT — công ty AI có thể xây dựng, triển khai, và bảo trì công việc AI nào một cách khả thi, và chi phí vận hành ra sao? Đó là câu hỏi tính khả thi AI mà tác giả được giao xử lý.

Kế hoạch này không phải là, và không đưa ra, một kế hoạch kinh doanh. Tài liệu này không tranh luận về nhu cầu thị trường, không đề xuất giá bán, không đặt mục tiêu doanh thu, không xác định biên lợi nhuận, không xây dựng lộ trình go-to-market, không ước lượng quy mô thị trường, và không đưa ra các lập trường định vị cạnh tranh. Đó là phạm vi của kế hoạch kinh doanh và trách nhiệm của đội làm kế hoạch kinh doanh. Khi tài liệu này đề cập đến chi phí, đó là vật lý chi phí (chi phí để sản xuất ra một thứ gì đó), không phải định giá (mức tính cho khách hàng). Khi tài liệu đề cập đến các hạng (tier) khách hàng hoặc lớp công cụ, đó là về khả năng xây dựng và khác biệt kỹ thuật, không phải về phân khúc thị trường.

Bốn tham chiếu cụ thể neo kế hoạch này. Mindgap, plugin marketing intelligence, được trích dẫn như phiên bản tham chiếu đầu tiên của một Công cụ AI tác tử Trụ cột 1. ATP (Agentic Transaction Platform, atp.bigsmallai.com), backend phân tích quản trị cho sàn crypto Việt Nam, được trích dẫn như phiên bản tham chiếu đầu tiên của một Hệ thống AI tác tử Trụ cột 2. Agent Rung (agentrung.ai), hệ thống AI tác tử đầu tiên thuộc loại này có khả năng tự động kết nối đến PLC thực tế để chẩn đoán và khắc phục sự cố, được trích dẫn như phiên bản tham chiếu đầu tiên của một hệ thống AI tác tử cyber-physical — vùng Trụ cột 2 kết hợp lập luận AI với actuation thế giới vật lý. Mindgap và ATP là sản phẩm first-party của BigSmall AI; Agent Rung là sản phẩm first-party của Panalogy Lab. Cả ba đều đã đưa vào sản xuất và được trích dẫn ở đây như bằng chứng portfolio cho năng lực đã được chứng minh của đội qua các tầng skill, backend, và cyber-physical — chúng không phải là IP đã được chuyển giao cho công ty AI. Tham chiếu thứ tư, neo mô hình chi phí xuyên suốt, là báo giá dự án QS của Bằng (dự án Khảo sát Chất lượng bất động sản đã mở đầu cuộc trao đổi này), cấu trúc đội ngũ và cơ sở chi phí của báo giá này là nguồn thực nghiệm cho các con số lương và chi phí dự án ở mục 6 và 7. Xem mục 2.6 để rõ cách dự án QS định hình kế hoạch và mục 2.7 để rõ cách giả định đối tác BigSmall.

---

## 1. Khung định hình

Công ty AI sản xuất công việc AI cho doanh nghiệp và cơ quan nhà nước Việt Nam theo hai trụ cột, về mặt cấu trúc, là một dòng sản phẩm duy nhất ở hai mức độ phức tạp vận hành.

- **Trụ cột 1 — Công cụ AI tác tử (Agentic Instruments).** Các năng lực tác tử được tuỳ biến và bản địa hoá, triển khai cho khách hàng, đào tạo vào quy trình của khách hàng, và bảo trì theo chu kỳ phát hành. Bề mặt phía client là một skill giao diện mỏng; công ty vận hành một backend nơi IP nhạy cảm của instrument cư trú.
- **Trụ cột 2 — Hệ thống AI tác tử (Agentic Systems).** Các dự án theo yêu cầu với độ phức tạp vận hành cao hơn một instrument Trụ cột 1 — backend tuỳ chỉnh theo từng dự án, quản lý trạng thái sâu hơn, audit cho ngành được quy định, kết hợp cross-venture với các công ty Cybersecurity và IoT, tích hợp thế giới vật lý. Cùng tư thế kiến trúc với Trụ cột 1; vận hành đòi hỏi nhiều hơn.

Hai trụ cột chia sẻ chung một kỷ luật kỹ thuật, một thư viện connector, một kiến trúc tham chiếu, và một nguyên tắc bảo vệ IP không thoả hiệp: tài sản trí tuệ nhạy cảm của công ty — knowledge base đã curate, thiết kế đa tác tử, logic calculator, rubric và prompt, template render, quy tắc validator — cư trú trên backend MCP từ xa của công ty, không phải trong môi trường khách hàng. Bề mặt phía client là một skill giao diện mỏng gọi đến backend qua một protocol đã xác thực. Cách phân chia chính xác giữa client và server, và các chi tiết vận hành của backend, là quyết định triển khai theo từng instrument; điều bất biến là IP của công ty không ship vào trong môi trường khách hàng.

Sự phân biệt giữa hai trụ cột vì vậy là độ phức tạp vận hành của backend, không phải có hay không có backend. Một instrument có độ phức tạp backend vượt khỏi vận hành Trụ cột 1 sẽ nâng cấp thành dự án Trụ cột 2 thông qua hạ tầng chia sẻ này, không phải bằng cách xây dựng lại từ đầu.

---

## 2. Bối cảnh kế hoạch giả định

Kế hoạch này lấy những điều sau đây làm đầu vào cho trước. Đây là bối cảnh mà AI Lead được giao xây dựng kế hoạch, và lập luận về tính khả thi trong các mục 3 đến 8 dựa trên chúng.

### 2.0 Vì sao việc ứng dụng AI là tất yếu trong doanh nghiệp và cơ quan nhà nước Việt Nam

Kế hoạch không tranh luận về nhu cầu thị trường — đó là phạm vi của kế hoạch kinh doanh. Nhưng lập luận về tính khả thi dựa trên một sự thật cấu trúc: việc ứng dụng AI trong doanh nghiệp và cơ quan nhà nước Việt Nam đã đang diễn ra, được thúc đẩy bởi sáu lực mà công việc của công ty được định vị bên trong. Các lực này được trình bày ngắn gọn ở đây như bối cảnh chứ không phải lập luận thương mại; kế hoạch kinh doanh sẽ định lượng chúng.

- **Kinh tế.** Gói Claude Max 100 USD/tháng cung cấp truy cập liên tục vào một tác tử đa năng có thể gọi các custom skill, đọc tài liệu, search web, và phối hợp với các hệ thống đã kết nối. So sánh chi phí trong vận hành không còn là "phần mềm vs thủ công" mà là "người vận hành có hỗ trợ tác tử vs người vận hành không có hỗ trợ." Khoảng cách chi phí minh bạch và nhỏ, và đã được tính vào cách doanh nghiệp Việt Nam suy nghĩ về tuyển dụng và công cụ trong năm 2026.
- **Quản lý.** Doanh nghiệp Việt Nam do chủ điều hành và doanh nghiệp tầm trung thường vận hành với tầng quản lý trung gian mỏng và tài liệu hoá quy trình yếu. Một công cụ AI tác tử được thiết kế tốt buộc tài liệu hoá quy trình phải tồn tại như một sản phẩm phụ của việc xây dựng. Các tầng quản lý vốn từng kháng cự SOP chính thức sẽ chấp nhận khi nó đến dưới dạng một công cụ làm việc thay vì một bài tập tuân thủ.
- **Công nghệ.** Các hệ thống AI tác tử ngồi trên stack mà doanh nghiệp đã có — Zalo, Excel, một ERP, tài liệu tiếng Việt — và không đòi hỏi migration. Việc ứng dụng không gây gián đoạn ở tầng hạ tầng, nghĩa là cánh cổng là cho-phép-triển-khai, không phải cho-phép-thay-thế-platform. Khả năng tiếng Việt của Claude nâng trần địa phương lên cao hơn.
- **Văn hoá-ngôn ngữ.** Doanh nghiệp Việt Nam vận hành bằng tiếng Việt — giao tiếp khách hàng, hợp đồng, kê khai thuế, trao đổi nội bộ. Các plugin tiếng-Anh-trước generic không đáp ứng thực tế này. Các instrument được build từ ngữ cảnh sơ cấp Việt Nam — văn bản pháp luật Việt Nam, knowledge base chuẩn-mực-văn-hoá Việt Nam, quy ước vận hành Việt Nam — có lợi thế cấu trúc theo những cách mà việc cải tiến model generic không khép lại được.
- **Quy định và chính sách.** Nhà nước Việt Nam là một bên tham gia tích cực vào đường cong ứng dụng AI thông qua Chiến lược Quốc gia về AI đến 2030, chương trình chuyển đổi số quốc gia, và các sáng kiến AI trong khu vực công. Ở phía ràng buộc, Luật An ninh mạng và Nghị định Bảo vệ Dữ liệu Cá nhân (Nghị định 13/2023) định hướng việc ứng dụng vào các nhà cung cấp có thể chứng minh kỷ luật kỹ thuật — triển khai cấp instrument với KB đã curate, audit trail, và định danh theo tenant được ưu tiên hơn các skill ứng biến.
- **Địa-chính-trị và cấu trúc thị trường.** Việt Nam là bên hưởng lợi từ sự tái cấu trúc chuỗi cung ứng và là một bên tham gia vào các cấu trúc thương mại ASEAN/APAC. Các doanh nghiệp Việt Nam cạnh tranh trong khu vực phải đối mặt với áp lực ứng dụng đến từ ngoài đất nước — khách hàng và đối tác trong khu vực ngày càng kỳ vọng vận hành chất lượng, dịch vụ, và tuân thủ có hỗ trợ AI. Các instrument được curate cho thực tế pháp lý, văn hoá, và vận hành của Việt Nam cũng phục vụ vận hành Việt-kiều và vận hành tiếng Việt khắp khu vực, mở rộng mặt bằng triển khai vượt khỏi biên giới quốc gia.

Sáu lực này kết hợp lại thành một thị trường mà ở đó doanh nghiệp và cơ quan nhà nước Việt Nam sẽ ứng dụng năng lực tác tử ở quy mô lớn trong vài năm tới. Nhiệm vụ của công ty không phải là tạo ra nhu cầu này; mà là đến với kỷ luật kỹ thuật mà phần còn lại của kế hoạch quy định.

### 2.1 Đội ngũ

Đội ngũ khởi điểm 3 người — 2 thường trực, 1 theo từng dự án. Hai thành viên thường trực là AI Lead (Sơn — ở tải danh nghĩa 1/3 nhưng có output tương đương full-FTE) và Agentic AI Dev (toàn thời gian, kiêm vai trò Product Owner). Thành viên theo từng dự án là Bằng (Software Architect, do BigSmall cử, rút vào cho công việc backend Trụ cột 2 ở mức tham chiếu báo giá QS — không phải headcount thường trực của công ty, được tính vào mỗi dự án Trụ cột 2 đòi hỏi kiến trúc). Mở rộng tuyển dụng theo trigger khối lượng công việc, xem mục 6.

### 2.2 Phiên bản tham chiếu

Ba phiên bản tham chiếu cấp production neo kế hoạch, mỗi phiên bản chứng minh kỷ luật kỹ thuật của đội ở một vùng khác nhau của cảnh quan hệ thống AI tác tử:

- **Mindgap** (plugin marketing intelligence, v0.16.1, KB v2026.04-r3) — phiên bản tham chiếu đầu tiên của một Công cụ AI tác tử Trụ cột 1, đã đưa vào sản xuất dưới dạng sản phẩm first-party của BigSmall AI. Kiến trúc là chỗ neo thực nghiệm cho định nghĩa 12 thuộc tính ở mục 3.1.
- **ATP** (Agentic Transaction Platform, atp.bigsmallai.com) — phiên bản tham chiếu đầu tiên của một Hệ thống AI tác tử Trụ cột 2 (phân tích quản trị gắn backend cho sàn crypto Việt Nam), đã đưa vào sản xuất dưới dạng sản phẩm first-party của BigSmall AI. Kiến trúc là chỗ neo thực nghiệm cho kiến trúc tham chiếu ở mục 3.2.
- **Agent Rung** (agentrung.ai) — hệ thống AI tác tử đầu tiên thuộc loại này có khả năng tự động kết nối đến một PLC (Programmable Logic Controller) thực tế, đọc trạng thái trực tiếp, hình thành giả thuyết, xác minh với phần cứng, và đề xuất hoặc thực hiện các write thay đổi trạng thái thế giới vật lý. Chứng minh năng lực của đội ở vùng cyber-physical Trụ cột 2 — lập luận AI kết hợp với actuation thế giới vật lý, cùng mô thức mà các dự án AI × IoT cross-venture của Trung tâm sẽ build trên. Sản phẩm first-party của Panalogy Lab, đã đưa vào sản xuất.

Cả ba phiên bản tham chiếu đều vẫn là tài sản của phòng nghiên cứu gốc (BigSmall AI cho Mindgap và ATP; Panalogy Lab cho Agent Rung) và được trích dẫn ở đây như bằng chứng portfolio về năng lực đã được chứng minh. Các instrument Trụ cột 1 và hệ thống Trụ cột 2 của chính công ty là các build mới được sản xuất theo cùng kỷ luật kỹ thuật.

### 2.3 Cấu thành của Trung tâm Đổi mới Sáng tạo

Công ty AI vận hành song song với một công ty Cybersecurity và một công ty IoT đã có trong Trung tâm. Kế hoạch này giả định cả hai đều sẵn sàng làm đầu vào cấu trúc cho các dự án của công ty AI — không phải dưới dạng cross-sell tuỳ chọn — và phân tích khả thi ở mục 3.3 (synergy) cũng như ở mục 4 (khác biệt kỹ thuật) và 5.4 (Trụ cột 2) đều dựa trên giả định đó.

### 2.4 Mặt bằng triển khai

Doanh nghiệp và cơ quan nhà nước Việt Nam là mặt bằng triển khai chính, với ngôn ngữ tiếng Việt, bối cảnh pháp lý Việt Nam, quy ước vận hành Việt Nam, và stack ERP/e-invoice/messaging nội địa (MISA, Bravo, Fast, Effect; e-invoice MISA/Viettel/FPT; Zalo) là những hệ thống thực mà các instrument của công ty phải tích hợp vào.

### 2.5 Ngoài phạm vi — nhu cầu và thương mại

Nhu cầu thị trường về ứng dụng AI tại Việt Nam — có hay không, lớn cỡ nào, tăng trưởng nhanh thế nào, và do lực nào thúc đẩy — không được tranh luận trong kế hoạch này. Kế hoạch này giả định nhu cầu tồn tại; việc nhu cầu có đủ hay không, phân khúc ra sao, và chuyển đổi thành doanh thu như thế nào thuộc phạm vi kế hoạch kinh doanh. Định giá, đóng gói gói, biên lợi nhuận, mục tiêu doanh thu, và go-to-market cũng nằm ngoài phạm vi.

### 2.6 Nguồn gốc của kế hoạch này

Kế hoạch này không bắt đầu như một bài tập trừu tượng. Nó bắt đầu từ một đề nghị dự án cụ thể: chị Hằng (người đang xây dựng Trung tâm Đổi mới Sáng tạo) liên hệ với Bằng (đồng sáng lập BigSmall AI) để xin báo giá cho một hệ thống AI tác tử hỗ trợ công việc Khảo sát Chất lượng (Quality Survey — QS) của công ty bất động sản của chị.

> **Nguyên văn báo giá của Bằng (giữ nguyên giọng văn gốc):**
>
> Hi c Hằng ơi, về dự án áp dụng AI vào QS, em tính sơ như thế này ạ
>
> MVP:
> 1. upload file design
> 2. Bóc tách khối lượng vật tư và công việc
> 3. AI tạo thành các gói thầu bao gồm: khối lượng vật tư, tự động khảo sát giá thị trường
> 4. AI Recommend theo mức giá dự kiến
>
> Thời gian:
> 1. 2 tháng đầu tiên PO sẽ làm việc với team QS + kỹ sư trưởng để nắm vấn đề, quy trình, expectation
> 2. Cũng 2 tháng đó, team chuẩn bị cấu trúc phần mềm, AI, server, flow
> 3. Sau 2 tháng define ra khối lượng công việc như trên MVP cho 3-4 tháng tiếp theo
> 4. tháng thứ 3 đến tháng thứ 6: hoàn thành MVP
>
> Nhân sự:
> 1. AI: a Sơn
> 2. Software architect: em Bằng
> 3. dev phần mềm: PO + 2 dev + 1 QC
>
> Chi phí:
> 1. Theo như ở trên thì tụi e tính toán chi phí gốc (ko có bao gồm tiền lời) là:
> 2. A sơn = 120 × 6 tháng = 720tr
> 3. Em: 30 × 6 tháng = 180tr
> 4. Dev: PO 45tr × 6 tháng + 2 dev × 40 × 4 tháng + 1 QC × 20 × 4 tháng = 270 + 320 + 60 = 690tr
> 5. Tổng là 1 tỉ 590tr.
>
> Tổng hợp:
> Tụi e cũng muốn tham gia cái này ở dạng partner hơn nên package em tính sẽ là:
> 1. Chi phí 1.2 tỉ
> 2. Thời gian: 6 tháng
> 3. Equity cho BigSmall: 30-50% của dự án này

Từ một dự án đơn lẻ này, kế hoạch khái quát hoá. Công việc QS là một Hệ thống AI tác tử Trụ cột 2 — gắn backend, chuyên ngành, có khả năng kết hợp giữa các công ty. Thay vì xem nó như một dự án một lần, kế hoạch đề xuất Trung tâm Đổi mới Sáng tạo thành lập một công ty AI để thực hiện lớp công việc này một cách lặp lại — xây dựng các instrument phía Claude (Trụ cột 1) và hệ thống AI tác tử backend (Trụ cột 2) cho những khách hàng như chị Hằng và xa hơn. Một workshop với đội marketing của chị Hằng sử dụng Mindgap (phiên bản tham chiếu Trụ cột 1 của công ty) đã xác nhận lớp instrument này có giá trị ngay lập tức cho vận hành của chị. Do đó báo giá QS là điểm neo cho vật lý chi phí Trụ cột 2 xuyên suốt kế hoạch này (xem mục 7.2 và 7.5).

Tác giả được đề nghị soạn kế hoạch về trụ cột AI của Trung tâm. Tác giả đã trao đổi rõ ràng rằng đề bài không phải là một kế hoạch kinh doanh — định giá, mô hình doanh thu, chiến lược thị trường, và định vị thương mại không nằm trong phạm vi ở đây và thuộc về kế hoạch kinh doanh.

### 2.7 Đối tác BigSmall — giả định cấu trúc

Bức tranh đội ngũ và chi phí của kế hoạch dựa trên giả định về một mối quan hệ đối tác giữa công ty AI và BigSmall AI. BigSmall không chuyển giao quyền sở hữu IP cho công ty. Những gì đối tác mang lại cho công ty, và những gì BigSmall đặt lên bàn, là những điều sau:

- **Năng lực đã được chứng minh**, thể hiện qua portfolio của BigSmall — Mindgap và ATP, đang chạy production hôm nay. Chúng được trích dẫn xuyên suốt kế hoạch như các phiên bản tham chiếu để cho thấy đội ngũ có thể build các artefact cấp instrument và cấp system thuộc lớp mô tả ở mục 3 và 4. Mindgap và ATP vẫn là tài sản của BigSmall; các instrument Trụ cột 1 và hệ thống Trụ cột 2 của chính công ty là công việc mới do đội của công ty build theo cùng kỷ luật kỹ thuật mà các phiên bản tham chiếu đã chứng minh.
- **Nhân lực** — Sơn với vai trò AI Lead (một principal gắn với BigSmall; mức 120 triệu VND/tháng truy xuất từ báo giá dự án QS của Bằng và phản ánh mức đối tác BigSmall, không phải mức chuẩn quốc tế arms-length), Agentic AI Dev do BigSmall cử ở mức tối thiểu thị trường Việt Nam, và năng lực Software Architect của Bằng sẵn sàng theo từng dự án cho công việc Trụ cột 2 (tính theo báo giá QS — xem mục 7.5).
- **Một cơ sở chi phí thấp** cho các dự án của công ty, được chứng minh bởi chính báo giá dự án QS — cơ sở chi phí 1,59 tỉ VND trong 6 tháng cho một build Trụ cột 2 sáu người, chỉ khả thi vì BigSmall là đối tác có lợi ích gắn liền, không phải nhà cung cấp arms-length.

Đổi lại năng lực đã được chứng minh, nhân lực, và cơ sở chi phí ưu đãi này — brain power mà portfolio BigSmall chứng minh, chứ không phải sự chuyển giao bản thân Mindgap hay ATP — BigSmall dự kiến nắm cổ phần lớn trong công ty AI. Các chi tiết về sắp xếp cổ phần, điều khoản quản trị, điều khoản license IP hoặc sử dụng tham chiếu giữa BigSmall và công ty, và khuôn khổ thương mại giữa các công ty nằm ngoài phạm vi kế hoạch AI này và do kế hoạch kinh doanh cùng cấu trúc của Trung tâm quyết định. Kế hoạch này chỉ ra mối quan hệ đối tác như một giả định cấu trúc để người đọc hiểu rằng (a) mức chi phí thấp trên đầu người ở đây là mức ưu đãi đối tác phụ thuộc vào việc sắp xếp cổ phần được thực hiện, và (b) Mindgap và ATP được trích dẫn như bằng chứng năng lực, không phải tài sản mà công ty sở hữu.

---

## 3. Nền tảng hai trụ cột

### 3.1 Trụ cột 1 — Công cụ AI tác tử (Agentic Instruments)

Một Công cụ AI tác tử (agentic instrument) là một hệ thống mà bề mặt đối mặt người dùng là một skill Claude giao diện mỏng và phần thực chất — IP nhạy cảm, knowledge đã curate, logic đa tác tử, tính toán xác định, template render — cư trú trên backend MCP từ xa của công ty (theo nguyên tắc bảo vệ IP ở mục 1). Instrument mang theo 12 thuộc tính cấu trúc sau đây; những thuộc tính này mô tả hệ thống nhìn-toàn-thể, không chỉ mô tả file skill phía client. Mindgap — plugin marketing intelligence của BigSmall — là phiên bản tham chiếu đầu tiên của lớp này trong bối cảnh đối tác; định nghĩa 12 thuộc tính là sự khái quát hoá rút ra từ kiến trúc của Mindgap. Mindgap vẫn là công việc của BigSmall, hiện đang được tái cấu trúc để phù hợp với nguyên tắc bảo vệ IP khi chuyển sang triển khai thương mại; các instrument Trụ cột 1 của chính công ty là công việc mới do đội của công ty build theo cùng kỷ luật.

#### Mười hai thuộc tính

1. **Knowledge base đã curate, có versioning.** Kho dữ liệu domain mà instrument đọc nhưng khách hàng không viết lại, đánh số phiên bản theo lịch, có chu kỳ review, fail-close hoặc fail-soft theo thị trường. Thư mục `knowledge/` của Mindgap (VERSION 2026.04-r3, thư viện norm Việt Nam và Trung Quốc, cộng các floor rule toàn cục) là tham chiếu.
2. **Luồng đa tác tử được thiết kế.** Các sub-agent chuyên biệt được dispatch song song với cô lập persona — mỗi sub-agent có context window, ngân hàng câu hỏi, và lens riêng. Mindgap fan out năm sub-agent (perception, context, decision, agent, mediation) từ một task duy nhất.
3. **Calculator xác định.** Code thuần — ngoài LLM — chuyển đổi các mảng điểm do LLM chấm thành con số có thể lặp lại. Trung bình hình học, chuẩn hoá cường độ, phân loại gate. Bộ `h-score.py`, `a-score.py`, `m-score.py`, `r-score.py`, `override.py`, `recommendations.py` của Mindgap là tập tham chiếu.
4. **Luồng quản lý rủi ro và gating.** Một lớp veto với kết quả có type, các precondition từ chối chạy khi thiếu input, các floor rule cấu trúc từ chối override, và — nơi được phép — một chuỗi override có chữ ký với validator kiểm scope, hạn, và độ phủ mitigation.
5. **Rendering contract.** Output HTML một file duy nhất với asset inline, phiên bản thư viện chart pinned, các invariant section, citation trên mọi con số, và một hợp đồng chỉ-dùng-template-substitution khiến việc viết lại template trở thành vi phạm hợp đồng.
6. **Cross-cutting references.** Hợp đồng working-folder, hợp đồng elicitation-form, citation rule, report invariants, brand-loader — chia sẻ giữa tất cả skill trong plugin để kỷ luật nhất quán.
7. **Validator.** Một script thực thi các hợp đồng tại thời điểm build — tuân thủ schema, độ tươi review, sự khớp của vocabulary trigger, phát hiện phần tử không được phép.
8. **Code hạ tầng hỗ trợ.** Code trợ giúp ngoài calculator — video extractor, working-folder resolver, template substituter, KB loader, risk-brief assembler.
9. **Deployment posture theo tenant với đảm bảo về security, privacy, và bảo vệ IP.** IP nhạy cảm — KB, calculator, prompt, rubric, template render, quy tắc validator — cư trú trên backend MCP từ xa của công ty, không trong môi trường khách hàng (nguyên tắc bảo vệ IP ở mục 1). Skill phía client là một giao diện mỏng gọi đến backend qua protocol đã xác thực. Định danh theo tenant, audit logging, tài liệu hoá luồng dữ liệu, lan truyền cập nhật, và xử lý PII đều là một phần của thuộc tính này. Cách phân chia chính xác giữa client và server, posture hosting và vận hành của backend, và chu kỳ audit là các quyết định triển khai theo từng instrument; điều bất biến là IP của công ty không ship vào trong môi trường khách hàng. Thuộc tính này là nơi công ty Cybersecurity trở thành đầu vào cấu trúc chứ không phải cross-sell tuỳ chọn.
10. **Hợp đồng connector có type cho dữ liệu ngoài.** Hai sub-property: (a) điều phối qua các connector Anthropic native và hệ sinh thái MCP cho các nguồn SaaS phổ biến — Google Drive, Notion, Figma, Slack, SharePoint, HubSpot, Box, v.v., như Mindgap đã trình diễn; và (b) connector tuỳ chỉnh — MCP server hoặc adapter trực tiếp — cho các hệ thống chuyên biệt của khách hàng bao gồm ERP nội địa (MISA, Bravo, Fast, Effect), cơ sở dữ liệu SQL riêng, API nội bộ, nhà cung cấp e-invoice, archive Zalo OA, và cổng nộp hồ sơ của cơ quan nhà nước. Kỹ thuật connector tuỳ chỉnh là một phần của triển khai instrument; các connector tích luỹ tạo thành một thư viện sở hữu, cộng dồn qua các dự án khách hàng.
11. **Web search tác tử chất lượng.** Một lớp phân tách knowledge đã curate (KB của plugin, được version) khỏi evidence trực tiếp (open-web search, real-time pull), chỉ kích hoạt search khi pipeline yêu cầu, quality-filter và dedupe evidence trả về, đánh dấu citation evidence trực tiếp khác với citation KB, và degrade gracefully khi search không khả dụng.
12. **Tích hợp mô hình sinh.** Một lớp routing mô hình (mô hình nào cho yêu cầu nào), một lớp dịch prompt (instrument sở hữu việc chuyển brief sáng tạo sang prompt cho mô hình), một lớp overlay safety và brand (output sinh ra phải qua cùng các kiểm tra rủi ro và brand như content do người viết), và một hợp đồng persist asset. Skill `create-content` của Mindgap đã tích hợp GPT Image, Midjourney, Flux, Sora, Veo 3.1, Runway.

#### Phân cụm ba tầng của các thuộc tính

Mười hai thuộc tính không đều gánh vác như nhau ở mọi instrument. Kế hoạch công nhận ba tầng:

- **Thuộc tính nền tảng** — mọi instrument đều mang: knowledge base, luồng đa tác tử, calculator xác định, rendering contract, cross-cutting references, validator, code hạ tầng hỗ trợ, deployment posture. Thiếu bất kỳ thuộc tính nào, artefact chỉ là một skill, không phải một instrument.
- **Thuộc tính kích hoạt theo domain** — xuất hiện khi domain yêu cầu: risk gate cho domain được quy định hoặc thuộc về văn hoá, tích hợp mô hình sinh cho domain sáng tạo, connector dữ liệu ngoài cho domain tích hợp vận hành, web search cho domain evidence-driven.
- **Thuộc tính kích hoạt theo quy mô** — xuất hiện khi instrument nâng cấp: MCP backend từ xa, pool sub-agent phía server, định danh theo tenant. Những thuộc tính này là cầu nối từ Trụ cột 1 sang Trụ cột 2.

#### Ngôn ngữ phân tầng cho khách hàng

Không phải skill nào công ty triển khai cũng là một instrument đầy đủ, và kế hoạch công nhận rõ điều này. Các dự án khách hàng sắp xếp vào ba tầng:

- **Thin skill** — plugin Claude cấp template. Tóm tắt họp, soạn email, báo cáo rollup hàng tuần, các luồng tài liệu thường quy. Những cái này sẽ khuếch tán sang việc tự xây của khách hàng trong 12-24 tháng. Tính khả thi cao nhưng IP thấp; về mặt kỹ thuật, một khách hàng có Claude Max và một kỹ sư có năng lực hoàn toàn có thể tự xây.
- **Instrument** — plugin cấp Mindgap. Marketing intelligence, phân tích pháp lý, khảo sát chất lượng, review tuân thủ, vận hành tài chính đã bản địa hoá. Những cái này không khuếch tán, vì KB đã curate, kỷ luật calculator, thiết kế sub-agent, rendering contract, và deployment posture đòi hỏi lao động nghiên cứu-kỹ thuật mà khách hàng không có. Đây là lớp công việc công ty được trang bị cấu trúc để sản xuất.
- **Hệ thống gắn backend** — dự án cấp ATP. Quản trị xuyên domain, hạ tầng thị trường được quy định, tích hợp thế giới vật lý với IoT, workflow giao dịch nhạy cảm về security. Đây là Trụ cột 2.

#### Sản phẩm bàn giao cho mỗi dự án Trụ cột 1

Với mỗi dự án, công ty sản xuất:

- Lựa chọn và tuỳ biến instrument — chọn từ catalogue và thích ứng với bề mặt vận hành cụ thể của khách hàng.
- Bản địa hoá — tiếng Việt, bối cảnh vận hành Việt Nam, nền pháp lý và văn hoá Việt Nam nơi liên quan.
- Kỹ thuật connector tuỳ chỉnh — cho các hệ thống chuyên biệt của khách hàng không được hệ sinh thái connector phổ biến phủ.
- Triển khai — vào môi trường Claude của khách hàng, với deployment posture theo tenant, review bảo mật, và tài liệu hoá luồng dữ liệu.
- Đào tạo — cho nhân viên vận hành của khách hàng, ở mức sử dụng instrument và mức tuỳ biến nhẹ.
- Bảo trì — cập nhật phiên bản KB, ngăn drift bằng validator, bảo trì connector khi hệ thống khách hàng thay đổi, và cải tiến instrument theo chu kỳ phát hành.

### 3.2 Trụ cột 2 — Hệ thống AI tác tử (Agentic Systems)

Một hệ thống AI tác tử Trụ cột 2 là một dự án mà độ phức tạp backend vượt khỏi khả năng một instrument Trụ cột 1 mang được. Cả hai trụ cột chia sẻ nguyên tắc bảo vệ IP (IP nhạy cảm trên backend của công ty, skill giao diện mỏng phía client — mục 1) và 12 thuộc tính cấu trúc (mục 3.1); sự khác biệt là độ phức tạp vận hành. Backend Trụ cột 2 là tuỳ chỉnh theo từng dự án, với quản lý trạng thái sâu hơn, audit cho ngành được quy định, kết hợp cross-venture với Cybersecurity và IoT, và thường có tích hợp thế giới vật lý. ATP — backend phân tích quản trị của BigSmall cho sàn crypto Việt Nam — là phiên bản tham chiếu đầu tiên của lớp này trong bối cảnh đối tác: một MCP server từ xa với các tác tử phía server, các kho evidence đã curate, định danh theo tenant bằng OAuth, và một pipeline nhiều giai đoạn (`gather_context` → `gather_evidence` → enrichment bằng web search → `evaluate_legal` → `evaluate_[design/attack/spec]` → `simulate` → render) trả một báo cáo xác định về một skill giao diện mỏng phía Claude. ATP vẫn là công việc của BigSmall; các hệ thống Trụ cột 2 của chính công ty là các build mới được đặc biệt hoá từ cùng kiến trúc tham chiếu.

#### Khi nào một vấn đề thuộc Trụ cột 2 thay vì Trụ cột 1

Cả hai trụ cột đều vận hành một backend của công ty. Công ty triage một dự án vào Trụ cột 2 khi độ phức tạp vận hành của backend tăng vượt khỏi mức một backend Trụ cột 1 chuẩn có thể mang. Các điều kiện kích hoạt bao gồm:

- Pipeline đòi hỏi điều phối tác tử sâu hơn so với mức một backend Trụ cột 1 hỗ trợ — các tác tử cần trạng thái bền qua các horizon dài, simulation đa giai đoạn, hoặc các pipeline gather evidence chuyên biệt.
- Dự án đòi hỏi posture audit cho ngành được quy định (tài chính được quy định, y tế, khu vực công) — logging tuỳ chỉnh, lưu trữ evidence, và tài liệu hoá tuân thủ vượt khỏi profile audit Trụ cột 1 chuẩn.
- Dự án kết hợp giữa các công ty Cybersecurity và IoT trong Trung tâm, đòi hỏi uỷ quyền, telemetry, và actuation được phối hợp qua một backend chia sẻ được thiết kế cho kết hợp cross-venture.
- Khối lượng công việc liên quan tích hợp thế giới vật lý — cảm biến, actuator, edge gateway — đi qua backend IoT.
- Dự án đòi hỏi hạ tầng tuỳ chỉnh theo tenant (hosting riêng, đảm bảo cô lập, sắp xếp định danh tuỳ chỉnh) vượt khỏi mức backend đa-tenant Trụ cột 1 chuẩn.

#### Kiến trúc tham chiếu

Công ty duy trì một kiến trúc tham chiếu cho các dự án Trụ cột 2 thay vì một danh sách sản phẩm đã lên kế hoạch. Kiến trúc quy định:

- **Bề mặt phía client:** một skill hoặc plugin mỏng phía Claude là điểm vào của người dùng. Skill uỷ quyền cho backend phần việc nặng và render output xác định của backend bằng rendering contract của Trụ cột 1.
- **Xác thực:** OAuth 2.1 giữa phía Claude và backend, với định danh tenant được giữ end-to-end.
- **Điều phối tác tử:** pipeline đa tác tử phía server với các giai đoạn có type (gather context, gather evidence, đánh giá domain, simulate, render) và các blob cấu trúc truyền giữa các giai đoạn.
- **Các kho evidence đã curate:** kho phía server có chu kỳ review, versioning, và policy truy cập theo tenant.
- **Audit và logging:** mọi call backend được log với tenant, stage, dấu vân tay input, và hash output, sẵn sàng cho client theo yêu cầu.
- **Hook kết hợp cross-venture:** các interface có type vào stack định danh và policy của công ty Cybersecurity, và vào stack edge và telemetry của công ty IoT.

#### Sản phẩm bàn giao cho mỗi dự án Trụ cột 2

- Thiết kế hệ thống và phạm vi — map vấn đề của khách hàng vào kiến trúc tham chiếu.
- Build — backend, bề mặt phía Claude, kho đã curate, các connector tuỳ chỉnh, và kết hợp cross-venture.
- Triển khai — vào môi trường của khách hàng hoặc hạ tầng host của công ty, với posture quản trị phù hợp.
- Đào tạo — cho nhân viên vận hành của khách hàng và, nơi liên quan, các admin của khách hàng quản lý tenant trong hệ thống.
- Bảo trì và vận hành — refresh KB, cập nhật prompt tác tử, migrate phiên bản mô hình, chạy validator, vận hành hạ tầng, và đo lường credit như mô tả trong mục chi phí.

#### Mô thức dự án

Các dự án Trụ cột 2 không tự công bố trên một roadmap. Mô thức là: một khách hàng nêu ra một vấn đề xuyên domain hoặc cấp backend; công ty chạy một dự án scoping ngắn (một đến hai tuần, trong đó kiến trúc tham chiếu được đặc biệt hoá thành một bản thiết kế hệ thống dự thảo); khách hàng ký dự án build dựa trên đặc biệt hoá đó; quá trình build theo template của kiến trúc tham chiếu và thư viện connector; vận hành chuyển sang hợp đồng bảo trì.

Cam kết của công ty không phải là một catalogue sản phẩm Trụ cột 2. Đó là tốc độ huy động cho một dự án Trụ cột 2 mới — kiến trúc tham chiếu, thư viện connector, thư viện component backend, và mô thức dự án cùng nhau tạo thành sự sẵn sàng huy động đó.

### 3.3 Synergy với công ty Cybersecurity và IoT

Ba công ty trong Trung tâm kết hợp ở hai bề mặt.

#### Bề mặt tin cậy phía client (Trụ cột 1)

Thuộc tính 9 (deployment posture) và 10b (connector tuỳ chỉnh) là nơi công ty Cybersecurity đóng góp cho các dự án Trụ cột 1. Vault thông tin xác thực cho truy cập SQL và ERP của khách hàng, cấp phát service account, policy truy cập mạng, audit logging trên đọc connector, và tài liệu hoá luồng dữ liệu là lĩnh vực gốc của Cybersecurity. Một ngân hàng Việt Nam, một công ty bảo hiểm được quy định, hay một sở tài chính tỉnh sẽ không cho phép một instrument phía Claude chạm vào dữ liệu của họ nếu thiếu stack này; các instrument của công ty vượt qua được ngưỡng này vì Cybersecurity là đầu vào cấu trúc, không phải cross-sell sau bán hàng.

Công ty IoT đóng góp khi một instrument cần quan sát hoặc tác động lên trạng thái vật lý — một instrument QS kho đọc dữ liệu cảm biến, một instrument quản lý cơ sở kích hoạt actuator, một instrument vận hành hiện trường pull telemetry. Ở Trụ cột 1, tích hợp này thường là một connector chỉ-đọc qua một edge gateway của công ty IoT, giữ bề mặt thế giới vật lý ở ngoài working folder Claude.

#### Bề mặt kết hợp phía server (Trụ cột 2)

Ở Trụ cột 2, kết hợp trở thành peer-to-peer. Một dự án cross-venture đặt các control Cybersecurity, telemetry IoT, và lập luận AI như các component hạng nhất trong một backend chia sẻ. ATP đã là một phiên bản của mô thức này áp dụng cho phân tích quản trị (control pháp lý + control bảo mật + lập luận tác tử); cùng scaffolding có thể tổng quát hoá sang tính toàn vẹn chuỗi cung ứng, giám sát cơ sở, phát hiện gian lận, và hạ tầng giao dịch được quy định. Dự án cross-venture là vùng giá trị cao tự nhiên cho công ty AI trong Trung tâm; cũng là vùng biện minh trực tiếp nhất cấu trúc ba công ty với khán giả bên ngoài.

---

## 4. Khác biệt kỹ thuật

Mục này trả lời câu hỏi về tính khả thi AI, không phải câu hỏi về định vị thị trường. Với giả định Claude Max 100 USD/tháng có thể gọi các custom skill, và với thực tế rằng freelancer hoặc các nhà tích hợp hệ thống phổ thông có thể sản xuất công việc cấp skill, câu hỏi là: ở mỗi tầng trong ba tầng, cái gì khả thi về mặt kỹ thuật với (a) khách hàng tự build bằng Claude Max, (b) một freelancer hoặc nhà tích hợp phổ thông, và (c) công ty như mô tả ở mục 3, và các con đường đó phân kỳ kỹ thuật ở đâu? Các bảng dưới đây so sánh output, không phải giá.

### 4.1 Tầng thin-skill — ngang kỹ thuật

Ở tầng này, việc khách hàng tự build bằng Claude Max và plugin template là đủ về mặt kỹ thuật cho hầu hết các use case thin-skill trong 12-24 tháng. Công ty không có lợi thế kỹ thuật bền vững ở tầng này, nhất quán với ngôn ngữ phân tầng ở mục 3.1.

| Chiều so sánh | Khách hàng tự build | Marketplace template Anthropic | Công ty AI cung cấp |
| --- | --- | --- | --- |
| Thời gian đến lần dùng đầu | Ngày đến tuần (cấp skill) | Vài giờ (chỉ cài) | Vài ngày — gồm bản địa hoá + đào tạo |
| Bản địa hoá tiếng Việt | Khách hàng tự làm | Không; tiếng Anh là chính | Bản địa; mặc định tiếng Việt |
| Trách nhiệm với output | Đội nội bộ | Không (chỉ là template) | Công ty chịu trách nhiệm |
| **Biên lợi thế kỹ thuật của công ty** | Hẹp dần theo thời gian | Tối thiểu | Nhỏ — chủ yếu là chất lượng + bản địa hoá |

### 4.2 Tầng instrument — phân kỳ kỹ thuật

Một instrument không phải là skill khó hơn; nó là một lớp artefact khác. So sánh dưới đây liệt kê từng thuộc tính, cái gì mỗi con đường có thể sản xuất về mặt kỹ thuật ở tầng này. Lợi thế kỹ thuật của công ty là hợp thành của nhiều thuộc tính mà không con đường thay thế nào đóng được trong một dự án thực tế.

| Thuộc tính | Khách hàng tự build (với Claude Max) | Freelancer / nhà tích hợp phổ thông | Instrument của công ty |
| --- | --- | --- | --- |
| KB Việt Nam đã curate (có review theo chu kỳ) | Không — một lần, lỗi thời sau vài tháng | Không — chỉ trong phạm vi hợp đồng, không bảo trì | Có — có version, chu kỳ review, validator thực thi |
| Luồng đa tác tử (sub-agent chuyên biệt, cô lập persona) | Hiếm — mặc định là single-prompt | Đôi khi — không phải kỷ luật | Có — Mindgap fan out 5 sub-agent |
| Calculator xác định (math ngoài LLM) | Không — điểm drift giữa các lần chạy | Đôi khi — ad hoc | Có — Python thuần, có thể lặp lại |
| Luồng risk/gating (veto, precondition, override có chữ ký) | Không | Không | Có — R-score, floor rule, chuỗi override của Mindgap |
| Rendering contract (one-file, pinned viz, citation trên mọi số) | Không — chất lượng output khác nhau giữa các lần chạy | Không — bespoke theo từng deliverable | Có — template-substitution contract |
| Connector tuỳ chỉnh cho ERP VN, SQL, e-invoice, Zalo OA | Build từng khách hàng, không dùng lại | Build từng khách hàng, không dùng lại | Thư viện cộng dồn qua các khách hàng |
| Deployment posture (audit, định danh, tuân thủ Cybersec + luật riêng tư VN) | Khách hàng tìm cybersec riêng | Thường yếu — không phải chuyên môn của integrator | Cấu trúc — công ty Cybersecurity là đầu vào built-in |
| Bảo trì theo thời gian | Đội nội bộ — thường bỏ dở sau khi người build nghỉ | Kết thúc khi hợp đồng đóng | Chu kỳ phát hành với validator + refresh KB |
| **Độ bền kỹ thuật trong 24 tháng** | Drift — KB lỗi thời, điểm không lặp lại, người build nghỉ việc | Đóng băng sau khi bàn giao — không có chu kỳ review | Được bảo trì — KB refresh, validator bắt drift, connector cộng dồn |

Hàng cuối là tuyên bố về tính khả thi kỹ thuật. Skill tự-build và skill do integrator build tạo ra một artefact tại một thời điểm mà chất lượng sẽ suy giảm khi KB lỗi thời, điểm không còn lặp lại được, và người build gốc rời đi. Một instrument của công ty được bảo trì theo kỷ luật 12 thuộc tính — KB được refresh theo chu kỳ, validator bắt drift ngay tại thời điểm build, các connector cộng dồn qua các khách hàng, và posture cybersec/riêng tư là cấu trúc. Khác biệt đó là kỹ thuật, không phải thương mại.

Còn có một khác biệt cấu trúc về bảo vệ IP, theo nguyên tắc ở mục 1: IP nhạy cảm của công ty — KB đã curate, logic calculator, thiết kế đa tác tử, rubric, prompt, template render — cư trú trên backend MCP từ xa của công ty, không trong môi trường khách hàng. Một khách hàng tự build chỉ có quyền truy cập vào skill giao diện mỏng và những gì khách hàng tự build; không thể tái tạo phần thực chất của instrument vì phần thực chất không có trong môi trường khách hàng để copy. Một freelancer build một skill một-lần cho khách hàng cũng có cùng ràng buộc. Lợi thế kỹ thuật của công ty vì vậy không chỉ là "kỷ luật tốt hơn" mà còn là "IP định nghĩa instrument về cấu trúc không thể tiếp cận được bởi bất kỳ ai ngoài backend của công ty."

### 4.3 Tầng Trụ cột 2 — tập khả thi là các shop chuyên sâu

Ở tầng này, việc khách hàng tự build là không khả thi kỹ thuật trong khung thời gian thực tế — dựng một backend MCP theo tenant với điều phối đa tác tử, các kho đã curate, audit logging, và kết hợp cross-venture là nhiều tháng kỹ thuật tập trung, nằm ngoài năng lực vận hành của một doanh nghiệp mid-market hay cơ quan nhà nước. Tập khả thi thay thế là các shop kỹ thuật AI chuyên sâu khác và các nhà tích hợp hệ thống.

| Chiều so sánh | Khách hàng tự build | Nhà tích hợp hệ thống phổ thông | Công ty (AI + Cybersec + IoT) |
| --- | --- | --- | --- |
| Kiến trúc tham chiếu sẵn sàng | Không | Một phần — phần AI thường yếu | Có — mô thức đã được ATP xác thực |
| Thiết kế pipeline đa tác tử | Không | Hiếm là năng lực cốt lõi | Năng lực cốt lõi |
| Kho VN đã curate phía server | Không | Không — không nằm trong mô hình của họ | Có — kênh nghiên cứu BigSmall |
| Kết hợp cross-venture (cybersec + IoT) | Mua riêng, tích hợp khó khăn | Thầu phụ, chi phí phối hợp cao | Trong nhóm; kết hợp native |
| Thời gian huy động đến khi scope | Nhiều tháng cân nhắc nội bộ | Hàng tuần — nặng discovery | 1-2 tuần — kiến trúc tham chiếu đặc biệt hoá nhanh |
| **Tính quan sát được của chi phí tính toán mỗi lần chạy** | Không biết cho đến khi build xong | Mờ — gộp vào phí dự án | Quan sát được theo từng lần chạy — tham chiếu ATP ~10 USD/báo cáo (~30 USD/deliverable với hệ số lặp 3×) |

Đặc trưng kỹ thuật quyết định ở Trụ cột 2 là kết hợp cross-venture. Một hệ thống kết hợp lập luận AI + control Cybersecurity + telemetry IoT từ một nhóm kỹ thuật duy nhất tránh được chi phí phối hợp vốn làm hầu hết các dự án xuyên domain chậm và dễ vỡ. Đây là kết quả cấu trúc của cấu thành ba công ty trong Trung tâm — công ty AI không phải ký hợp đồng với Cybersecurity và IoT như các phụ thuộc ngoài; chúng là các công ty anh em.

---

## 5. Khả năng xây dựng và sẵn sàng

Mục này mô tả công ty có thể xây dựng cái gì và nhanh đến đâu — một câu hỏi về năng lực kỹ thuật, không phải về chiến lược sản phẩm. Nó hoạt động ở hai lớp: mô hình catalogue-cộng-cửa-sổ-sẵn-sàng cho Trụ cột 1, và mô hình kiến-trúc-tham-chiếu-cộng-sẵn-sàng-huy-động cho Trụ cột 2. Cả hai lớp vận hành dưới một nguyên tắc vận hành duy nhất: luôn nhằm đến triển khai production nhanh nhất có thể — được coi như một ràng buộc thiết kế lên công việc kỹ thuật, không phải khẩu hiệu.

### 5.1 Tốc độ sinh instrument so với tốc độ triển khai

Hai nhịp độ khác nhau có tầm quan trọng, và kế hoạch tách chúng ra để tránh mô thức over-promise vốn trộn lẫn hai điều này:

- **Tốc độ sinh instrument** — công ty có thể ship một instrument Trụ cột 1 mới từ scoping đến production lần đầu nhanh cỡ nào. Giới hạn bởi R&D. Mindgap là chỗ neo thực nghiệm: nó tồn tại hôm nay, được build dưới cùng đội ngũ và kỷ luật mà công ty này vận hành.
- **Tốc độ triển khai instrument** — một instrument đã ship có thể được đưa vào môi trường khách hàng mới, với connector, dữ liệu, nhân viên đã được đào tạo của họ, nhanh cỡ nào. Giới hạn bởi vận hành. Triển khai thứ hai của bất kỳ instrument nào đều nhanh hơn đáng kể so với lần đầu, vì thư viện connector và playbook triển khai cộng dồn.

Các bên liên quan thường gộp hai điều này vào một câu hỏi "bạn có thể giao nhanh bao nhiêu". Công ty trả lời bằng hai con số, không phải một, và truyền đạt cả hai cho khách hàng trong quá trình scoping.

### 5.2 Trụ cột 1 — catalogue với cửa sổ sẵn sàng

Catalogue tổ chức thành ba vùng sẵn sàng. Các instrument ứng viên có tên trong từng vùng là biểu thị của posture kỹ thuật hiện tại của công ty, không phải cam kết lịch; một dự án khách hàng là cái kích hoạt việc thăng cấp một instrument cụ thể từ ứng viên lên cam kết.

#### Sẵn sàng ngay (cửa sổ triển khai bằng không đến ngắn)

Các instrument đã build và triển khai được. Mindgap ở vùng này hôm nay — nó ship như một plugin Claude, mang đầy đủ 12 thuộc tính cấu trúc, và có thể triển khai vào vận hành marketing của một khách hàng Việt Nam chỉ với công việc bản địa hoá. Các dự án khách hàng đầu tiên của công ty sẽ rút từ vùng này rất nhiều.

#### Sẵn sàng một cửa sổ (cửa sổ ngắn đến trung bình)

Các instrument có thể bàn giao từ một dự án khách hàng đã ký trong vòng một cửa sổ build calibrated theo Mindgap. Cửa sổ build là thời gian thực nghiệm đã mang Mindgap đến trạng thái phát hành hiện tại, được nén bởi thực tế rằng các instrument sau kế thừa cross-cutting references, validator, rendering contract, và code hạ tầng của Mindgap. Trên thực tế đây là một khoảng — nhanh hơn khi domain có nguồn sơ cấp sạch và có chồng chéo với thư viện connector hiện có, chậm hơn khi domain đòi hỏi curate KB mới.

Các instrument ứng viên trong vùng này, không theo thứ tự kế hoạch:

- **Instrument vận hành tài chính** — hệ thống tài khoản Việt Nam (Thông tư 200), quy ước bút toán VAS, xử lý schema e-invoice (MISA, Viettel, FPT), phân tích biến động, luồng close-management.
- **Instrument vận hành nhân sự** — nền tảng Bộ luật Lao động, xử lý luồng payroll, tính phúc lợi và bảo hiểm theo luật, luồng tài liệu chính sách song ngữ.
- **Instrument Khảo sát Chất lượng (QS)** — cho khách hàng vận hành hiện trường cần khảo sát chất lượng cấp audit với điểm có thể lặp lại và báo cáo. (Đây chính là lớp công việc dự án QS đã mở đầu kế hoạch này; xem mục 2.6 và 7.5.)
- **Instrument vận hành pháp lý** — cho review thương mại và tuân thủ Việt Nam cấp tài liệu (hợp đồng, DPA, thoả thuận dịch vụ), neo vào Bộ luật Dân sự và quy định theo ngành.
- **Instrument customer-support** — triage tiếng Việt, escalation, soạn KB, luồng phản hồi đa kênh (Zalo, email, Messenger).

#### Sẵn sàng hai cửa sổ (cửa sổ trung bình đến dài)

Các instrument mà việc curate KB hoặc nền pháp lý nặng đủ để đòi hỏi thời gian chuẩn bị dài hơn. Các vùng ứng viên bao gồm:

- **Instrument tuân thủ thuế** — luồng CIT, VAT, PIT neo vào các quy định và thông tư hiện hành, xử lý biến động theo tỉnh và tích hợp nộp thuế cho cơ quan.
- **Instrument vận hành y tế và clinical-research-ops** — domain được quy định, đòi hỏi căn chỉnh với Bộ Y tế và curate cẩn trọng.
- **Instrument tuân thủ ngân hàng** — nền KYC/AML theo hướng dẫn của SBV và hỗ trợ workflow giao dịch được quy định.
- **Instrument vận hành khu vực công** — xử lý đấu thầu, luồng tài liệu, và dịch vụ công dân theo các quy định thủ tục hành chính áp dụng.

#### Nguyên tắc luôn-bật: triển khai production nhanh nhất có thể

Dù vùng sẵn sàng danh nghĩa của ứng viên là gì, công ty vận hành dưới một nguyên tắc thường trực: từ một dự án khách hàng đã ký, nén thời gian đến production lần đầu xuống con số thành thực nhỏ nhất. Thư viện connector, kiến trúc tham chiếu, hạ tầng kế thừa từ Mindgap, và playbook triển khai tồn tại để làm điều này khả thi. Khoảng trong catalogue phản ánh sự thành thực về biến động, không phải một nhịp ưa thích.

### 5.3 Track song song — thư viện connector Việt Nam

Bên cạnh catalogue instrument, công ty duy trì một thư viện connector như một tài sản Trụ cột 1 hạng nhất. Thư viện tích luỹ một MCP server tuỳ chỉnh hoặc adapter trực tiếp cho mỗi loại hệ thống khách hàng mà công ty gặp: ERP nội địa (MISA-Accounting, Bravo, Fast, Effect), mô thức cơ sở dữ liệu SQL riêng, API nhà cung cấp e-invoice (MISA, Viettel, FPT), archive messaging (Zalo OA), tích hợp cổng ngân hàng nơi được phép, interface nộp hồ sơ cơ quan thuế, và các ứng dụng theo ngành.

Thư viện là một tài sản cộng dồn. Connector đầu tiên của bất kỳ loại nào là công việc kỹ thuật; các lần triển khai sau của cùng connector qua các khách hàng mới gần như miễn phí. Sau hai hoặc ba lần triển khai trong một vertical, các lần triển khai mới trong vertical đó trở nên rẻ hơn đáng kể vì các connector instrument cần đã nằm trong thư viện. Thư viện cũng là scaffolding mà trên đó các dự án Trụ cột 2 được build khi triển khai Trụ cột 1 đụng giới hạn — một connector tuỳ chỉnh được bọc trong một MCP server từ xa với các tác tử phía server và quản trị là con đường nâng cấp từ Trụ cột 1 sang Trụ cột 2.

### 5.4 Trụ cột 2 — sẵn sàng kiến trúc tham chiếu

Trụ cột 2 không mang catalogue. Nó mang một kiến trúc tham chiếu, một thư viện component, và một cam kết sẵn sàng huy động:

- **Kiến trúc tham chiếu** — mô thức đã được ATP trình diễn: giao diện skill phía Claude; MCP backend từ xa theo tenant bằng OAuth; pipeline đa tác tử với các giai đoạn có type; các kho phía server đã curate; audit logging và định danh tenant end-to-end; hook kết hợp cross-venture.
- **Thư viện component** — các phần backend có thể dùng lại mà công ty phát triển và bảo trì: xác thực, audit, gather evidence, engine simulation, adapter rendering, stub interface cross-venture. Mỗi dự án Trụ cột 2 đặc biệt hoá các component này thay vì viết từ đầu.
- **Sẵn sàng huy động** — công ty cam kết scope bất kỳ dự án Trụ cột 2 nào trong một đến hai tuần kể từ lần hỏi đầu tiên, cho ra một bản thiết kế hệ thống đặc biệt hoá dựa trên kiến trúc tham chiếu mà khách hàng có thể ký dựa trên đó. Cam kết không phải là danh sách sản phẩm; đó là thời gian đáp ứng.

### 5.5 Nâng cấp giữa hai trụ cột

Kế hoạch coi Trụ cột 1 và Trụ cột 2 là một dòng sản phẩm duy nhất ở hai mức độ hạ tầng, và hỗ trợ rõ ràng việc nâng cấp giữa chúng. Một instrument Trụ cột 1 gặp giới hạn về quy mô (ghi tần số cao, điều phối đa tenant, kho vượt quá working folder) hoặc giới hạn quản trị (audit được quy định, kết hợp cross-venture, actuation thế giới vật lý) nâng cấp lên Trụ cột 2 bằng cách: bọc các connector tuỳ chỉnh trong một MCP server từ xa; chuyển luồng đa tác tử sang phía server; migrate KB sang một kho phía server với truy cập theo tenant; và thêm các component kiến trúc tham chiếu Trụ cột 2 mà nó đang cần. Quan hệ khách hàng không đứt quãng qua việc nâng cấp này; mô hình thương mại chuyển từ định giá Trụ cột 1 sang định giá Trụ cột 2.

---

## 6. Đội ngũ

### 6.1 Cấu hình khởi điểm

Công ty khởi động với một đội AI thường trực hai người, cộng với năng lực software architecture theo từng dự án rút từ BigSmall:

- **AI Lead (Sơn).** Lãnh đạo AI sáng lập của công ty. Phạm vi gần với Chief AI Officer / Head of AI tại một startup AI tác tử nền tảng nghiên cứu hơn là CTO một công ty phần mềm: chiến lược AI tổng thể, thiết kế instrument và hệ thống, kỹ thuật cấp nghiên cứu, đào tạo đội, thiết kế cấp cao đối mặt khách hàng, và điều phối cross-venture với các công ty Cybersecurity và IoT. Phân bổ danh nghĩa của Sơn cho công ty này là một phần ba thời gian làm việc, với hai phần ba còn lại chia giữa BigSmall AI (phòng nghiên cứu AI tại Việt Nam, nơi Mindgap và ATP xuất phát) và Panalogy Lab (R&D studio ở Queensland, Úc xây dựng công cụ AI cho decision intelligence — các chủ đề nghiên cứu trải khắp Social AI, mô hình hoá hành vi, tác tử tổng hợp, trí thông minh thích ứng lấy con người làm trung tâm, và agentic AI×IoT cho control và tối ưu cyber-physical). Công ty AI là kênh thương mại hoá vào doanh nghiệp và chính phủ Việt Nam cho sản phẩm của các phòng nghiên cứu đó; BigSmall là nguồn cấp trực tiếp, Panalogy Lab là đối tác (BigSmall xuất hiện trên danh sách đối tác của Panalogy Lab), với nghiên cứu hành vi tác tử AI và hệ thống cyber-physical tác tử chảy từ Panalogy Lab vào công việc kiến trúc tham chiếu Trụ cột 2 của công ty theo thời gian. Hệ thống PLC tác tử đầu tiên thuộc loại này của Panalogy Lab (Agent Rung, agentrung.ai — xem mục 2.2) là hiện thân cụ thể của năng lực cyber-physical đó và là analogue gần nhất của lớp công việc AI × IoT cross-venture mà Trung tâm Đổi mới Sáng tạo được định vị để bàn giao. Trên thực tế, tải danh nghĩa 1/3 của Sơn cho output tương đương một lần tuyển AI lead toàn thời gian thông thường — mật độ kỹ năng cao, năng suất cấp nghiên cứu, và đòn bẩy đa phòng nghiên cứu nén số giờ cần thiết. Công ty do đó trả cho output tương đương full-FTE ở mức phần lẻ của mức thị trường quốc tế của Sơn (xem mục 7.2).
- **Agentic AI Dev.** Triển khai hàng ngày qua triển khai instrument Trụ cột 1, phát triển thư viện connector, thực thi dự án Trụ cột 2, và công việc kỹ thuật đối mặt khách hàng trực tiếp. Toàn thời gian. Do BigSmall cử. Chức năng Product Owner không chồng vào vai trò này — phạm vi của dev là kỹ thuật full-stack (xem mục 6.3 để biết cách phủ PO trước khi có PO chuyên trách).
- **Bằng (Software Architect, BigSmall — theo từng dự án).** Kiến trúc backend cho các dự án Trụ cột 2. Không phải headcount thường trực của công ty — rút theo từng dự án từ BigSmall ở mức tham chiếu báo giá QS (30 triệu VND/tháng × độ dài dự án). Với dự án QS tham chiếu, đây là sáu tháng thời gian architect tính vào chi phí dự án (180 triệu VND trong sáu tháng). Với các dự án Trụ cột 2 tương lai, dòng architect được kích thước theo scope backend cụ thể của dự án đó.

### 6.2 Sự chú ý và output — công bố thành thực

Tải danh nghĩa 1/3 là một sự thật về lịch, không phải sự thật về năng lực. Vì công việc ở cấp nghiên cứu và mật độ kỹ năng cao, 1/3 thời gian của Sơn cho công ty AI cho output tương đương với công việc mà một lần tuyển AI lead toàn thời gian thông thường tạo ra. Do đó công ty nên lên kế hoạch như thể có một AI lead toàn thời gian về mặt output — nhưng nên lên kế hoạch như thể có một AI lead 1/3 về mặt lịch. Khả năng sẵn sàng theo thời gian thực, xử lý cùng ngày, và có mặt tại chỗ kéo dài vẫn bị giới hạn bởi tải danh nghĩa; tốc độ thiết kế, định hướng chiến lược, và chất lượng output thì không.

Sự khác biệt này quan trọng cho mô hình chi phí. Công ty nhận output cấp CAIO ở mức phần lẻ của mức thị trường quốc tế của Sơn (xem mục 7.2). Khách hàng nhận sự hiện diện của một AI lead cấp cao trong các dự án của họ; các bên liên quan nên sắp xếp giao tiếp khách hàng quanh sự phân chia tải (agentic dev là người hàng ngày của khách hàng; Sơn là điểm escalation chiến lược và thiết kế) để ranh giới chú ý được nhìn thấy và có thể dự đoán.

### 6.3 Product Owner chuyên trách — trigger tuyển dụng

Vai trò Product Owner có phạm vi toàn thời gian riêng và không chồng vào Agentic AI Dev; phạm vi của dev là kỹ thuật full-stack. Trong giai đoạn vận hành sớm nhất — trước khi tuyển PO chính thức — **AI Lead** phủ công việc scoping nhẹ, giới thiệu khách hàng, và điều phối nhịp phát hành ở cadence chiến lược, phù hợp với tải danh nghĩa 1/3 (mục 6.2). Công việc hàng ngày về kỹ thuật vẫn ở chỗ dev. Sự phủ này chỉ bền vững khi tải PO còn thực sự nhẹ; các trigger dưới đây đánh dấu thời điểm nó không còn nhẹ.

Một PO chuyên trách được tuyển khi có bất kỳ điều kiện nào dưới đây:

- **Một dự án Trụ cột 2 được ký.** Scoping, giao tiếp khách hàng, gom requirement, và nhịp phát hành cho Trụ cột 2 đòi hỏi bandwidth PO chuyên trách từ Ngày 1 của dự án. Báo giá QS dự toán chính xác điều này (xem mục 7.5); ở bất kỳ lần ký Trụ cột 2 nào, PO triggered được tuyển vào công ty như nhân sự thường trực và dẫn dắt đội build của dự án đó (mục 6.5).
- **Hai hoặc nhiều dự án Trụ cột 1 hoạt động đồng thời trong cùng một tháng.** Ở quy mô này, tải giao tiếp stakeholder và nhịp phát hành vượt quá những gì AI Lead có thể hấp thụ ở tải 1/3 mà không ảnh hưởng đến định hướng chiến lược hoặc nhịp đào tạo.
- **AI Lead dành hơn 20% số giờ khả dụng của công ty cho công việc PO không chiến lược.** Chỉ báo dẫn rằng một PO sẽ trả lại chi phí của họ ngay lập tức — thời gian của AI Lead được dùng tốt hơn cho thiết kế, đào tạo, và điều phối cross-venture.

### 6.4 Vai trò mở rộng — thứ tự tuyển

Kế hoạch nêu tên các vai trò mở rộng theo thứ tự khả năng cần. Mỗi vai trò được kích hoạt bởi khối lượng công việc, không phải bởi lịch:

1. **Product Owner chuyên trách** (theo trigger ở 6.3) — mang requirement, giao tiếp khách hàng, chu kỳ phát hành, và các tradeoff cấp PO trong roadmap instrument.
2. **Agentic AI Dev thứ hai** — kích hoạt khi tốc độ sinh instrument trở thành nút thắt của công ty (hai instrument trở lên đang được sinh, hoặc một instrument đang sinh cộng hai triển khai đang hoạt động).
3. **KB Curation Lead** — kích hoạt khi hai instrument trở lên đòi hỏi curate KB thị trường Việt Nam liên tục theo chu kỳ. Tuyển người có nền tảng nghiên cứu; liên lạc với chuyên gia pháp lý, quy định, và domain theo yêu cầu.
4. **Deployment Engineer** — kích hoạt khi tốc độ triển khai trở thành nút thắt (hơn một triển khai đồng thời trong bất kỳ tháng nào).
5. **Backend Engineer cho Trụ cột 2** — kích hoạt ở dự án Trụ cột 2 thứ hai. Kiến trúc tham chiếu và thư viện component được thiết kế để được đặc biệt hoá bởi một backend engineer khác với agentic dev.
6. **Security / Privacy Engineer** — chính thức là một lần tuyển chia sẻ với công ty Cybersecurity hoặc một sự tích hợp sâu hơn nhân sự hiện có của họ vào nhịp bàn giao của công ty AI. Kích hoạt khi một dự án ngành được quy định (ngân hàng, bảo hiểm, khu vực công) được ký.

### 6.5 Đội build theo dự án

Ngoài đội ngũ thường trực và các vai trò mở rộng kích hoạt theo trigger, mỗi dự án Trụ cột 2 còn rút vào một đội build riêng cho dự án — các contractor ngắn hạn được thuê cho chu kỳ build của dự án đó, tính vào cơ sở chi phí của dự án (mục 7.5), và rời đi khi dự án ship. Báo giá QS của Bằng minh hoạ mô thức này: ngoài AI Lead và Software Architect, báo giá dự toán một Product Owner (6 tháng), hai developer (4 tháng), và một QC (4 tháng). PO trong dòng ngân sách này là PO thường trực của công ty mà việc tuyển được kích hoạt bởi trigger ký dự án Trụ cột 2 (mục 6.3); hai developer và QC không phải headcount thường trực của công ty — họ là các contractor theo dự án, rút vào cho build Trụ cột 2 cụ thể đó.

Sự phân biệt này quan trọng vì ba lý do. Thứ nhất, vật lý chi phí: dòng dev-team ở mục 7.5 là biến phí và tỷ lệ với phạm vi dự án, không tỷ lệ với baseline thường trực của công ty. Thứ hai, tải tuyển dụng: AI Lead và PO thường trực mang trách nhiệm tập hợp đội build; các vai trò build-crew không phải các lần tuyển thường trực bổ sung trên sổ sách công ty. Thứ ba, "công ty AI" thực sự là gì: một core thường trực chặt — hai nhân sự thường trực cộng với một architect theo dự án — có khả năng mở rộng theo dự án qua các đội build ngắn hạn. Cấu trúc đó là điều giữ baseline vận hành của công ty ở mức thấp và mô hình chi phí Trụ cột 2 đáng tin cậy khi dự án mở rộng.

### 6.6 Nhịp đào tạo

AI Lead mang một trách nhiệm đào tạo cấu trúc: mỗi lần tuyển mới và mỗi cộng tác viên cross-venture dành thời gian có cấu trúc cho kỷ luật 12 thuộc tính, rendering contract, validator, và các mô thức thư viện connector. Đào tạo không phải là một ô onboarding cần tick; đó là một nhịp hàng tuần trong ba tháng đầu tiên nhiệm kỳ của bất kỳ lần tuyển mới nào. Nó tiêu thụ ngân sách chú ý của Sơn và được tính trong mô hình chi phí.

---

## 7. Chi phí

Mục này trình bày vật lý chi phí và sử dụng của vận hành AI của công ty — công việc tốn bao nhiêu để sản xuất. Nó không trình bày định giá. Định giá, đóng gói, biên, chiết khấu, thương mại theo-seat hay theo-báo-cáo thuộc phạm vi kế hoạch kinh doanh.

### 7.1 Cơ sở — Claude Max của khách hàng cộng backend do công ty vận hành

Cả hai trụ cột chạy trên cùng hình dạng vật lý chi phí: khách hàng gánh gói Claude Max (hiện tại 100 USD/tháng mỗi người dùng) cho skill giao diện mỏng phía họ, và công ty vận hành một backend MCP từ xa nơi IP nhạy cảm và phần việc nặng của instrument cư trú (nguyên tắc bảo vệ IP ở mục 1). Gói Claude Max là của khách hàng; chi phí backend — token Anthropic API cho call tác tử phía server, hosting, lưu trữ, logging, định danh, và audit — là của công ty. Bất kỳ sai lệch nào với giả định khách hàng tự gánh Claude Max đều được cảnh báo rõ trong scope dự án.

Hai trụ cột khác nhau ở profile vận hành của backend, không khác nhau ở chỗ có hay không có backend. Backend Trụ cột 1 là hạ tầng đa-tenant chia sẻ mang nhiều instrument; chi phí tính toán mỗi dự án thấp hơn đáng kể so với Trụ cột 2 vì backend được chia sẻ, các pipeline nhẹ hơn, và token spend mỗi lần chạy được giới hạn. Backend Trụ cột 2 là tuỳ chỉnh theo từng dự án, với các pipeline sâu hơn, overhead audit cho ngành được quy định, và kết hợp cross-venture — chi phí tính toán mỗi dự án cao hơn đáng kể.

Profile tham chiếu Trụ cột 2 được neo vào ATP: khoảng 10 USD mỗi báo cáo được sản xuất, với số lần lặp thông thường ba đến bốn lần mỗi output sử dụng được, cho chi phí tính toán khoảng 30 USD mỗi deliverable giao đến người dùng. Profile tham chiếu Trụ cột 1 sẽ được đo trong các triển khai pilot; dự kiến là một phần nhỏ của profile Trụ cột 2 cho cùng một output, do các pipeline backend nhẹ hơn và cơ sở hạ tầng chia sẻ, nhưng không phải bằng không.

### 7.2 Lương đội ngũ

Hai con số đầu là mức ưu đãi đối tác, truy xuất trực tiếp từ báo giá dự án QS của Bằng (mục 2.6). Chúng không phải là các mức thị trường độc lập, và đối tác BigSmall (mục 2.7) là cái làm chúng khả thi. Để có bối cảnh, mức Agentic AI Dev 50 triệu VND/tháng nằm ở mức tối thiểu kỹ sư senior full-stack / AI early-career Việt Nam theo benchmark thị trường 2025-26 (ITViec Vietnam IT Salary & Recruitment Market Report 2025-2026). Vai trò AI Lead — cấp Chief AI Officer / Head of AI với các mối quan hệ nghiên cứu quốc tế (BigSmall tại Việt Nam, Panalogy Lab tại Úc) — sẽ được định giá quốc tế ở mức 200K-300K USD/năm lương cơ bản cho tương đương Series B-D; mức 120 triệu VND/tháng của Sơn ở tải danh nghĩa 1/3 (tương đương full-load ≈ 360 triệu VND/tháng ≈ 170K USD/năm) thấp hơn mức sàn quốc tế đó, nhất quán với mức ưu đãi đối tác.

| Vai trò | Lương tháng (VND) | Chỗ neo benchmark thị trường | Ghi chú |
| --- | --- | --- | --- |
| AI Lead (Sơn) — cấp Chief AI Officer | 120.000.000 (ở tải danh nghĩa 1/3, cho output ≈ full-FTE) | Mức truy xuất từ báo giá dự án QS của Bằng (120tr × 6 tháng = 720tr). Bối cảnh so sánh: mức sàn CAIO / Head-of-AI quốc tế khoảng 200K USD/năm; tương đương full-load của Sơn (360tr VND/tháng ≈ 170K USD/năm) thấp hơn mức sàn đó — nhất quán với mức đối tác BigSmall. | Vai trò không phải CTO công ty phần mềm thông thường. Phạm vi là lãnh đạo AI sáng lập tại một công ty AI tác tử. Công ty trả cho output, không phải giờ lên lịch. |
| Agentic AI Dev (full-stack) | 50.000.000 | Ở mức tối thiểu cho kỹ sư senior full-stack / AI early-career tại HCM — dưới sàn vai trò chuyên biệt của ITViec 2025-26 ~55tr VND/tháng. Do BigSmall cử, đây là cái làm mức này khả thi. | Toàn thời gian; cũng mang vai trò PO cho đến khi tuyển PO chuyên trách. Xử lý phát triển agentic full-stack cho cả hai trụ cột. |
| Bằng (Software Architect, BigSmall) | Không phải lương thường trực của công ty — xem mục 7.5 (chi phí dự án Trụ cột 2) | 30.000.000/tháng mỗi dự án (tham chiếu báo giá QS: 30tr × 6 tháng = 180tr). Sẵn sàng từ BigSmall theo từng dự án. | Rút vào cho công việc kiến trúc backend Trụ cột 2. Không phải chi phí thường trực của công ty; được tính vào mỗi dự án Trụ cột 2 đòi hỏi kiến trúc. |
| Tuyển trong tương lai | Mức thị trường | Theo vai trò, benchmark với báo cáo thị trường hiện hành tại thời điểm tuyển | Xác định theo thoả thuận giữa công ty và thành viên tại thời điểm tuyển |

> Cả hai con số đầu đều truy xuất từ báo giá QS và phản ánh mức ưu đãi đối tác BigSmall (mục 2.7), không phải mức thị trường arms-length. Nếu đối tác BigSmall không được thiết lập — tức là sắp xếp cổ phần không thành hiện thực — các mức này sẽ được định giá lại theo thị trường thường trực (senior full-stack Việt Nam ~55tr+ VND/tháng cho dev; CAIO quốc tế 200-300K USD/năm cơ bản cho Sơn), và vật lý chi phí của kế hoạch sẽ thay đổi tương ứng. Kế hoạch kinh doanh là nơi phụ thuộc này được dịch thành điều khoản thương mại.

> Các lần tuyển tương lai ở mục 6.4 (PO, dev thứ hai, KB curation lead, deployment engineer, backend engineer, security/privacy engineer) được lên lịch theo trigger trong mục đó, không phải theo lịch. Một lần tuyển thay thế hoặc AI-lead thứ hai trong tương lai sẽ được định giá theo mức CAIO quốc tế full-load, không theo con số 1/3-tải hiện tại của Sơn.

### 7.3 Hạ tầng hỗ trợ theo đầu người

Các con số cố định là do người dùng quy định; các con số đánh dấu "cần thoả thuận" là placeholder ngân sách sẽ được đặt giữa công ty và thành viên tại thời điểm tuyển, theo cùng chính sách với lương tuyển tương lai.

| Hạng mục | Chi phí (VND) | Tần suất | Ghi chú |
| --- | --- | --- | --- |
| Laptop | 40.000.000 | Một lần; refresh 3-4 năm | Cấu hình phù hợp cho khối lượng phát triển agentic |
| Thiết bị bổ sung | Cần thoả thuận | Một lần | Màn hình, thiết bị ngoại vi, mic/camera cho video call với khách hàng |
| Gói Claude | 3.000.000 | Hàng tháng | Tier Max làm cơ sở; nâng cấp theo từng trường hợp |
| Công cụ dev + cloud storage | Cần thoả thuận | Hàng tháng | Trợ lý code cấp Cursor/Copilot, GitHub org, task tool, công cụ thiết kế; backup cá nhân mã hoá cho làm việc đa thiết bị |
| Chi phí admin chung | Cần thoả thuận | Hàng tháng / hàng năm | Stipend mobile và kết nối; đào tạo & phát triển (khoá học, sách, hội thảo — không tuỳ chọn cho một công ty AI); công tác phí trong nước HAN/HCM/DAD; bảo hiểm y tế bổ sung trên mức luật, ở mức giữ chân tech Việt Nam |

> Các dòng "cần thoả thuận" được để trống có chủ đích. Con số cụ thể để kế hoạch kinh doanh đặt dựa trên ngân sách công ty và thương lượng với mỗi thành viên tại thời điểm tuyển; vai trò của kế hoạch AI ở đây là đảm bảo mỗi dòng được công nhận và không bị bỏ quên trong mô hình thương mại.

### 7.4 Không gian làm việc

Linh hoạt, tối ưu hoá cho năng suất, hiệu quả vận hành, và độ trễ phản hồi khách hàng. Sắp xếp cụ thể (văn phòng riêng, thành viên co-working, lai với không gian BigSmall) là một quyết định vận hành được đưa ra dựa trên vị trí thực của đội và mật độ khách hàng. Kế hoạch cam kết giữ sắp xếp tối ưu hoá theo các tiêu chí đã nêu thay vì cố định một con số. Các bên liên quan nên ngân sách một dòng dự phòng cho chi phí không gian làm việc theo mức thị trường cho bất kỳ sắp xếp nào đội chọn.

### 7.5 Chi phí biến đổi theo từng dự án

#### Triển khai instrument Trụ cột 1

Các dòng chi phí theo từng dự án cho một triển khai Trụ cột 1 điển hình:

- **Scoping và discovery** — thời gian đội, thường 5-10 ngày làm việc tuỳ độ phức tạp và mức độ sẵn sàng của khách hàng.
- **Bản địa hoá và tuỳ biến instrument** — thời gian đội, thay đổi theo độ phức tạp instrument và điều chỉnh theo khách hàng.
- **Kỹ thuật connector tuỳ chỉnh** — một lần nếu connector mới với thư viện; gần bằng không nếu connector đã có. Ngân sách theo mức thời gian senior dev cho connector mới.
- **Cấp phát tenant trên backend** — cấp phát theo từng khách hàng trên backend Trụ cột 1 chia sẻ của công ty (định danh tenant, policy truy cập, scope audit-log, pin phiên bản KB). Chi phí chuẩn theo tenant cộng vào run-rate của backend chia sẻ.
- **Tích hợp phía client** — VPN, sandbox ERP, nguồn dữ liệu test, ngày on-site. Thay đổi theo khách hàng; thường được gộp vào phí triển khai ở các dự án đầu.
- **Đào tạo** — bàn giao cho nhân viên vận hành của khách hàng; thời gian đội cộng phát triển tài liệu đào tạo chia sẻ qua các dự án.
- **Bảo trì và hỗ trợ** — thời gian đội liên tục cộng phần chia của khách hàng vào run-rate backend chia sẻ; tỉ lệ với số instrument dưới hợp đồng bảo trì và chu kỳ phát hành của chúng.

#### Chi phí tính toán mỗi lần chạy Trụ cột 1

Các lần chạy instrument Trụ cột 1 tiêu thụ hai luồng tính toán: gói Claude Max của khách hàng cho skill giao diện mỏng (khách hàng trả như một phần của gói đăng ký hiện có), và backend của công ty cho phần thực chất của instrument (công ty trả như một phần của chi phí vận hành). Backend Trụ cột 1 là hạ tầng đa-tenant chia sẻ mang nhiều instrument; chi phí tính toán mỗi lần chạy thấp hơn đáng kể so với Trụ cột 2 — sẽ được đo trong các triển khai pilot, nhưng dự kiến là một phần nhỏ của tham chiếu 10 USD/báo cáo Trụ cột 2. Con số chính xác phụ thuộc độ sâu pipeline backend của instrument, fanout sub-agent, và tải render.

#### Dự án build backend Trụ cột 2

Mô hình chi phí Trụ cột 2 trong kế hoạch này được neo vào báo giá dự án QS của Bằng (mục 2.6), là dự án tham chiếu thực nghiệm. Cơ sở chi phí 1,59 tỉ VND trong 6 tháng của báo giá QS phân tách như sau, và mỗi dòng dưới đây là cấu trúc chi phí theo-từng-dự-án tương ứng cho bất kỳ build Trụ cột 2 tương lai nào:

- **AI Lead** — 120 triệu VND/tháng × 6 tháng = 720 triệu VND (tham chiếu báo giá QS). Đây là dòng của Sơn và truy xuất từ con số lương ở mục 7.2.
- **Software Architect (Bằng, BigSmall cử)** — 30 triệu VND/tháng × 6 tháng = 180 triệu VND (tham chiếu báo giá QS). Rút vào theo từng dự án cho công việc kiến trúc backend; không phải chi phí thường trực của công ty.
- **Đội dev (PO + 2 dev + 1 QC)** — phân tách báo giá QS: PO 45 triệu VND/tháng × 6 tháng = 270 triệu; 2 dev 40 triệu VND/tháng × 4 tháng = 320 triệu; 1 QC 20 triệu VND/tháng × 4 tháng = 80 triệu. Tổng QS cho dòng đội dev = 690 triệu VND. Đây là dòng build phần mềm mà kế hoạch trước đó đã quy chiếu trừu tượng; nó truy xuất từ báo giá QS.
- **Tổng cơ sở chi phí báo giá QS:** 720tr + 180tr + 690tr = 1.590tr VND (≈ 1,59 tỉ) trong 6 tháng cho dự án tham chiếu 6 người, 6 tháng.

Các thành phần chi phí Trụ cột 2 bổ sung không được ghi đầy đủ trong báo giá QS — và cần được thêm vào mỗi dự án:

- **Scoping và design** — một đến hai tuần thời gian AI Lead + Agentic Dev để đặc biệt hoá kiến trúc tham chiếu. Có thể nằm trong tháng đầu tiên của dự án (như QS làm) hoặc là một dòng trước dự án riêng.
- **Hạ tầng** — hosting, lưu trữ, logging, định danh (OAuth server, audit sink). Run-rate hàng tháng phụ thuộc quy mô; dòng ngân sách đặt theo từng dự án.
- **Phát triển kho đã curate** — lao động nghiên cứu để xây và xác minh KB phía server. Dòng ngân sách đặt theo từng dự án; có thể chồng chéo với dòng KB-curation (xem 7.7).
- **Chi phí kết hợp cross-venture** — thời gian phối hợp với các công ty Cybersecurity và IoT; xử lý như một chargeback giữa các công ty hoặc một dòng chi phí chia sẻ theo quyết định của Trung tâm.

#### Chi phí tính toán mỗi lần chạy Trụ cột 2

Con số thực nghiệm của ATP là khoảng 10 USD mỗi báo cáo được sản xuất, với số lần lặp thông thường 3-4 lần để đến một deliverable sử dụng được, cho chi phí tính toán hiệu quả mỗi deliverable khoảng 30 USD. Con số này là tham chiếu cho lập luận về chi phí tính toán Trụ cột 2 của kế hoạch; từng dự án Trụ cột 2 sẽ có profile riêng được đo trong giai đoạn pilot. Cách chi phí tính toán này được tính cho khách hàng (credit pass-through, gói subscription bundle, phí dự án, hoặc bất kỳ hybrid nào) là quyết định thương mại ngoài phạm vi kế hoạch này.

#### Hệ số lặp 3× làm giả định thiết kế

Công việc agentic là lặp lại. Người dùng chạy, tinh chỉnh context, điều chỉnh scope, chạy lại. Kế hoạch đưa một hệ số lặp 3× vào lập luận chi phí mỗi lần chạy như mặc định. Các instrument có context gathering mạnh ngay từ đầu (hợp đồng elicitation-form của Mindgap, bước `gather_context` của ATP) có thể nén hệ số này về gần 2×; các instrument có context discovery yếu chạy gần 4-5×. Thiết kế instrument nên coi hiệu suất lặp là mục tiêu tối ưu vì nó trực tiếp giảm chi phí mỗi deliverable.

### 7.6 Dòng R&D — sinh instrument và công việc kiến trúc tham chiếu

Công ty dành một dòng ngân sách R&D rõ ràng cho:

- Sinh các instrument Trụ cột 1 mới trước khi có dự án khách hàng cụ thể ký — đi trước catalogue.
- Phát triển kiến trúc tham chiếu và thư viện component cho Trụ cột 2.
- Mở rộng các cross-cutting references (rendering contract, validator, citation rule, working-folder contract) khi kỷ luật trưởng thành.
- Chia sẻ nghiên cứu upstream với BigSmall và Panalogy Lab — công ty hưởng lợi từ output của các phòng nghiên cứu đó và giữ tầm nhìn vào pipeline của họ.

Nếu không có dòng R&D được nêu tên, công việc khách hàng luôn thắng lập luận về ưu tiên và hạ tầng sẵn sàng không bao giờ được build. Kế hoạch ước tính dòng này khoảng 15-20% thời gian đội ở trạng thái ổn định. Kế hoạch kinh doanh dịch điều này thành con số VND dựa vào đội đã tuyển.

### 7.7 Dòng KB-curation — tách khỏi R&D

Các knowledge base đã curate là cái làm instrument thành instrument. Lao động xây, review, và refresh các KB Việt Nam (văn hoá, xã hội, tôn giáo, vận hành, pháp lý, theo ngành) không nén được vào dòng R&D nếu không bị ép ra ngoài. Kế hoạch mang curate KB như một dòng riêng rõ ràng, vì các instrument phụ thuộc vào nó.

Giả định khởi điểm: curate KB tiêu thụ khoảng một ngày mỗi instrument mỗi tháng ở trạng thái ổn định một khi một instrument đã đưa vào sản xuất, cộng khối lượng công việc đột biến trong quá trình sinh instrument (4-6 tuần curate tập trung cho mỗi instrument mới). Khi đội mở rộng theo mục 6.4, curate KB là một trong các lần tuyển chuyên biệt đầu tiên.

### 7.8 Các dòng chi phí vận hành AI khác

Danh sách này bao gồm các dòng chi phí phát sinh từ vận hành kỹ thuật AI. Các chi phí vận hành không phải AI (marketing và BD, admin chung của công ty, bán hàng, dịch vụ doanh nghiệp) nằm ngoài phạm vi kế hoạch này và thuộc kế hoạch kinh doanh.

- **Template pháp lý và tuân thủ** — thoả thuận dịch vụ mẫu, DPA theo luật Việt Nam tương thích với Nghị định Bảo vệ Dữ liệu Cá nhân và Luật An ninh mạng, điều khoản chuyển giao IP, template xử lý dữ liệu khách hàng. Ghi ở đây vì triển khai instrument chạm dữ liệu khách hàng và đòi hỏi các template này khi ký dự án; một bộ template được luật sư review là một lần ở khởi điểm công ty với một retainer nhỏ hàng tháng sau đó.
- **Phát triển tài liệu đào tạo** — video hướng dẫn tiếng Việt, SOP, nội dung knowledge base đối mặt khách hàng cho các instrument của công ty. Sản xuất một lần mỗi instrument; chia sẻ qua các triển khai.
- **Chi phí runtime AI bên thứ ba (pass-through)** — web search, call mô hình sinh (hình ảnh, video, nhạc), API dữ liệu chuyên biệt mà một instrument hoặc backend Trụ cột 2 tiêu thụ. Theo dõi mỗi instrument và mỗi dự án; quyết định thương mại về pass-through nằm ngoài phạm vi.
- **Dự phòng dự án AI** — dự phòng 10-15% trên các dòng chi phí theo dự án cho công việc triển khai instrument bất ngờ trên các hệ thống khách hàng mới (bất ngờ về connector tuỳ chỉnh, chậm trễ cung cấp sandbox, phát hiện hình dạng dữ liệu ngoài dự kiến).
- **Dự phòng biến động platform Anthropic** — một dự phòng nhỏ chống lại thay đổi giá hoặc hợp đồng Anthropic ảnh hưởng đến chi phí tính toán Trụ cột 2 mỗi lần chạy của công ty hoặc cơ sở Claude Max của khách hàng. Kích thước và policy pass-through là quyết định thương mại ngoài phạm vi kế hoạch này.

### 7.9 Những gì mục chi phí không chứa

Mục này không chứa giá đề xuất, mục tiêu biên, đóng gói, cấu trúc chiết khấu, phân tầng khách hàng theo thuật ngữ thương mại, dự báo doanh thu, hay khuyến nghị mô hình billing. Đó là phạm vi kế hoạch kinh doanh. Kế hoạch AI chỉ trình bày các sự thật về chi phí.

---

## 8. Rủi ro

Kế hoạch nêu tên các rủi ro phát sinh từ phía vận hành AI — rủi ro ảnh hưởng đến khả năng công ty build, triển khai, và bảo trì công việc AI ở chất lượng mô tả trong các mục khác của kế hoạch. Các rủi ro thương mại, thị trường, tài chính, và chiến lược nằm ngoài phạm vi và thuộc kế hoạch kinh doanh.

### 8.1 Ràng buộc lịch của AI-lead

Tải danh nghĩa của Sơn là 1/3. Dù output tương đương full-FTE (mục 6.2), tính sẵn sàng theo thời gian thực — xử lý cùng ngày các vấn đề bất ngờ, hiện diện tại chỗ kéo dài ở khách hàng, chuyển đổi ngữ cảnh sâu qua nhiều dự án đồng thời — bị giới hạn bởi số giờ lên lịch. Đây là một ràng buộc thực và liên tục, không phải chuyển tiếp. Giảm thiểu: các trigger tuyển dụng rõ ràng thêm năng lực thay vì làm loãng chú ý; nhịp hàng tuần của đào tạo có cấu trúc giảm phụ thuộc vào phán đoán tại chỗ của AI lead; kỷ luật 12 thuộc tính và mô thức thư viện connector được tài liệu hoá để sống sót qua các khoảng vắng định kỳ của lead; và giao tiếp khách hàng rõ ràng về thời điểm dự án nào đòi hỏi sự hiện diện của lead so với thời điểm agentic dev có thể mang.

### 8.2 Khuếch tán thin-skill

Trong 12-24 tháng, các doanh nghiệp có Claude Max và nhân viên có năng lực có thể tự build thin skill của họ một cách khả thi. Về mặt kỹ thuật đây không phải rủi ro — đó là kết quả mong đợi ở tầng đó. Mối lo có phạm vi kế hoạch AI là đọc sai vị trí biên tầng ở một vertical cụ thể (tức là gọi cái gì đó là instrument trong khi thực ra là thin skill, hoặc ngược lại). Giảm thiểu: định nghĩa 12 thuộc tính instrument và ngôn ngữ phân tầng ở mục 3.1 cho công ty một kiểm tra tầng rõ ràng cho bất kỳ công việc mới nào; tiếp xúc đối mặt khách hàng của dev là tín hiệu tốt nhất của công ty về việc biên đang di chuyển thế nào.

### 8.3 Nợ KB-curation

Các knowledge base đã curate xuống cấp. Quy định thay đổi, sự cố văn hoá xảy ra, thực hành theo ngành phát triển. Một instrument mà KB không được refresh trong 18 tháng thì không còn ở cấp instrument nữa. Giảm thiểu: dòng KB-curation được nêu rõ trong mục chi phí và validator thực thi cảnh báo độ tươi; kỷ luật vận hành là refresh trước khi cảnh báo bật.

### 8.4 Phụ thuộc platform Anthropic

Công ty build trên Claude. Nếu Anthropic thay đổi giá Claude, giới hạn sử dụng, hợp đồng skill, giao thức MCP, hoặc điều khoản thương mại, vật lý chi phí của công ty dịch chuyển theo. Giảm thiểu: billing credit pass-through trên tính toán Trụ cột 2; đủ giá trị không phải tính toán (KB, triển khai, đào tạo, bảo trì, thư viện connector) để drift giá token là tiếng ồn trong hợp đồng; và kỷ luật kiến trúc giữ 12 thuộc tính định nghĩa instrument có thể portable — KB, calculator, rendering contract, và validator của một instrument không bị lock vào Claude cụ thể.

### 8.5 Biến động quy định tại Việt Nam

Quy định AI Việt Nam đang phát triển tích cực. Một luật hoặc nghị định mới có thể đòi hỏi re-curate KB, re-chứng nhận deployment posture, hoặc hạn chế luồng dữ liệu xuyên biên giới mà một instrument dựa vào. Giảm thiểu: đọc kỹ các diễn biến quy định (instrument vận hành pháp lý và mô thức skill `evaluate-legal` giúp ở đây); quan hệ với cơ quan quản lý qua Trung tâm; và deployment posture bảo thủ (định danh theo tenant, audit logging, tài liệu hoá luồng dữ liệu) có xu hướng vượt qua các ngưỡng quy định mới hơn là thất bại.

### 8.6 Phơi nhiễm xử lý dữ liệu khách hàng

Instrument và hệ thống Trụ cột 2 chạm dữ liệu khách hàng. Một vụ vi phạm, lạm dụng, hoặc xử lý sai sẽ gây thiệt hại nghiêm trọng. Giảm thiểu: thuộc tính deployment posture (9) là một thuộc tính kỹ thuật hạng nhất của mọi instrument; công ty Cybersecurity là đầu vào cấu trúc cho triển khai thay vì reviewer sau khi xong; audit logging không tuỳ chọn; và bộ template pháp lý bao gồm các điều khoản phản ứng sự cố.

### 8.7 Xói mòn khác biệt kỹ thuật

Kỷ luật 12 thuộc tính là một khác biệt kỹ thuật, nhưng không phải là một khác biệt độc quyền — các nhóm kỹ thuật Việt Nam hoặc khu vực khác về nguyên tắc có thể áp dụng cùng kỷ luật. Rủi ro, theo thuật ngữ kế hoạch AI, là biên kỹ thuật của công ty thu hẹp nếu curate KB, tăng trưởng thư viện connector, và chu kỳ phát hành instrument tụt lại. Giảm thiểu là kỹ thuật-vận hành: curate KB liên tục theo chu kỳ, thư viện connector đang lớn dần cộng dồn qua các dự án, kỷ luật rendering và calculator được validator thực thi, và luồng nghiên cứu upstream thường xuyên từ BigSmall và Panalogy Lab. Các câu hỏi cạnh tranh cấp thị trường nằm ngoài phạm vi và thuộc kế hoạch kinh doanh.

---

## 9. Tóm tắt

Kế hoạch AI này trả lời một câu hỏi về tính khả thi: với bối cảnh (đội ngũ 3 người — 2 thường trực cộng năng lực architect của Bằng theo từng dự án; ba phiên bản tham chiếu cấp production — Mindgap và ATP của BigSmall AI, Agent Rung của Panalogy Lab — chứng minh năng lực đội qua các tầng skill, backend, và cyber-physical; một công ty Cybersecurity và một công ty IoT trong Trung tâm; doanh nghiệp và cơ quan nhà nước Việt Nam là mặt bằng triển khai), công ty AI có thể build, triển khai, và bảo trì công việc AI nào, và với chi phí vận hành bao nhiêu?

Trụ cột 1 là công cụ AI tác tử (agentic instruments) — plugin Claude được build theo 12 thuộc tính cấu trúc (KB đã curate, luồng đa tác tử, calculator xác định, risk gate, rendering contract, cross-cutting references, validator, code hạ tầng hỗ trợ, deployment posture, connector dữ liệu ngoài có type bao gồm connector tuỳ chỉnh cho hệ thống chuyên biệt của khách hàng, web search tác tử chất lượng, tích hợp mô hình sinh). Mindgap là phiên bản tham chiếu nội bộ đầu tiên.

Trụ cột 2 là hệ thống AI tác tử (agentic systems) — backend MCP từ xa, pipeline đa tác tử, các kho đã curate, định danh theo tenant, và kết hợp cross-venture với các công ty Cybersecurity và IoT. ATP là phiên bản tham chiếu nội bộ đầu tiên, với profile chi phí tính toán thực nghiệm ~10 USD mỗi báo cáo (khoảng 30 USD mỗi deliverable giao đến người dùng với hệ số lặp chuẩn 3×).

Hai trụ cột về cấu trúc là một dòng sản phẩm duy nhất ở hai mức độ hạ tầng, liên kết bởi một kỷ luật kỹ thuật chia sẻ, một thư viện connector Việt Nam cộng dồn qua các dự án, và một con đường nâng cấp từ Trụ cột 1 sang Trụ cột 2 khi quy mô hoặc yêu cầu quản trị vượt khỏi khả năng vận hành phía client.

Đội khởi động với cấu hình thường trực hai người — AI Lead (vai trò cấp Chief AI Officer, tải danh nghĩa 1/3 cho output tương đương full-FTE) và Agentic AI Dev (toàn thời gian, kiêm PO) — cộng năng lực software architect của Bằng rút theo từng dự án từ BigSmall cho công việc Trụ cột 2. Cả ba mức, và cấu trúc chi phí Trụ cột 2 tham chiếu, đều truy xuất từ báo giá dự án QS của Bằng (cơ sở chi phí 1,59 tỉ VND trong 6 tháng cho dự án 6 người), là cái đã mở đầu kế hoạch này. Các trigger tuyển dụng được nêu tên mở rộng năng lực khi khối lượng công việc cho phép.

Nguyên tắc vận hành: luôn nhằm đến triển khai production nhanh nhất có thể. Trụ cột 1 cam kết một catalogue với các cửa sổ sẵn sàng được calibrated theo nhịp build thực tế của Mindgap. Trụ cột 2 cam kết một kiến trúc tham chiếu và một cửa sổ sẵn sàng huy động (1-2 tuần để scope), không phải một danh sách sản phẩm.

Đội ngũ, chi phí, và bức tranh phiên bản tham chiếu dựa trên một đối tác giả định với BigSmall AI. Mindgap và ATP được trích dẫn như portfolio của BigSmall — bằng chứng cho năng lực đã được chứng minh của đội, không phải IP đã được chuyển giao cho công ty. Đổi lại năng lực đã được chứng minh đó, nhân lực (Sơn, Agentic Dev, Bằng), và một cơ sở chi phí ưu đãi cho các dự án như báo giá QS, BigSmall dự kiến nắm cổ phần lớn trong công ty AI. Các chi tiết về sắp xếp cổ phần và bất kỳ điều khoản license IP hoặc sử dụng tham chiếu nào giữa BigSmall và công ty nằm ngoài phạm vi kế hoạch này.

Nhu cầu thị trường, định giá, biên lợi nhuận, go-to-market, và định vị cạnh tranh thương mại được nêu rõ là ngoài phạm vi kế hoạch này. Chúng thuộc về kế hoạch kinh doanh, lấy các output về tính khả thi AI và vật lý chi phí của kế hoạch này làm đầu vào.

---

## 10. Tham khảo & Nguồn

Mục này ghi chép các nguồn làm nền cho kế hoạch. Cấu trúc trí tuệ của kế hoạch AI — định nghĩa 12 thuộc tính instrument, khung một-dòng-sản-phẩm-hai-trụ-cột, ý tưởng thư viện connector, mô hình cửa sổ sẵn sàng, và ngôn ngữ phân tầng — là nguyên bản từ quá trình soạn thảo và không được trích dẫn ngoài. Nơi các nguồn ngoài thông báo các tuyên bố cụ thể, chúng được liệt kê dưới đây. Các tuyên bố không được trích dẫn dựa trên hoặc các phiên bản tham chiếu nội bộ (Mindgap, ATP) hoặc lập luận của chính kế hoạch.

### 10.1 Phiên bản tham chiếu nội bộ và báo giá xuất phát

- **Báo giá dự án QS của Bằng** — báo giá MVP 6 tháng của Bằng (đồng sáng lập BigSmall) gửi chị Hằng cho một hệ thống QS tác tử cho công ty bất động sản của chị. Đội 6 người (AI Lead, Software Architect, PO, 2 dev, 1 QC); cơ sở chi phí 1,59 tỉ VND; đóng gói ở 1,2 tỉ VND cộng 30-50% cổ phần cho BigSmall trên dự án. Báo giá này là nguồn gốc của kế hoạch (xem mục 2.6) và chỗ neo thực nghiệm cho các con số lương (mục 7.2) và cấu trúc chi phí dự án Trụ cột 2 (mục 7.5).
- **Mindgap** — plugin Claude marketing intelligence, v0.16.1 tại thời điểm soạn thảo, với knowledge base đã curate ở phiên bản 2026.04-r3. Bao gồm 9 skill người dùng gọi được (`discover-context`, `generate-guidelines`, `analyze-competitors`, `plan-campaign`, `create-content`, `evaluate-content`, `optimize-content`, `seo-audit`, `measure-performance`) và 5 sub-agent. Tham chiếu xuyên suốt mục 3.1, 4.2, 5.2, 7. Sản phẩm first-party của BigSmall AI.
- **ATP (Agentic Transaction Platform)** — backend phân tích quản trị cho sàn crypto Việt Nam. Có tại atp.bigsmallai.com. Exposure 8 skill (`design-feature`, `spec-feature`, `review-compliance`, `review-security`, `attack-composition`, `compare-systems`, `design-protocol`, `evaluate-legal`) qua một plugin phía Claude được hậu thuẫn bởi MCP server từ xa với xác thực OAuth 2.1. Tham chiếu xuyên suốt mục 3.2, 4.3, 5.4, 7.5. Sản phẩm first-party của BigSmall AI.
- **Agent Rung** — hệ thống AI tác tử đầu tiên thuộc loại này tự động kết nối đến một Programmable Logic Controller (PLC) thực tế để chẩn đoán và khắc phục sự cố. Giao diện web tại agentrung.ai. Kết hợp lập luận AI (vòng lặp giả thuyết, lớp tác tử đa vendor, pipeline kiến thức MCP) với actuation thế giới vật lý (đọc và ghi tag PLC trực tiếp qua pycomm3). Kiến trúc được build trên orchestrator Erlang/OTP + sidecar AI Python stateless + frontend Svelte, với PLC được truy cập qua một desktop bridge. Trích dẫn ở mục 2.2 như phiên bản tham chiếu Trụ cột 2 cyber-physical. Sản phẩm first-party của Panalogy Lab.
- **BigSmall AI** — phòng nghiên cứu AI tại Việt Nam. Bối cảnh gốc cho Mindgap và ATP. https://bigsmallai.com
- **Panalogy Lab** — R&D studio tại Queensland, Úc xây dựng các công cụ AI mở rộng cho decision intelligence. Các chủ đề nghiên cứu: Social AI (AI căn chỉnh với hành vi con người), mô hình hoá hành vi, tác tử tổng hợp (SurveyLM), trí thông minh thích ứng lấy con người làm trung tâm (LifeOS), trí thông minh quyết định/đội (ExpertLM), và agentic AI×IoT ("plug intelligence into devices and environments") — liên quan trực tiếp đến công việc agentic cyber-physical control và tối ưu của Trụ cột 2. Đối tác của BigSmall AI. https://panalogy-lab.com

### 10.2 Tham khảo quy định và chính sách Việt Nam

Kế hoạch trích dẫn các quy định Việt Nam ở cấp độ sự tồn tại và cơ quan ban hành — không trích số điều hoặc nguyên văn. Các điều khoản cụ thể sẽ thuộc phạm vi của một instrument pháp lý tương lai (mô thức `evaluate-legal` đã được ATP trình diễn), không thuộc kế hoạch AI này. Các quy định dưới đây được trích dẫn vì các instrument cụ thể hoặc các thuộc tính deployment posture dựa trên sự tồn tại của chúng.

- Luật An ninh mạng — Quốc hội, 2018. Trích dẫn ở mục 3.1 (deployment posture) và 7.8 (template pháp lý) như một ràng buộc cấu trúc lên xử lý dữ liệu khách hàng.
- Nghị định Bảo vệ Dữ liệu Cá nhân — Nghị định 13/2023/NĐ-CP, Chính phủ, 2023. Trích dẫn ở mục 3.1 và 7.8 như chỗ neo quy định về riêng tư cho bộ template pháp lý công ty cần khi ký dự án.
- Thông tư 200/2014/TT-BTC — Bộ Tài chính, về hệ thống tài khoản và VAS. Trích dẫn ở mục 5.2 như chỗ neo hệ thống tài khoản cho một instrument vận hành tài chính Việt Nam ứng viên.
- Bộ luật Dân sự 2015 (Luật số 91/2015/QH13) — trích dẫn chỉ như corpus pháp lý ATP rút từ; không điều cụ thể nào được trích trong kế hoạch này.
- Bộ luật Lao động 2019 (Luật số 45/2019/QH14) — trích dẫn ở mục 5.2 như nền tảng cho một instrument vận hành nhân sự Việt Nam ứng viên.

### 10.3 Tham khảo platform Anthropic và Claude

Tham khảo sản phẩm Anthropic được trích dẫn ở cấp các tính năng mà kế hoạch phụ thuộc. Kế hoạch kinh doanh nên theo dõi tài liệu hiện hành của Anthropic về giá, định nghĩa tier, và điều khoản platform cập nhật trước khi cam kết các con số thương mại.

- Gói Claude Max — giá tham chiếu 100 USD/tháng được dùng làm cơ sở chi phí xuyên suốt mục 4, 7.1, 7.5. Giá hiện tại của Anthropic nên được xác minh tại docs.claude.com hoặc anthropic.com; bất kỳ cam kết thương mại nào đều thuộc kế hoạch kinh doanh, không thuộc kế hoạch này.
- Hợp đồng plugin / skill Claude — đặc tả skill và plugin của Anthropic như nền tảng mà định nghĩa 12 thuộc tính instrument được build trên. Tham chiếu xuyên suốt mục 3.1, 4.2.
- Model Context Protocol (MCP) — giao thức mà ATP dùng cho backend từ xa và các connector tuỳ chỉnh của công ty dùng. Tham chiếu xuyên suốt mục 3.2, 5.3, 5.4. Đặc tả tại modelcontextprotocol.io.
- Tài liệu sản phẩm Anthropic — docs.claude.com, support.claude.com.

### 10.4 Các nhà cung cấp mô hình sinh (trích dẫn như mục tiêu tích hợp)

Skill `create-content` của Mindgap sinh prompt cho các mô hình sau. Kế hoạch trích dẫn chúng như mục tiêu tích hợp, không phải xác nhận hay nhà cung cấp ưu tiên. Lựa chọn mô hình trong bất kỳ instrument nào là một quyết định routing tại thời điểm chạy dựa trên tiêu chí chất lượng, chi phí, và độ trễ.

- OpenAI GPT Image, Midjourney, Flux — sinh hình ảnh.
- OpenAI Sora, Google Veo 3.1, Runway — sinh video.

### 10.5 Bối cảnh hạ tầng kỹ thuật Việt Nam

Hạ tầng kỹ thuật thị trường Việt Nam mà kế hoạch tham chiếu — chủ yếu ở mục 5.3 (thư viện connector) như các mục tiêu triển khai cho kỹ thuật connector tuỳ chỉnh. Không tuyên bố thị trường định lượng nào được nêu; ước lượng thị trường thuộc kế hoạch kinh doanh.

- Các ERP nội địa Việt Nam được tham chiếu trong mục thư viện connector — MISA, Bravo, Fast Accounting, Effect. Trích dẫn như mục tiêu triển khai cho connector tuỳ chỉnh.
- Các nhà cung cấp e-invoice Việt Nam được tham chiếu — MISA, Viettel, FPT. Trích dẫn như mục tiêu triển khai cho connector tuỳ chỉnh.
- Các nền tảng messaging Việt Nam được tham chiếu — Zalo (bao gồm archive Zalo Official Account). Trích dẫn như mục tiêu triển khai cho connector tuỳ chỉnh.

### 10.6 Tuyên bố dựa trên lập luận của chính kế hoạch

Các đóng góp cấu trúc sau của kế hoạch là nguyên bản từ quá trình soạn thảo và không được trích dẫn ngoài:

- Định nghĩa 12 thuộc tính của một công cụ AI tác tử (mục 3.1) — khái quát hoá từ kiến trúc được quan sát của Mindgap.
- Khung một-dòng-sản-phẩm-hai-trụ-cột (mục 1, 3, 5.5) — rút ra từ quan sát rằng Mindgap và ATP là các phiên bản của cùng posture kỹ thuật ở hai mức độ hạ tầng.
- Phân cụm ba tầng các thuộc tính (nền tảng / kích hoạt-theo-domain / kích hoạt-theo-quy-mô) (mục 3.1).
- Ngôn ngữ phân tầng cho các dự án khách hàng (thin skills / instruments / hệ thống gắn backend) (mục 3.1).
- Khung bối-cảnh-giả-định giữ kế hoạch AI tách khỏi lập luận nhu cầu thị trường (mục 2).
- Khung đối tác BigSmall như một giả định cấu trúc của mô hình chi phí của kế hoạch, với các điều khoản cổ phần rõ ràng ngoài phạm vi (mục 2.7).
- Mô hình cửa sổ sẵn sàng (sẵn sàng ngay / một-cửa-sổ / hai-cửa-sổ) (mục 5.2).
- Sự phân biệt tốc-độ-sinh so với tốc-độ-triển-khai (mục 5.1).
- Thư viện connector Việt Nam như một tài sản Trụ cột 1 cộng dồn và scaffold nâng cấp Trụ cột 1 sang Trụ cột 2 (mục 5.3, 5.5).
- Hệ số lặp 3× làm giả định thiết kế mặc định cho chi phí tính toán mỗi lần chạy (mục 7.5).
- Mô hình trigger tuyển dụng cho mở rộng đội (mục 6.3, 6.4).

> Các đóng góp này là IP của công ty AI và AI Lead. Các trích dẫn bên ngoài về khung của kế hoạch này nên ghi nguồn tương ứng.
