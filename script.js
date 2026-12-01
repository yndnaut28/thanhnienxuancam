const HERITAGE_SITES = [
  {
    id: 1,
    code: "#01",
    name: "Đình Xuân Biều (Di tích LS ATK2)",
    nameEn: "Xuan Bieu Communal House (ATK2 Historical Relic)",
    village: "Xuân Biều",
    type: "cach_mang",
    image: "img_content/1. Đình Xuân Biều.jpg",
    mapUrl: "[https://maps.app.goo.gl/aGR8DCBEsyQGhHgD7?g_st=ic](https://maps.app.goo.gl/aGR8DCBEsyQGhHgD7?g_st=ic)",
    desc: "Đình Xuân Biều là Di tích Quốc gia đặc biệt thuộc quần thể Di tích An toàn khu II (ATK2) của Trung ương, tọa lạc bên bờ Bắc sông Cầu tại thôn Xuân Biều. Ngôi đình thờ các vị thần Cao Sơn – Quý Minh và mang kiến trúc truyền thống cổ kính đặc trưng của vùng Kinh Bắc. Trong cao trào Cách mạng Tháng Tám năm 1945, Đình Xuân Biều là địa điểm diễn ra cuộc khởi nghĩa giành chính quyền sớm nhất trong toàn vùng ATK2 vào ngày 12/3/1945, trở thành biểu tượng tiêu biểu cho truyền thống đấu tranh cách mạng kiên cường của quê hương.",
    descEn: "Xuan Bieu Communal House is a Special National Relic within the Central Safe Zone II (ATK2) complex along the northern bank of the Cau River. Dedicated to deities Cao Son and Quy Minh, it preserves traditional Kinh Bac architecture and marks the site of the earliest revolutionary uprising in ATK2 on March 12, 1945."
  },
  {
    id: 2,
    code: "#02",
    name: "Chùa Xuân Biều",
    nameEn: "Xuan Bieu Pagoda",
    village: "Xuân Biều",
    type: "chua",
    image: "img_content/2. Chùa Xuân Biều.jpg",
    mapUrl: "[https://maps.app.goo.gl/hKM1hNZXGodSssbf9?g_st=ic](https://maps.app.goo.gl/hKM1hNZXGodSssbf9?g_st=ic)",
    desc: "Chùa Xuân Biều nằm trong cụm di tích văn hóa – tín ngưỡng truyền thống của thôn Xuân Biều, là cơ sở thờ tự Phật giáo gắn bó lâu đời với đời sống tinh thần và sinh hoạt lễ hội của nhân dân địa phương. Hồ sơ tư liệu lịch sử chi tiết của công trình đang tiếp tục được rà soát, bổ sung từ Ban Văn hóa – Xã hội xã Xuân Cẩm.",
    descEn: "Xuan Bieu Pagoda belongs to the traditional cultural and religious complex of Xuan Bieu hamlet, serving as a longstanding Buddhist sanctuary for the local community. Detailed historical records are being updated in coordination with the commune's cultural office."
  },
  {
    id: 3,
    code: "#03",
    name: "Lăng đá Bầu",
    nameEn: "Bau Stone Mausoleum",
    village: "Cẩm Bào",
    type: "lang_nghe",
    image: "img_content/3. Lăng đá Bầu.jpg",
    mapUrl: "[https://maps.app.goo.gl/ANtmk9Za7wDNiHF1A?g_st=iz](https://maps.app.goo.gl/ANtmk9Za7wDNiHF1A?g_st=iz)",
    desc: "Lăng đá Bầu tại thôn Cẩm Bào là Di tích Lịch sử – Văn hóa cấp Quốc gia (được xếp hạng từ năm 1964), nơi an nghỉ của Quận công Ngô Đình Hoành – một võ quan dưới triều vua Lê Thần Tông. Toàn bộ tường bao, cổng lăng và khu mộ được xây dựng bằng đá ong cổ kính theo hướng Tây Nam; dọc đường thần đạo bố trí cân đối các cặp tượng võ sĩ, voi quỳ, ngựa chiến và chó đá chạm khắc tinh xảo, phản ánh trình độ nghệ thuật điêu khắc đá đỉnh cao thế kỷ XVII.",
    descEn: "Bau Stone Mausoleum in Cam Bao hamlet is a National Historical and Cultural Relic (designated in 1964), serving as the resting place of Duke Ngo Dinh Hoanh, a military mandarin under King Le Than Tong. Built of ancient laterite stone, its sacred path features finely carved stone warriors, kneeling elephants, warhorses, and guardian dogs."
  },
  {
    id: 4,
    code: "#04",
    name: "Chùa Diên Quang",
    nameEn: "Dien Quang Pagoda",
    village: "Cẩm Bào",
    type: "chua",
    image: "img_content/4. Chùa Diên Quang.jpg",
    mapUrl: "[https://maps.app.goo.gl/CCzcxNxMmJNkZ1fT6?g_st=ic](https://maps.app.goo.gl/CCzcxNxMmJNkZ1fT6?g_st=ic)",
    desc: "Chùa Diên Quang là công trình tôn giáo truyền thống thuộc thôn Cẩm Bào, góp phần hoàn thiện không gian văn hóa tâm linh của làng cùng với quần thể Lăng đá Bầu. Tư liệu lịch sử chuyên sâu về niên đại khởi dựng và bia ký của chùa đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm sưu tầm, cập nhật.",
    descEn: "Dien Quang Pagoda is a traditional Buddhist temple in Cam Bao hamlet, complementing the village's spiritual landscape alongside Bau Stone Mausoleum. Detailed archival records are being compiled by the commune's cultural office."
  },
  {
    id: 5,
    code: "#05",
    name: "Di tích lưu niệm Bác Hồ về thăm thôn Cẩm Xuyên",
    nameEn: "Memorial Relic of President Ho Chi Minh's Visit to Cam Xuyen",
    village: "Cẩm Xuyên",
    type: "cach_mang",
    image: "img_content/5. Di tích Bác Hồ về thăm thôn Cẩm Xuyên.jpg",
    mapUrl: "[https://maps.app.goo.gl/TFcofh5qXBMAX2WV8?g_st=ic](https://maps.app.goo.gl/TFcofh5qXBMAX2WV8?g_st=ic)",
    desc: "Di tích lưu niệm Bác Hồ về thăm thôn Cẩm Xuyên là Di tích Lịch sử cấp Quốc gia, ghi dấu sự kiện trọng đại ngày 08/02/1955 khi Chủ tịch Hồ Chí Minh về thăm, dự và nói chuyện tại Hội nghị tổng kết cải cách ruộng đất đợt II của tỉnh tổ chức tại địa phương. Tại đây, Người đã ân cần thăm hỏi và căn dặn cán bộ, nhân dân phát huy tinh thần đoàn kết, chăm lo đời sống và đẩy mạnh tăng gia sản xuất, trở thành địa chỉ đỏ giáo dục truyền thống cách mạng cho các thế hệ.",
    descEn: "This National Historical Relic commemorates February 8, 1955, when President Ho Chi Minh visited Cam Xuyen hamlet to address the provincial land reform review conference, encouraging local cadres and residents to foster solidarity and agricultural production."
  },
  {
    id: 6,
    code: "#06",
    name: "Đình Cẩm Xuyên",
    nameEn: "Cam Xuyen Communal House",
    village: "Cẩm Xuyên",
    type: "dinh",
    image: "img_content/6. Đình Cẩm Xuyên.jpg",
    mapUrl: "[https://maps.app.goo.gl/7U35WScf2DmnFrHR8?g_st=ic](https://maps.app.goo.gl/7U35WScf2DmnFrHR8?g_st=ic)",
    desc: "Đình Cẩm Xuyên là ngôi đình cổ kính của thôn Cẩm Xuyên, nơi phụng thờ Đức Thánh Tam Giang (Trương Hống, Trương Hát) cùng các vị thần Quý Minh, Đương Giang có công hộ quốc an dân. Công trình hiện còn lưu giữ tấm văn bia cổ có niên hiệu năm 1772 và mang giá trị lịch sử đặc biệt khi từng là nơi Chủ tịch Hồ Chí Minh tới nói chuyện với đông đảo nhân dân địa phương trong chuyến thăm ngày 08/02/1955.",
    descEn: "Cam Xuyen Communal House is an ancient village temple dedicated to Saint Tam Giang (Truong Hong, Truong Hat), Quy Minh, and Duong Giang. Preserving a 1772 stone stele, it also holds modern historical significance as the venue where President Ho Chi Minh spoke to local residents on February 8, 1955."
  },
  {
    id: 7,
    code: "#07",
    name: "Chùa Cẩm Xuyên",
    nameEn: "Cam Xuyen Pagoda",
    village: "Cẩm Xuyên",
    type: "chua",
    image: "img_content/7. Chùa Cẩm Xuyên.jpg",
    mapUrl: "[https://maps.app.goo.gl/7U35WScf2DmnFrHR8?g_st=ic](https://maps.app.goo.gl/7U35WScf2DmnFrHR8?g_st=ic)",
    desc: "Chùa Cẩm Xuyên nằm liền kề Đình Cẩm Xuyên trong cụm di tích văn hóa tín ngưỡng trung tâm thôn Cẩm Xuyên, là nơi sinh hoạt Phật giáo và lễ hội truyền thống của cộng đồng dân cư địa phương. Nội dung giới thiệu chi tiết về lịch sử kiến tạo đang tiếp tục được bổ sung từ hồ sơ kiểm kê của xã.",
    descEn: "Located beside Cam Xuyen Communal House within the hamlet's central heritage cluster, Cam Xuyen Pagoda serves local Buddhist worship and traditional community festivals. Detailed historical records are being updated from commune archives."
  },
  {
    id: 8,
    code: "#08",
    name: "Đình Cẩm Hoàng",
    nameEn: "Cam Hoang Communal House",
    village: "Cẩm Hoàng",
    type: "dinh",
    image: "img_content/8. Đình Cẩm Hoàng.jpg",
    mapUrl: "[https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m](https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m)",
    desc: "Đình Cẩm Hoàng là thiết chế văn hóa tín ngưỡng trung tâm trong quần thể Đình – Nghè – Chùa của thôn Cẩm Hoàng, gắn liền với sinh hoạt cộng đồng và lễ hội truyền thống của làng. Tư liệu thần phả và lịch sử chi tiết của công trình đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "Cam Hoang Communal House is the central civic-religious landmark within the Communal House – Shrine – Pagoda cluster of Cam Hoang hamlet. Detailed archival records are being compiled by the commune's cultural office."
  },
  {
    id: 9,
    code: "#09",
    name: "Nghè Cẩm Hoàng",
    nameEn: "Cam Hoang Shrine",
    village: "Cẩm Hoàng",
    type: "lang_nghe",
    image: "img_content/9. Nghè Cẩm Hoàng.jpg",
    mapUrl: "[https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m](https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m)",
    desc: "Nghè Cẩm Hoàng là cơ sở tín ngưỡng dân gian cổ thuộc cụm di tích thôn Cẩm Hoàng, gắn với các nghi thức tế tự và rước lễ truyền thống của nhân dân trong làng. Hồ sơ tư liệu chi tiết về lịch sử di tích đang tiếp tục được rà soát, bổ sung từ nguồn lưu trữ địa phương.",
    descEn: "Cam Hoang Shrine is an ancient folk sanctuary within Cam Hoang hamlet's heritage complex, associated with traditional village ritual processions. Detailed historical documentation is being updated from local archives."
  },
  {
    id: 10,
    code: "#10",
    name: "Chùa Cẩm Hoàng",
    nameEn: "Cam Hoang Pagoda",
    village: "Cẩm Hoàng",
    type: "chua",
    image: "img_content/10. Chùa Cẩm Hoàng.jpg",
    mapUrl: "[https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m](https://maps.apple.com/?auid=734941161859012521&ll=21.271540,105.924098&lsp=7618&q=V%E1%BB%8B%20tr%C3%AD%20%C4%91%C3%A1nh%20d%E1%BA%A5u&t=m)",
    desc: "Chùa Cẩm Hoàng hợp cùng Đình và Nghè Cẩm Hoàng tạo nên quần thể di tích văn hóa tâm linh hoàn chỉnh của thôn Cẩm Hoàng, đáp ứng nhu cầu sinh hoạt tín ngưỡng Phật giáo của nhân dân địa phương. Thông tin khảo cứu chi tiết đang tiếp tục được cập nhật.",
    descEn: "Cam Hoang Pagoda joins Cam Hoang Communal House and Shrine to form a unified spiritual heritage complex serving Buddhist worship in Cam Hoang hamlet. Detailed historical research notes are being updated."
  },
  {
    id: 11,
    code: "#11",
    name: "Đình Đông Lâm",
    nameEn: "Dong Lam Communal House",
    village: "Đông Lâm",
    type: "dinh",
    image: "img_content/11. Đình Đông Lâm.jpg",
    mapUrl: "[https://maps.app.goo.gl/t5PEg5zbPCtWkeNJA?g_st=ic](https://maps.app.goo.gl/t5PEg5zbPCtWkeNJA?g_st=ic)",
    desc: "Đình Đông Lâm là công trình kiến trúc tín ngưỡng truyền thống của thôn Đông Lâm, giữ vai trò trung tâm sinh hoạt văn hóa cộng đồng và tổ chức hội làng hằng năm. Tư liệu lịch sử chuyên sâu của di tích đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm sưu tầm, bổ sung.",
    descEn: "Dong Lam Communal House is the traditional religious and community center of Dong Lam hamlet, hosting annual village festivals. Detailed historical records are being compiled by the commune's cultural office."
  },
  {
    id: 12,
    code: "#12",
    name: "Chùa Đông Lâm",
    nameEn: "Dong Lam Pagoda",
    village: "Đông Lâm",
    type: "chua",
    image: "img_content/12. Chùa Đông Lâm.jpg",
    mapUrl: "[https://maps.app.goo.gl/DPv2u8nWo2LcqdbJ8?g_st=ic](https://maps.app.goo.gl/DPv2u8nWo2LcqdbJ8?g_st=ic)",
    desc: "Chùa Đông Lâm là cơ sở thờ tự Phật giáo truyền thống thuộc thôn Đông Lâm, gắn bó mật thiết với đời sống văn hóa tâm linh của cư dân trong thôn. Nội dung tư liệu lịch sử chi tiết đang tiếp tục được cập nhật từ hồ sơ di tích địa phương.",
    descEn: "Dong Lam Pagoda is a traditional Buddhist temple in Dong Lam hamlet closely connected to the spiritual life of local residents. Detailed historical documentation is being updated from local heritage files."
  },
  {
    id: 13,
    code: "#13",
    name: "Đình Nga Trại",
    nameEn: "Nga Trai Communal House",
    village: "Nga Trại",
    type: "dinh",
    image: "img_content/13. Đình Nga Trại.jpg",
    mapUrl: "[https://maps.app.goo.gl/8yR8yKxVdgzdA3Lp7?g_st=ic](https://maps.app.goo.gl/8yR8yKxVdgzdA3Lp7?g_st=ic)",
    desc: "Đình Nga Trại là thiết chế văn hóa truyền thống tiêu biểu của thôn Nga Trại, nơi diễn ra các hoạt động hội họp, tế lễ và sinh hoạt lễ hội cộng đồng của làng. Tư liệu lịch sử chi tiết đang tiếp tục được rà soát, bổ sung từ Ban Văn hóa – Xã hội xã Xuân Cẩm.",
    descEn: "Nga Trai Communal House is a traditional cultural landmark of Nga Trai hamlet serving community gatherings and village rituals. Detailed historical records are being updated by the commune's cultural office."
  },
  {
    id: 14,
    code: "#14",
    name: "Chùa Nga Trại",
    nameEn: "Nga Trai Pagoda",
    village: "Nga Trại",
    type: "chua",
    image: "img_content/14. Chùa nga Trại.jpg",
    mapUrl: "[https://maps.app.goo.gl/8yR8yKxVdgzdA3Lp7?g_st=ic](https://maps.app.goo.gl/8yR8yKxVdgzdA3Lp7?g_st=ic)",
    desc: "Chùa Nga Trại nằm trong cụm di tích đình – chùa của thôn Nga Trại, là không gian sinh hoạt văn hóa tâm linh quen thuộc của nhân dân địa phương. Hồ sơ tư liệu chi tiết về lịch sử kiến tạo chùa đang tiếp tục được bổ sung.",
    descEn: "Nga Trai Pagoda forms part of the communal house–pagoda complex of Nga Trai hamlet, serving as a familiar spiritual center for local residents. Detailed historical records are being updated."
  },
  {
    id: 15,
    code: "#15",
    name: "Đình Hương Câu",
    nameEn: "Huong Cau Communal House",
    village: "Hương Câu",
    type: "dinh",
    image: "img_content/15. Đình Hương Câu.jpg",
    mapUrl: "[https://www.google.com/maps/place//data=!4m2!3m1!1s0x31351acf582aac2f:0x6fbfc1d574ca06fb?entry=s&sa=X&ved=2ahUKEwiIhoX5hsWVAxUhklYBHaANOpYQ4kB6BAgWEAA&hl=vi](https://www.google.com/maps/place//data=!4m2!3m1!1s0x31351acf582aac2f:0x6fbfc1d574ca06fb?entry=s&sa=X&ved=2ahUKEwiIhoX5hsWVAxUhklYBHaANOpYQ4kB6BAgWEAA&hl=vi)",
    desc: "Đình Hương Câu là công trình văn hóa tín ngưỡng truyền thống của thôn Hương Câu, nơi gắn kết cộng đồng dân cư và duy trì các nghi thức lễ hội cổ truyền. Thông tin lịch sử chuyên sâu của di tích đang tiếp tục được cập nhật từ nguồn lưu trữ địa phương.",
    descEn: "Huong Cau Communal House is a traditional religious landmark in Huong Cau hamlet fostering community cohesion and traditional village festivals. Detailed historical notes are being updated from local archives."
  },
  {
    id: 16,
    code: "#16",
    name: "Chùa Cả (Diên Khách Tự)",
    nameEn: "Ca Pagoda (Dien Khach Tu)",
    village: "Hương Câu",
    type: "chua",
    image: "img_content/16. Chùa Cả (Diên khách tự).jpg",
    mapUrl: "[https://www.google.com/maps/search/?api=1&query=21.285254514554815,105.94345969653119](https://www.google.com/maps/search/?api=1&query=21.285254514554815,105.94345969653119)",
    desc: "Chùa Cả (tên chữ là Diên Khách Tự) là cơ sở thờ tự Phật giáo tiêu biểu của thôn Hương Câu, giữ vai trò quan trọng trong đời sống văn hóa tâm linh của nhân dân địa phương. Tư liệu lịch sử chi tiết và văn bia của chùa đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm sưu tầm, bổ sung.",
    descEn: "Ca Pagoda (literary name Dien Khach Tu) is a prominent Buddhist temple in Huong Cau hamlet playing an important role in local spiritual life. Detailed historical and stele records are being compiled by the commune's cultural office."
  },
  {
    id: 17,
    code: "#17",
    name: "Chùa Ngọc Hiên",
    nameEn: "Ngoc Hien Pagoda",
    village: "Hương Câu",
    type: "chua",
    image: "img_content/17. Chùa Ngọc Hiên.jpg",
    mapUrl: "[https://www.google.com/maps/place//data=!4m2!3m1!1s0x31351b003fe11773:0xcecddf40f1ca59a0?entry=s&sa=X&ved=2ahUKEwjgua7dh8WVAxXQZfUHHf_LIAMQ4kB6BAgYEAA&hl=vi](https://www.google.com/maps/place//data=!4m2!3m1!1s0x31351b003fe11773:0xcecddf40f1ca59a0?entry=s&sa=X&ved=2ahUKEwjgua7dh8WVAxXQZfUHHf_LIAMQ4kB6BAgYEAA&hl=vi)",
    desc: "Chùa Ngọc Hiên là một trong những ngôi chùa cổ thuộc đơn vị thôn Hương Câu, góp phần tạo nên hệ thống di tích Phật giáo phong phú của địa phương. Nội dung tư liệu lịch sử chi tiết đang tiếp tục được rà soát, cập nhật.",
    descEn: "Ngoc Hien Pagoda is one of the historic Buddhist temples in Huong Cau hamlet, enriching the area's religious heritage. Detailed historical documentation is being updated."
  },
  {
    id: 18,
    code: "#18",
    name: "Đình Hạc Lâm",
    nameEn: "Hac Lam Communal House",
    village: "Hạc Lâm",
    type: "dinh",
    image: "img_content/18. Đình Hạc Lâm.jpg",
    mapUrl: "[https://maps.app.goo.gl/oZsbGi45bNDS97z79?g_st=ic](https://maps.app.goo.gl/oZsbGi45bNDS97z79?g_st=ic)",
    desc: "Đình Hạc Lâm (xưa còn gọi là đình Hược Lâm) là công trình kiến trúc tín ngưỡng cổ kính tiêu biểu của thôn Hạc Lâm, mang đậm dấu ấn nghệ thuật kiến trúc truyền thống từ thời Lê vùng Kinh Bắc. Cùng với Chùa Già Đề và khu giếng cổ Hạc Lâm, ngôi đình tạo thành quần thể di tích văn hóa làng cổ đặc sắc, nơi lưu giữ ký ức lịch sử và các nghi lễ truyền thống của cộng đồng dân cư.",
    descEn: "Hac Lam Communal House (historically Huoc Lam) is a traditional religious landmark in Hac Lam hamlet bearing architectural hallmarks from the Le dynasty in Kinh Bac. Together with Gia De Pagoda and the ancient village well, it forms an authentic heritage ensemble."
  },
  {
    id: 19,
    code: "#19",
    name: "Chùa Già Đề (Chùa Hạc Lâm)",
    nameEn: "Gia De Pagoda (Hac Lam Pagoda)",
    village: "Hạc Lâm",
    type: "chua",
    image: "img_content/19. CHùa Hạc Lâm.jpg",
    mapUrl: "[https://maps.app.goo.gl/deYg3ExgcLFJ3enB9?g_st=ic](https://maps.app.goo.gl/deYg3ExgcLFJ3enB9?g_st=ic)",
    desc: "Chùa Già Đề (còn gọi là Chùa Hạc Lâm) nằm trong cụm di tích liên hoàn Đình – Chùa – Giếng cổ của thôn Hạc Lâm, mang dấu ấn kiến trúc cổ truyền từ thời Lê vùng Kinh Bắc. Ngôi cổ tự là trung tâm sinh hoạt văn hóa Phật giáo thanh tịnh, gắn bó chặt chẽ với đời sống tinh thần và truyền thống lịch sử của nhân dân thôn Hạc Lâm.",
    descEn: "Gia De Pagoda (also known as Hac Lam Pagoda) forms part of Hac Lam hamlet's interconnected Communal House – Pagoda – Ancient Well complex with Le-dynasty Kinh Bac architectural roots, serving as a serene Buddhist center for the community."
  },
  {
    id: 20,
    code: "#20",
    name: "Lăng quận công Nguyễn Thế Lai",
    nameEn: "Mausoleum of Duke Nguyen The Lai",
    village: "Hạc Lâm",
    type: "lang_nghe",
    image: "img_content/20. Lăng Quận công Nguyễn Thế Lai.jpg",
    mapUrl: "[https://maps.app.goo.gl/2fogaGpJnVpBsnDX6?g_st=ic](https://maps.app.goo.gl/2fogaGpJnVpBsnDX6?g_st=ic)",
    desc: "Lăng quận công Nguyễn Thế Lai tại thôn Hạc Lâm là Di tích Lịch sử – Văn hóa cấp Tỉnh, nơi an nghỉ của vị quan thanh liêm thời phong kiến. Theo sử liệu địa phương, khi về hưu trí tại quê nhà Hạc Lâm, Quận công Nguyễn Thế Lai đã bỏ tiền mua ruộng ban cho dân làng làm ruộng hậu, ruộng thờ cúng. Khu lăng được bao quanh bởi bốn bức tường đá cổ kính cùng hệ thống bia đá và tượng đá chạm khắc công phu.",
    descEn: "The Mausoleum of Duke Nguyen The Lai in Hac Lam hamlet is a Provincial Historical and Cultural Relic honoring an upright mandarin who donated farmland to villagers upon retirement. The complex is enclosed by four ancient stone walls with finely carved steles and statues."
  },
  {
    id: 21,
    code: "#21",
    name: "Chùa Linh Quang",
    nameEn: "Linh Quang Pagoda",
    village: "Mai Hạ",
    type: "chua",
    image: "img_content/21. Chùa Linh Quang.jpg",
    mapUrl: "[https://maps.app.goo.gl/ZmeSYQFfDKm45FSm9?g_st=iz](https://maps.app.goo.gl/ZmeSYQFfDKm45FSm9?g_st=iz)",
    desc: "Chùa Linh Quang là cơ sở thờ tự Phật giáo truyền thống thuộc đơn vị Mai Hạ, đáp ứng nhu cầu sinh hoạt văn hóa tâm linh và lễ hội của nhân dân địa phương. Hồ sơ tư liệu chi tiết về lịch sử xây dựng công trình đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "Linh Quang Pagoda is a traditional Buddhist temple in Mai Ha unit serving local spiritual worship and community festivals. Detailed historical records are being updated by the commune's cultural office."
  },
  {
    id: 22,
    code: "#22",
    name: "Đình Phúc Linh",
    nameEn: "Phuc Linh Communal House",
    village: "Phúc Linh",
    type: "dinh",
    image: "img_content/22. Đình Phúc Linh.jpg",
    mapUrl: "[https://maps.app.goo.gl/D1gvopy6EzZsUBTFA?g_st=iz](https://maps.app.goo.gl/D1gvopy6EzZsUBTFA?g_st=iz)",
    desc: "Đình Phúc Linh là thiết chế văn hóa tín ngưỡng trung tâm của thôn Phúc Linh, nơi tổ chức các sinh hoạt cộng đồng và nghi lễ truyền thống của làng. Tư liệu lịch sử chuyên sâu của di tích đang tiếp tục được rà soát, bổ sung từ nguồn lưu trữ địa phương.",
    descEn: "Phuc Linh Communal House is the central civic-religious landmark of Phuc Linh hamlet hosting community activities and traditional village rituals. Detailed historical records are being updated from local archives."
  },
  {
    id: 23,
    code: "#23",
    name: "Đình Nội Hương",
    nameEn: "Noi Huong Communal House",
    village: "Nội Hương",
    type: "dinh",
    image: "img_content/23. Đình Nội Hương.jpg",
    mapUrl: "[https://maps.app.goo.gl/K6a9hB5eTZooc4cN6?g_st=iz](https://maps.app.goo.gl/K6a9hB5eTZooc4cN6?g_st=iz)",
    desc: "Đình Nội Hương là công trình kiến trúc tín ngưỡng truyền thống của thôn Nội Hương, gắn với lịch sử hình thành làng xã và sinh hoạt lễ hội văn hóa của cư dân địa phương. Thông tin khảo cứu chi tiết đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "Noi Huong Communal House is a traditional religious structure in Noi Huong hamlet tied to local settlement history and village festivals. Detailed historical research notes are being updated by the commune's cultural office."
  },
  {
    id: 24,
    code: "#24",
    name: "Đình Lý Viên",
    nameEn: "Ly Vien Communal House",
    village: "Lý Viên",
    type: "dinh",
    image: "img_content/24. Đình Lý Viên.jpg",
    mapUrl: "[https://maps.app.goo.gl/KNsaDNz9Rz4QEjkw8?g_st=ic](https://maps.app.goo.gl/KNsaDNz9Rz4QEjkw8?g_st=ic)",
    desc: "Đình Lý Viên là biểu tượng văn hóa cộng đồng truyền thống của thôn Lý Viên, giữ vai trò nơi hội họp, tế lễ và bảo tồn phong tục tập quán tốt đẹp của nhân dân trong thôn. Tư liệu lịch sử chi tiết đang tiếp tục được sưu tầm, bổ sung.",
    descEn: "Ly Vien Communal House is the traditional community landmark of Ly Vien hamlet preserving local customs and ritual ceremonies. Detailed historical documentation is being compiled."
  },
  {
    id: 25,
    code: "#25",
    name: "Chùa Lý Viên",
    nameEn: "Ly Vien Pagoda",
    village: "Lý Viên",
    type: "chua",
    image: "img_content/25. Chùa Lý Viên.jpg",
    mapUrl: "[https://maps.app.goo.gl/xcbUv2iHkQiwS9yVA?g_st=ic](https://maps.app.goo.gl/xcbUv2iHkQiwS9yVA?g_st=ic)",
    desc: "Chùa Lý Viên nằm trong cụm di tích đình – chùa của thôn Lý Viên, là cơ sở tín ngưỡng Phật giáo gắn bó lâu đời với đời sống tinh thần của nhân dân địa phương. Nội dung tư liệu lịch sử chi tiết đang tiếp tục được cập nhật từ hồ sơ kiểm kê của xã.",
    descEn: "Ly Vien Pagoda belongs to the communal house–pagoda cluster of Ly Vien hamlet, serving longstanding Buddhist spiritual life for local residents. Detailed historical records are being updated from commune files."
  },
  {
    id: 26,
    code: "#26",
    name: "Chùa Cả",
    nameEn: "Ca Pagoda (Trung Tam)",
    village: "Trung Tâm",
    type: "chua",
    image: "img_content/26. Chùa Cả.jpg",
    mapUrl: "[https://maps.app.goo.gl/fjfUFJMBQNEzErXi6?g_st=ic](https://maps.app.goo.gl/fjfUFJMBQNEzErXi6?g_st=ic)",
    desc: "Chùa Cả tại khu vực Trung Tâm là ngôi chùa truyền thống phục vụ nhu cầu sinh hoạt văn hóa tâm linh và lễ bái Phật giáo của đông đảo nhân dân địa phương. Tư liệu lịch sử chi tiết của công trình đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm rà soát, bổ sung.",
    descEn: "Ca Pagoda in the Trung Tam area is a traditional Buddhist temple serving spiritual worship for local residents. Detailed historical documentation is being updated by the commune's cultural office."
  },
  {
    id: 27,
    code: "#27",
    name: "Đền Long Động",
    nameEn: "Long Dong Temple",
    village: "Tân Cầu Rô",
    type: "lang_nghe",
    image: "img_content/27. Đền Long Động.jpg",
    mapUrl: "[https://maps.apple.com/p/AXdu98a06GiB6H](https://maps.apple.com/p/AXdu98a06GiB6H)",
    desc: "Đền Long Động tọa lạc tại khu vực Tân Cầu Rô, là cơ sở tín ngưỡng cổ kính phụng thờ Đức Thánh Tam Giang (danh tướng Trương Hát) gắn liền với phòng tuyến sông Cầu lịch sử. Công trình mang giá trị văn hóa tâm linh sâu sắc và là nơi nhân dân địa phương tổ chức lễ hội truyền thống hằng năm vào ngày 12 tháng 9 Âm lịch.",
    descEn: "Long Dong Temple in Tan Cau Ro is an ancient sanctuary dedicated to Saint Tam Giang (General Truong Hat) along the historic Cau River defense line, hosting an annual traditional festival on the 12th day of the 9th lunar month."
  },
  {
    id: 28,
    code: "#28",
    name: "Đình Trâu Lỗ",
    nameEn: "Trau Lo Communal House",
    village: "Châu Lỗ",
    type: "dinh",
    image: "img_content/28. Đình Trâu Lỗ.jpg",
    mapUrl: "[https://maps.app.goo.gl/hGEMWjBFC6t5NJmf7?g_st=iz](https://maps.app.goo.gl/hGEMWjBFC6t5NJmf7?g_st=iz)",
    desc: "Đình Trâu Lỗ tại thôn Châu Lỗ là Di tích Kiến trúc – Nghệ thuật cấp Quốc gia (được công nhận năm 1994). Ngôi đình cổ kính phụng thờ Đức Thánh Tam Giang cùng Vua Ông, Vua Bà, nổi bật với nghệ thuật chạm khắc gỗ dân gian tinh xảo và gắn liền với truyền thống hiếu học, khoa bảng lâu đời của vùng đất Trâu Lỗ xưa.",
    descEn: "Trau Lo Communal House in Chau Lo hamlet is a National Architectural and Artistic Relic (designated in 1994), dedicated to Saint Tam Giang, Vua Ong, and Vua Ba, renowned for its traditional folk woodcarvings and scholarly heritage."
  },
  {
    id: 29,
    code: "#29",
    name: "Đền Trâu Lỗ (Đền Châu Lỗ)",
    nameEn: "Trau Lo Temple (Chau Lo Temple)",
    village: "Châu Lỗ",
    type: "lang_nghe",
    image: "img_content/29. Đền Châu Lỗ.jpg",
    mapUrl: "[https://maps.app.goo.gl/hGEMWjBFC6t5NJmf7?g_st=iz](https://maps.app.goo.gl/hGEMWjBFC6t5NJmf7?g_st=iz)",
    desc: "Đền Trâu Lỗ (Đền Châu Lỗ) nằm trong quần thể Di tích Kiến trúc – Nghệ thuật cấp Quốc gia tại thôn Châu Lỗ cùng với Đình Trâu Lỗ. Ngôi đền cổ kính lưu giữ nhiều giá trị văn hóa tín ngưỡng truyền thống, gắn với tục thờ phụng các bậc tiền nhân có công với dân với nước và truyền thống văn hiến của làng.",
    descEn: "Trau Lo Temple (Chau Lo Temple) forms part of Chau Lo hamlet's National Architectural and Artistic Relic complex alongside Trau Lo Communal House, preserving traditional veneration of historical benefactors and local cultural heritage."
  },
  {
    id: 30,
    code: "#30",
    name: "Lăng cụ Nghè Sổ (Đình Nguyên Nguyễn Đình Tuân)",
    nameEn: "Mausoleum of Laureate Nghe So (Dinh Nguyen Nguyen Dinh Tuan)",
    village: "Châu Lỗ",
    type: "lang_nghe",
    image: "img_content/30. Lăng cụ Nghè Sổ.jpg",
    mapUrl: "[https://maps.app.goo.gl/ypqGEuvDG4Wx3PYs6?g_st=iz](https://maps.app.goo.gl/ypqGEuvDG4Wx3PYs6?g_st=iz)",
    desc: "Lăng cụ Nghè Sổ tại thôn Châu Lỗ là khu lăng mộ danh nhân khoa bảng Đình nguyên Tiến sĩ Nguyễn Đình Tuân (1867–1941, thường gọi là cụ Nghè Sổ). Ông là vị khoa bảng xuất sắc đỗ đầu kỳ thi Đình năm Tân Sửu (1901) dưới triều vua Thành Thái, là biểu tượng rạng rỡ cho truyền thống hiếu học và tinh thần tôn sư trọng đạo của quê hương Xuân Cẩm.",
    descEn: "Located in Chau Lo hamlet, this mausoleum honors First-Rank Palace Laureate Dr. Nguyen Dinh Tuan (1867–1941, popularly known as Nghe So), who placed first in the 1901 Imperial Court Examination under King Thanh Thai and stands as a proud symbol of local scholarship."
  },
  {
    id: 31,
    code: "#31",
    name: "Chùa An Lạc",
    nameEn: "An Lac Pagoda",
    village: "Mai Thượng",
    type: "chua",
    image: "img_content/31. Chùa An Lạc.jpg",
    mapUrl: "[https://maps.app.goo.gl/WASQDyVvWeQ4B1vF7?g_st=iz](https://maps.app.goo.gl/WASQDyVvWeQ4B1vF7?g_st=iz)",
    desc: "Chùa An Lạc là cơ sở thờ tự Phật giáo truyền thống thuộc đơn vị Mai Thượng, góp phần gìn giữ đời sống văn hóa tâm linh và nét đẹp sinh hoạt lễ hội của nhân dân địa phương. Tư liệu lịch sử chi tiết của công trình đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "An Lac Pagoda is a traditional Buddhist temple in Mai Thuong unit supporting local spiritual worship and community festivals. Detailed historical records are being updated by the commune's cultural office."
  },
  {
    id: 32,
    code: "#32",
    name: "Đình Nguyễn",
    nameEn: "Nguyen Communal House",
    village: "Nguyễn",
    type: "dinh",
    image: "img_content/32. Đình Nguyễn.jpg",
    mapUrl: "[https://maps.app.goo.gl/62JRd7Rki1iM9p2d7?g_st=iz](https://maps.app.goo.gl/62JRd7Rki1iM9p2d7?g_st=iz)",
    desc: "Đình Nguyễn là công trình kiến trúc tín ngưỡng truyền thống của thôn Nguyễn, giữ vai trò trung tâm sinh hoạt cộng đồng và tổ chức các nghi thức lễ hội cổ truyền của làng. Hồ sơ tư liệu chi tiết về thần phả và lịch sử xây dựng đang tiếp tục được sưu tầm, bổ sung.",
    descEn: "Nguyen Communal House is the traditional religious and community landmark of Nguyen hamlet hosting annual village rituals. Detailed historical records are being compiled."
  },
  {
    id: 33,
    code: "#33",
    name: "Chùa Nguyễn",
    nameEn: "Nguyen Pagoda",
    village: "Nguyễn",
    type: "chua",
    image: "img_content/33. Chùa Nguyễn.jpg",
    mapUrl: "[https://maps.app.goo.gl/62JRd7Rki1iM9p2d7?g_st=iz](https://maps.app.goo.gl/62JRd7Rki1iM9p2d7?g_st=iz)",
    desc: "Chùa Nguyễn nằm trong cụm di tích đình – chùa truyền thống của thôn Nguyễn, là nơi sinh hoạt tín ngưỡng Phật giáo quen thuộc của cư dân địa phương. Nội dung tư liệu lịch sử chi tiết đang tiếp tục được cập nhật từ nguồn lưu trữ của xã.",
    descEn: "Nguyen Pagoda belongs to the traditional communal house–pagoda cluster of Nguyen hamlet, serving local Buddhist spiritual life. Detailed historical documentation is being updated from commune records."
  },
  {
    id: 34,
    code: "#34",
    name: "Đình Đông Trước",
    nameEn: "Dong Truoc Communal House",
    village: "Đông Trước",
    type: "dinh",
    image: "img_content/34. Đình Đông Trước.jpg",
    mapUrl: "[https://maps.app.goo.gl/8DmfaLMSGxHHfcS57?g_st=iz](https://maps.app.goo.gl/8DmfaLMSGxHHfcS57?g_st=iz)",
    desc: "Đình Đông Trước là thiết chế văn hóa truyền thống tiêu biểu của thôn Đông Trước, gắn bó với lịch sử hình thành làng xã và sinh hoạt lễ hội cộng đồng hằng năm. Tư liệu lịch sử chuyên sâu của di tích đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm rà soát, bổ sung.",
    descEn: "Dong Truoc Communal House is a traditional cultural landmark in Dong Truoc hamlet linked to local settlement history and annual community festivals. Detailed historical notes are being updated by the commune's cultural office."
  },
  {
    id: 35,
    code: "#35",
    name: "Chùa Thanh Quốc",
    nameEn: "Thanh Quoc Pagoda",
    village: "Đông Trước",
    type: "chua",
    image: "img_content/35. Chùa Thanh Quốc.jpg",
    mapUrl: "[https://maps.app.goo.gl/8DmfaLMSGxHHfcS57?g_st=iz](https://maps.app.goo.gl/8DmfaLMSGxHHfcS57?g_st=iz)",
    desc: "Chùa Thanh Quốc là cơ sở thờ tự Phật giáo cổ truyền thuộc thôn Đông Trước, hợp cùng Đình Đông Trước tạo nên không gian văn hóa tâm linh truyền thống của làng. Hồ sơ tư liệu chi tiết về lịch sử kiến tạo công trình đang tiếp tục được cập nhật.",
    descEn: "Thanh Quoc Pagoda is a traditional Buddhist temple in Dong Truoc hamlet, joining Dong Truoc Communal House to form the village's spiritual core. Detailed architectural history records are being updated."
  },
  {
    id: 36,
    code: "#36",
    name: "Nghè Ngũ Giáp",
    nameEn: "Ngu Giap Shrine",
    village: "Mai Thượng",
    type: "lang_nghe",
    image: "img_content/36. Nghè Ngũ Giáp.jpg",
    mapUrl: "[https://maps.app.goo.gl/cDFqooRNSK9857Dm8?g_st=iz](https://maps.app.goo.gl/cDFqooRNSK9857Dm8?g_st=iz)",
    desc: "Nghè Ngũ Giáp là di tích tín ngưỡng dân gian truyền thống tại đơn vị Mai Thượng, gắn với sinh hoạt văn hóa cộng đồng của các giáp trong làng từ xưa. Tư liệu lịch sử chi tiết của di tích đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm sưu tầm, bổ sung.",
    descEn: "Ngu Giap Shrine is a traditional folk sanctuary in Mai Thuong unit associated with historic village guild rituals. Detailed historical records are being compiled by the commune's cultural office."
  },
  {
    id: 37,
    code: "#37",
    name: "Đình Làng San",
    nameEn: "Lang San Communal House",
    village: "San",
    type: "dinh",
    image: "img_content/37. Đình San.jpg",
    mapUrl: "[https://maps.app.goo.gl/JWzjcFbhhZV7TuZ1A?g_st=ic](https://maps.app.goo.gl/JWzjcFbhhZV7TuZ1A?g_st=ic)",
    desc: "Đình Làng San là công trình kiến trúc tín ngưỡng cổ truyền của thôn San, giữ vai trò trung tâm sinh hoạt văn hóa cộng đồng và lưu giữ các nghi lễ truyền thống của nhân dân trong thôn. Nội dung tư liệu lịch sử chi tiết đang tiếp tục được cập nhật.",
    descEn: "Lang San Communal House is a traditional religious structure in San hamlet serving as the center of community cultural life and village rituals. Detailed historical records are being updated."
  },
  {
    id: 38,
    code: "#38",
    name: "Chùa Làng San",
    nameEn: "Lang San Pagoda",
    village: "San",
    type: "chua",
    image: "img_content/38. Chùa làng San.jpg",
    mapUrl: "[https://maps.app.goo.gl/JWzjcFbhhZV7TuZ1A?g_st=ic](https://maps.app.goo.gl/JWzjcFbhhZV7TuZ1A?g_st=ic)",
    desc: "Chùa Làng San nằm trong cụm di tích đình – chùa truyền thống của thôn San, là nơi sinh hoạt văn hóa tâm linh và lễ bái Phật giáo của cư dân địa phương. Hồ sơ tư liệu chi tiết về lịch sử xây dựng chùa đang tiếp tục được bổ sung.",
    descEn: "Lang San Pagoda belongs to the traditional communal house–pagoda cluster of San hamlet, serving local Buddhist spiritual life. Detailed historical documentation is being updated."
  },
  {
    id: 39,
    code: "#39",
    name: "Chùa Ân Quang",
    nameEn: "An Quang Pagoda",
    village: "Mai Trung",
    type: "chua",
    image: "img_content/39. Chùa Ân Quang.jpg",
    mapUrl: "[https://maps.app.goo.gl/gRbzpbHuowsY75QD9?g_st=az](https://maps.app.goo.gl/gRbzpbHuowsY75QD9?g_st=az)",
    desc: "Chùa Ân Quang là cơ sở thờ tự Phật giáo truyền thống thuộc đơn vị Mai Trung, gắn bó mật thiết với đời sống tinh thần và sinh hoạt văn hóa lễ hội của nhân dân địa phương. Tư liệu lịch sử chuyên sâu đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "An Quang Pagoda is a traditional Buddhist temple in Mai Trung unit closely connected to local spiritual and cultural life. Detailed historical records are being updated by the commune's cultural office."
  },
  {
    id: 40,
    code: "#40",
    name: "Đình Ngũ Phúc",
    nameEn: "Ngu Phuc Communal House",
    village: "Ngọ Phúc",
    type: "dinh",
    image: "img_content/40. Đình Ngũ Phúc.jpg",
    mapUrl: "[https://maps.app.goo.gl/YNjpXZ1xAnW7qiTw5?g_st=iz](https://maps.app.goo.gl/YNjpXZ1xAnW7qiTw5?g_st=iz)",
    desc: "Đình Ngũ Phúc là thiết chế văn hóa tín ngưỡng truyền thống của thôn Ngọ Phúc, nơi hội họp cộng đồng và duy trì các sinh hoạt lễ hội cổ truyền của làng. Thông tin tư liệu lịch sử chi tiết đang tiếp tục được rà soát, bổ sung từ nguồn lưu trữ địa phương.",
    descEn: "Ngu Phuc Communal House is the traditional religious and community landmark of Ngo Phuc hamlet preserving village festivals and customs. Detailed historical records are being updated from local archives."
  },
  {
    id: 41,
    code: "#41",
    name: "Chùa Ngọ Khổng, Đền Vường Ngọ Khổng",
    nameEn: "Ngo Khong Pagoda & Vuong Ngo Khong Temple",
    village: "Ngọ Khổng",
    type: "chua",
    image: "img_content/41. Chùa Ngọ Khổng.jpg",
    images: [
      "img_content/41. Chùa Ngọ Khổng.jpg",
      "img_content/41.1. Đền Vường ngọ Khổng.jpg"
    ],
    mapUrl: "[https://maps.app.goo.gl/kVoijM3ijjB8QTAD9](https://maps.app.goo.gl/kVoijM3ijjB8QTAD9)",
    mapUrlSecondary: "[https://maps.app.goo.gl/NxGXtgFLjq7mMSas5?g_st=ic](https://maps.app.goo.gl/NxGXtgFLjq7mMSas5?g_st=ic)",
    desc: "Quần thể Chùa Ngọ Khổng và Đền Vường Ngọ Khổng tại thôn Ngọ Khổng là cụm di tích văn hóa tâm linh – tín ngưỡng truyền thống của địa phương, kết hợp hài hòa giữa không gian thờ Phật và tín ngưỡng dân gian. Hồ sơ tư liệu chi tiết về lịch sử di tích đang tiếp tục được Ban Văn hóa – Xã hội xã Xuân Cẩm cập nhật.",
    descEn: "The Ngo Khong Pagoda and Vuong Ngo Khong Temple complex in Ngo Khong hamlet unites Buddhist worship and traditional folk veneration. Detailed historical documentation is being updated by the commune's cultural office."
  },
  {
    id: 42,
    code: "#42",
    name: "Đình Ngọ Xá",
    nameEn: "Ngo Xa Communal House",
    village: "Ngọ Xá",
    type: "dinh",
    image: "img_content/42. Đình Ngọ Xá.jpg",
    mapUrl: "[https://maps.app.goo.gl/SpAbG6WxnNsrmiVe8?g_st=ic](https://maps.app.goo.gl/SpAbG6WxnNsrmiVe8?g_st=ic)",
    desc: "Đình Ngọ Xá là công trình kiến trúc tín ngưỡng truyền thống của thôn Ngọ Xá, giữ vai trò trung tâm sinh hoạt văn hóa cộng đồng và gắn kết tình làng nghĩa xóm của nhân dân địa phương. Tư liệu lịch sử chuyên sâu của di tích đang tiếp tục được sưu tầm, bổ sung.",
    descEn: "Ngo Xa Communal House is a traditional religious landmark in Ngo Xa hamlet serving as the center of community cultural life. Detailed historical documentation is being compiled."
  }
];

// Danh sách ảnh chùa tiêu biểu dùng cho Hero Slideshow
const HERO_PAGODA_SLIDES = [
  { image: "img_content/2. Chùa Xuân Biều.jpg", titleVi: "Chùa Xuân Biều • Thôn Xuân Biều", titleEn: "Xuan Bieu Pagoda" },
  { image: "img_content/4. Chùa Diên Quang.jpg", titleVi: "Chùa Diên Quang • Thôn Cẩm Bào", titleEn: "Dien Quang Pagoda" },
  { image: "img_content/7. Chùa Cẩm Xuyên.jpg", titleVi: "Chùa Cẩm Xuyên • Thôn Cẩm Xuyên", titleEn: "Cam Xuyen Pagoda" },
  { image: "img_content/16. Chùa Cả (Diên khách tự).jpg", titleVi: "Chùa Cả (Diên Khách Tự) • Thôn Hương Câu", titleEn: "Ca Pagoda (Dien Khach Tu)" },
  { image: "img_content/25. Chùa Lý Viên.jpg", titleVi: "Chùa Lý Viên • Thôn Lý Viên", titleEn: "Ly Vien Pagoda" },
  { image: "img_content/35. Chùa Thanh Quốc.jpg", titleVi: "Chùa Thanh Quốc • Thôn Đông Trước", titleEn: "Thanh Quoc Pagoda" }
];

// Cờ SVG sắc nét cho VI / EN
const FLAG_SVGS = {
  vi: `<svg viewBox="0 0 30 20" width="20" height="14">
        <rect width="30" height="20" rx="2" fill="#da251d"/>
        <polygon points="15,4 16.76,9.41 22.45,9.41 17.85,12.75 19.61,18.16 15,14.82 10.39,18.16 12.15,12.75 7.55,9.41 13.24,9.41" fill="#ffff00"/>
      </svg>`,
  en: `<svg viewBox="0 0 30 20" width="20" height="14">
        <rect width="30" height="20" rx="2" fill="#012169"/>
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#ffffff" stroke-width="3.6"/>
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="2"/>
        <path d="M15,0 V20 M0,10 H30" stroke="#ffffff" stroke-width="6"/>
        <path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.4"/>
      </svg>`
};

// Từ điển song ngữ Việt - Anh
const I18N = {
  vi: {
    brandTitle: "TUỔI TRẺ XÃ XUÂN CẨM",
    brandSub: "Bản đồ số địa chỉ đỏ",
    navDirectory: "42 Di tích",
    navSafety: "5 Điểm hỗ trợ",
    visitorLabel: "Lượt xem:",
    heroTag: "Công trình Thanh niên • Bản đồ số địa chỉ đỏ 2026",
    heroTitle: 'Tự Hào Quê Hương & Bản Đồ Số Địa Chỉ Đỏ <span class="text-highlight-gold">Xã Xuân Cẩm</span>',
    introEyebrow: "Giới thiệu Bản đồ số địa chỉ đỏ",
    introHeading: "Kết Nối Giá Trị Văn Hóa Lịch Sử Trên Nền Tảng Số",
    heroDesc: "Sản phẩm xung kích của Đoàn Thanh niên xã Xuân Cẩm xây dựng Bản đồ số địa chỉ đỏ nhằm quảng bá 42 di tích lịch sử – văn hóa tiêu biểu cùng hệ thống 5 trụ sở hỗ trợ tại địa phương. Hỗ trợ tra cứu thông minh, chỉ đường tọa độ trực tiếp, thuyết minh tự động và mã QR gắn biển tại thực địa.",
    statSites: "Di tích lịch sử – văn hóa",
    statSupport: "Trụ sở & điểm hỗ trợ",
    statQr: "Thuyết minh & chỉ đường",
    btnExplore: "Khám phá 42 điểm đến",
    btnSupport: "Xem 5 điểm hỗ trợ",
    dirEyebrow: "Bản đồ số địa chỉ đỏ 2026",
    dirTitle: "Danh Mục 42 Di Tích Trên Địa Bàn Xã Xuân Cẩm",
    showingLabel: "Đang hiển thị:",
    searchPlaceholder: "Tìm tên di tích, thôn (vd: Xuân Biều, Bác Hồ, Trâu Lỗ, Lăng đá...)",
    filterVillageLabel: "Đơn vị / Thôn:",
    optAllVillages: "Tất cả đơn vị",
    filterTypeLabel: "Loại hình:",
    optAllTypes: "Tất cả loại hình",
    optDinh: "Đình làng",
    optChua: "Chùa cổ",
    optLangNghe: "Lăng mộ, Đền & Nghè",
    optCachMang: "Di tích Lịch sử – Cách mạng",
    btnReset: "↺ Đặt lại",
    btnShowAll: "Hiển thị tất cả 42 di tích",
    emptyTitle: "Không tìm thấy di tích phù hợp",
    emptyDesc: "Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc đơn vị / loại hình để xem toàn bộ 42 điểm đến.",
    safetyEyebrow: "Đồng hành cùng nhân dân & du khách",
    safetyTitle: "5 Trụ Sở & Điểm Hỗ Trợ Tại Địa Phương",
    supportCountBadge: "05 điểm hỗ trợ",
    sup1Badge: "Hành chính & Dịch vụ công",
    sup1Title: "Khu Trung tâm Hành chính & Dịch vụ công xã Xuân Cẩm",
    sup1Desc: "Bao gồm trụ sở Đảng ủy, UBND, Trung tâm Cung ứng Dịch vụ sự nghiệp công và Trung tâm Phục vụ hành chính công xã Xuân Cẩm — đầu mối tiếp nhận thông tin, giải quyết thủ tục hành chính và hỗ trợ nhân dân, du khách về công tác, tham quan địa phương.",
    sup2Badge: "Mặt trận & Đoàn thể",
    sup2Title: "Trụ sở Ủy ban MTTQ và các tổ chức Chính trị xã hội xã Xuân Cẩm",
    sup2Desc: "Đầu mối kết nối các hoạt động cộng đồng, Đoàn Thanh niên xung kích tình nguyện hướng dẫn và đồng hành cùng du khách tại các điểm di tích.",
    sup3Badge: "Y tế & Sơ cứu",
    sup3Title: "Trạm Y tế xã Xuân Cẩm",
    sup3Desc: "Hỗ trợ chăm sóc sức khỏe ban đầu, sơ cứu và tư vấn y tế kịp thời cho nhân dân cùng du khách thập phương khi về tham quan, dự lễ hội.",
    sup4Badge: "An ninh & Trật tự",
    sup4Title: "Công an xã Xuân Cẩm",
    sup4Desc: "Đảm bảo an ninh trật tự, an toàn giao thông trên các tuyến đường liên thôn và hỗ trợ giải quyết các tình huống khẩn cấp cho du khách.",
    sup5Badge: "Quốc phòng & Cứu hộ",
    sup5Title: "Ban Chỉ huy Quân sự xã Xuân Cẩm",
    sup5Desc: "Phối hợp giữ gìn trật tự trị an, phòng chống thiên tai, cứu hộ cứu nạn và bảo vệ an toàn các khu di tích lịch sử – cách mạng trên địa bàn.",
    btnFindMap: "Chỉ đường bản đồ",
    btnDirections: "Chỉ đường",
    btnDetailQr: "Chi tiết & QR",
    footerSub: "Tuổi trẻ xung kích – Bảo tồn và phát huy giá trị di sản quê hương",
    footerCopy: "© 2026 Bản đồ số địa chỉ đỏ – Danh sách 42 di tích xã Xuân Cẩm. Hỗ trợ quét mã QR tại điểm di tích.",
    zoomHint: "🔍 Phóng to ảnh",
    qrHeading: "Mã QR Gắn Biển Thực Địa",
    qrSub: "Du khách quét mã để mở trang thuyết minh và bản đồ chỉ đường của di tích này.",
    btnDownloadQr: "Tải ảnh biển QR (.PNG)",
    btnAudioPlay: "Nghe thuyết minh",
    btnAudioStop: "Dừng đọc",
    audioReady: "Sẵn sàng phát thuyết minh di tích",
    audioPlaying: "Đang phát thuyết minh...",
    audioPlayingFallback: "Đang đọc thuyết minh tự động...",
    overviewHeading: "Giới thiệu giá trị lịch sử – văn hóa",
    btnOpenMaps: "Mở bản đồ chỉ đường",
    btnShareLink: "Sao chép liên kết",
    typeLabels: {
      dinh: "Đình làng",
      chua: "Chùa cổ",
      lang_nghe: "Lăng, Đền & Nghè",
      cach_mang: "Di tích Cách mạng"
    },
    toastCopied: "Đã sao chép liên kết di tích vào bộ nhớ tạm!",
    toastQrSaved: "Đã tải xuống ảnh biển mã QR Bản đồ số địa chỉ đỏ!"
  },
  en: {
    brandTitle: "XUAN CAM YOUTH UNION",
    brandSub: "Digital Red Address Map",
    navDirectory: "42 Heritage Sites",
    navSafety: "5 Support Points",
    visitorLabel: "Views:",
    heroTag: "Youth Union Initiative • Digital Red Address Map 2026",
    heroTitle: 'Homeland Pride & Digital Red Address Map of <span class="text-highlight-gold">Xuan Cam Commune</span>',
    introEyebrow: "About the Digital Red Address Map",
    introHeading: "Connecting Historical & Cultural Values on a Digital Platform",
    heroDesc: "A youth-led digital transformation initiative by Xuan Cam Youth Union building the Digital Red Address Map to showcase 42 historical and cultural relics alongside 5 local support headquarters with GPS directions, automated audio guides, and on-site QR plaques.",
    statSites: "Historical & cultural sites",
    statSupport: "Local support headquarters",
    statQr: "Audio guide & GPS maps",
    btnExplore: "Explore 42 Destinations",
    btnSupport: "View 5 Support Points",
    dirEyebrow: "2026 Digital Red Address Map",
    dirTitle: "Directory of 42 Heritage Sites in Xuan Cam Commune",
    showingLabel: "Showing:",
    searchPlaceholder: "Search site name or hamlet (e.g. Xuan Bieu, Ho Chi Minh, Trau Lo...)",
    filterVillageLabel: "Hamlet / Unit:",
    optAllVillages: "All units",
    filterTypeLabel: "Category:",
    optAllTypes: "All categories",
    optDinh: "Communal House (Đình)",
    optChua: "Ancient Pagoda (Chùa)",
    optLangNghe: "Mausoleum, Temple & Shrine",
    optCachMang: "Revolutionary Relic",
    btnReset: "↺ Reset",
    btnShowAll: "Show all 42 sites",
    emptyTitle: "No matching heritage sites found",
    emptyDesc: "Try adjusting your search keywords or resetting filters to view all 42 destinations.",
    safetyEyebrow: "Accompanying Residents & Visitors",
    safetyTitle: "5 Local Headquarters & Visitor Support Points",
    supportCountBadge: "05 support points",
    sup1Badge: "Administration & Public Services",
    sup1Title: "Xuan Cam Administrative & Public Service Complex",
    sup1Desc: "Encompasses the Party Committee, People's Committee, Public Service Supply Center, and Public Administration Service Center — handling administrative procedures and assisting residents, delegations, and visitors.",
    sup2Badge: "Fatherland Front & Unions",
    sup2Title: "Xuan Cam Fatherland Front & Socio-Political Organizations Headquarters",
    sup2Desc: "Coordinates community outreach and Youth Union volunteers assisting visitors across local heritage destinations.",
    sup3Badge: "Medical & First Aid",
    sup3Title: "Xuan Cam Commune Health Station",
    sup3Desc: "Provides primary healthcare, first aid, and medical assistance for residents and visitors attending local festivals.",
    sup4Badge: "Security & Order",
    sup4Title: "Xuan Cam Commune Police Station",
    sup4Desc: "Ensures public safety, inter-village traffic order, and emergency assistance for travelers.",
    sup5Badge: "Defense & Rescue",
    sup5Title: "Xuan Cam Commune Military Command",
    sup5Desc: "Coordinates local security, disaster response, rescue operations, and protection of historical relics.",
    btnFindMap: "Open map directions",
    btnDirections: "Directions",
    btnDetailQr: "Details & QR",
    footerSub: "Proactive Youth – Preserving & Promoting Homeland Heritage",
    footerCopy: "© 2026 Digital Red Address Map – 42 Heritage Sites of Xuan Cam Commune. Supports on-site QR code scanning.",
    zoomHint: "🔍 Zoom photo",
    qrHeading: "On-Site Plaque QR Code",
    qrSub: "Visitors can scan this QR code to open the audio guide and map directions.",
    btnDownloadQr: "Download QR Plaque (.PNG)",
    btnAudioPlay: "Play Audio Guide",
    btnAudioStop: "Stop Audio",
    audioReady: "Ready to play site narration",
    audioPlaying: "Playing audio guide...",
    audioPlayingFallback: "Playing automated narration...",
    overviewHeading: "Historical & Cultural Overview",
    btnOpenMaps: "Open Map Directions",
    btnShareLink: "Copy Direct Link",
    typeLabels: {
      dinh: "Communal House",
      chua: "Ancient Pagoda",
      lang_nghe: "Mausoleum, Temple & Shrine",
      cach_mang: "Revolutionary Relic"
    },
    toastCopied: "Direct site link copied to clipboard!",
    toastQrSaved: "Printable Digital Red Address Map QR plaque PNG downloaded!"
  }
};

// Trạng thái ứng dụng
let currentLang = "vi";
let currentModalSite = null;
let isSpeaking = false;
let currentAudioPlayer = null;
let revealObserver = null;
let currentHeroSlide = 0;
let heroSlideTimer = null;

// Bỏ dấu tiếng Việt để tìm kiếm thông minh
function removeVietnameseTones(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

// Hiển thị tên đơn vị chuẩn xác
function formatUnitLabel(unit, lang) {
  if (lang === "vi") {
    return unit === "Trung Tâm" ? "Khu Trung Tâm" : `Thôn ${unit}`;
  }
  return unit === "Trung Tâm" ? "Trung Tam Area" : `${unit} Hamlet`;
}

// Fallback SVG tông sáng Đoàn Thanh niên nếu ảnh chưa có hoặc đường dẫn sai
function handleImageFallback(imgEl) {
  if (imgEl.dataset.fallbackApplied === "true") return;
  imgEl.dataset.fallbackApplied = "true";
  const label = imgEl.dataset.fallbackTitle || imgEl.alt || "Di tích Xã Xuân Cẩm";
  const svg = `<svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <path d="M180 260 L400 130 L620 260 Z" fill="#005bb5" opacity="0.22"/>
    <rect x="210" y="260" width="380" height="120" rx="10" fill="#ffffff" stroke="#005bb5" stroke-opacity="0.35"/>
    <text x="400" y="322" fill="#005bb5" font-family="sans-serif" font-size="21" font-weight="bold" text-anchor="middle">${label}</text>
    <text x="400" y="352" fill="#475569" font-family="sans-serif" font-size="14" text-anchor="middle">Đặt ảnh vào thư mục img_content/ để hiển thị ảnh thực tế</text>
  </svg>`;
  imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// ============================================================================
// HERO SLIDESHOW ẢNH CÁC CHÙA + LỚP PHỦ ĐEN OPACITY THẤP + CROSSFADE MƯỢT
// ============================================================================
function initHeroSlideshow() {
  const slidesWrap = document.getElementById("heroSlides");
  const dotsWrap = document.getElementById("heroDots");
  if (!slidesWrap || !dotsWrap) return;

  slidesWrap.innerHTML = HERO_PAGODA_SLIDES.map(
    (s, idx) => `
      <img
        src="${s.image}"
        alt="${s.titleVi}"
        class="hero-slide ${idx === 0 ? "active" : ""}"
        onerror="handleImageFallback(this)"
      />`
  ).join("");

  dotsWrap.innerHTML = HERO_PAGODA_SLIDES.map(
    (s, idx) => `
      <button
        type="button"
        class="hero-dot ${idx === 0 ? "active" : ""}"
        aria-label="Slide ${idx + 1}"
        onclick="goToHeroSlide(${idx})"
      ></button>`
  ).join("");

  updateHeroSlideCaption();
  startHeroSlideTimer();
}

function updateHeroSlideCaption() {
  const captionEl = document.getElementById("heroSlideCaption");
  const slide = HERO_PAGODA_SLIDES[currentHeroSlide];
  if (captionEl && slide) {
    captionEl.textContent = currentLang === "vi" ? slide.titleVi : slide.titleEn;
  }
}

function goToHeroSlide(index) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  if (!slides.length) return;

  const nextIndex = (index + slides.length) % slides.length;
  if (nextIndex === currentHeroSlide) return;

  slides.forEach((el, i) => {
    el.classList.remove("prev");
    if (i === currentHeroSlide) {
      el.classList.add("prev");
    }
    el.classList.toggle("active", i === nextIndex);
  });

  currentHeroSlide = nextIndex;
  dots.forEach((el, i) => el.classList.toggle("active", i === currentHeroSlide));
  updateHeroSlideCaption();
  startHeroSlideTimer();
}

function startHeroSlideTimer() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    if (!document.hidden) {
      goToHeroSlide(currentHeroSlide + 1);
    }
  }, 5500);
}

// ============================================================================
// HIỆU ỨNG XUẤT HIỆN KHI CUỘN TRANG (SCROLL REVEAL)
// ============================================================================
function initScrollReveal() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  observeReveals(document);
}

function observeReveals(root = document) {
  const items = root.querySelectorAll(".reveal:not(.is-visible)");
  if (!revealObserver) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  items.forEach((el) => revealObserver.observe(el));
}

// ============================================================================
// HIỆU ỨNG CHỮ CHUYỂN ĐỘNG KHI LƯỚT XUỐNG (HERO PARALLAX + REVEAL + COUNT-UP)
// ============================================================================
function wrapRevealHeadings() {
  document.querySelectorAll(".intro-heading, .section-title").forEach((heading) => {
    if (heading.querySelector(".text-reveal-line")) return;
    heading.classList.add("text-reveal-mask");
    heading.innerHTML = `<span class="text-reveal-line">${heading.innerHTML}</span>`;
  });
}

function initScrollTextAnimations() {
  wrapRevealHeadings();

  const heroBanner = document.querySelector(".hero-banner");
  const heroContent = document.querySelector(".hero-banner-content");
  const heroSlides = document.getElementById("heroSlides");

  let ticking = false;
  function updateHeroParallax() {
    if (!heroBanner || !heroContent) return;
    const scrollY = window.scrollY;
    const heroHeight = heroBanner.offsetHeight || 600;

    if (scrollY <= heroHeight) {
      const progress = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.78)));
      heroContent.style.transform = `translate3d(0, ${scrollY * 0.26}px, 0)`;
      heroContent.style.opacity = String(1 - progress * 0.9);
      if (heroSlides) {
        heroSlides.style.transform = `translate3d(0, ${scrollY * 0.14}px, 0)`;
      }
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking && window.innerWidth > 768) {
        window.requestAnimationFrame(updateHeroParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  const statSection = document.querySelector(".intro-stats");
  if (statSection && "IntersectionObserver" in window) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          statSection.querySelectorAll(".stat-box strong").forEach((el) => {
            const raw = el.textContent.trim();
            const match = raw.match(/^0*(\d+)$/);
            if (!match) return;
            const target = parseInt(match[1], 10);
            const padZero = raw.startsWith("0") && target < 10;
            const duration = 1100;
            const start = performance.now();

            function tick(now) {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              const current = Math.round(eased * target);
              el.textContent = padZero ? String(current).padStart(2, "0") : String(current);
              if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
          statObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );
    statObserver.observe(statSection);
  }
}

// ============================================================================
// HIỆU ỨNG ĐIỂM SÁNG LUÂN PHIÊN TRÊN LƯỚI 42 DI TÍCH
// ============================================================================
function initWallSpotlight() {
  const wall = document.getElementById("heritageWall");
  if (!wall) return;

  let isHoveringWall = false;
  wall.addEventListener("mouseenter", () => {
    isHoveringWall = true;
    wall.querySelectorAll(".tile.spotlight").forEach((t) => t.classList.remove("spotlight"));
  });
  wall.addEventListener("mouseleave", () => {
    isHoveringWall = false;
  });

  setInterval(() => {
    if (isHoveringWall || document.hidden || window.innerWidth <= 768) return;
    wall.querySelectorAll(".tile.spotlight").forEach((t) => t.classList.remove("spotlight"));

    const activeTiles = Array.from(wall.querySelectorAll(".tile:not(.off)"));
    if (activeTiles.length < 2) return;

    const firstIdx = Math.floor(Math.random() * activeTiles.length);
    let secondIdx = Math.floor(Math.random() * activeTiles.length);
    if (secondIdx === firstIdx) {
      secondIdx = (firstIdx + 1) % activeTiles.length;
    }

    activeTiles[firstIdx].classList.add("spotlight");
    activeTiles[secondIdx].classList.add("spotlight");
  }, 2200);
}

// ============================================================================
// BỘ ĐẾM LƯỢT TRUY CẬP THẬT TOÀN CẦU (CỘNG DỒN MỌI THIẾT BỊ & MỖI LẦN TẢI TRANG)
// ============================================================================
async function initRealVisitorCounter() {
  const countEl = document.getElementById("visitorCount");
  if (!countEl) return;

  const NAMESPACE = "xuan-cam-heritage-2026";
  const KEY = "total-visits";
  const localCacheKey = "xuancam_real_visit_cache";

  try {
    const response = await fetch(
      `[https://abacus.jasoncameron.dev/hit/$](https://abacus.jasoncameron.dev/hit/$){NAMESPACE}/${KEY}`,
      { method: "GET", cache: "no-store" }
    );
    if (!response.ok) throw new Error("Counter API error");

    const data = await response.json();
    const realCount = Number(data && data.value);

    if (!Number.isNaN(realCount) && realCount > 0) {
      localStorage.setItem(localCacheKey, String(realCount));
      countEl.textContent = realCount.toLocaleString("vi-VN");
      return;
    }
    throw new Error("Invalid count payload");
  } catch (err) {
    let fallbackCount = parseInt(localStorage.getItem(localCacheKey) || "0", 10) + 1;
    localStorage.setItem(localCacheKey, String(fallbackCount));
    countEl.textContent = fallbackCount.toLocaleString("vi-VN");
  }
}

// Hiệu ứng Scroll-Spy & bóng đổ Navbar khi cuộn trang
function initNavbarEnhancements() {
  const navbar = document.getElementById("navbar");
  const navTabs = document.querySelectorAll(".nav-tab");
  const sections = ["directory", "safety"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateNavOnScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 140;
    let activeId = "directory";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        activeId = sec.id;
      }
    }

    navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      navTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const navGroup = document.getElementById("navLinks");
      const menuBtn = document.getElementById("mobileMenuBtn");
      if (navGroup) navGroup.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    const navGroup = document.getElementById("navLinks");
    const menuBtn = document.getElementById("mobileMenuBtn");
    if (!navGroup || !menuBtn || !navGroup.classList.contains("open")) return;
    if (!navGroup.contains(e.target) && !menuBtn.contains(e.target)) {
      navGroup.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// Điền danh sách đơn vị / thôn tự động vào dropdown
function populateVillageFilter() {
  const select = document.getElementById("villageFilter");
  const villages = [...new Set(HERITAGE_SITES.map((s) => s.village))];
  villages.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = formatUnitLabel(v, currentLang);
    select.appendChild(opt);
  });
}

// Hiển thị thông báo Toast
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

const TYPE_PILL = { dinh: "pill-blue", chua: "pill-gold", lang_nghe: "pill-green", cach_mang: "pill-red" };

// Hàm tạo HTML ảnh đơn hoặc ảnh trình chiếu nhiều ảnh
function buildSlideshowImagesHtml(images, altText, fallbackTitle, extraAttrs = "") {
  if (!images || images.length <= 1) {
    const src = images && images.length === 1 ? images[0] : "";
    return `<img src="${src}" alt="${altText}" ${extraAttrs} data-fallback-title="${fallbackTitle}" onerror="handleImageFallback(this)" />`;
  }
  return images
    .map(
      (src, idx) => `
        <img
          src="${src}"
          alt="${altText} (${idx + 1})"
          class="slide-item ${idx === 0 ? "active" : ""}"
          ${extraAttrs}
          data-fallback-title="${fallbackTitle}"
          onerror="handleImageFallback(this)"
        />`
    )
    .join("");
}

// Bức tường ảnh 42 di tích: fill kín ảnh thực tế từng điểm, bấm để mở chi tiết
function renderWall(filtered) {
  const wall = document.getElementById("heritageWall");
  if (!wall) return;
  const dict = I18N[currentLang];
  if (!wall.children.length) {
    wall.innerHTML = HERITAGE_SITES.map((s, i) => {
      const imgs = s.images && s.images.length > 1 ? s.images : [s.image];
      const hasDual = imgs.length > 1 ? "dual-slideshow" : "";
      return `
        <button type="button" class="tile ${hasDual}" data-type="${s.type}" data-id="${s.id}" style="--i:${i}" onclick="openSiteModal(${s.id})">
          ${buildSlideshowImagesHtml(imgs, s.name, s.name, 'loading="eager"')}
          <span>${s.code.replace("#", "")}</span>
        </button>`;
    }).join("");
  }
  const on = new Set(filtered.map((s) => s.id));
  wall.querySelectorAll(".tile").forEach((t) => {
    const s = HERITAGE_SITES.find((x) => x.id === Number(t.dataset.id));
    const name = currentLang === "vi" ? s.name : s.nameEn;
    t.title = `${s.code} • ${name}`;
    t.setAttribute("aria-label", `${s.code} ${name}`);
    t.classList.toggle("off", !on.has(s.id));
  });
  const legend = document.getElementById("wallLegend");
  if (legend) {
    const current = document.getElementById("typeFilter").value;
    legend.innerHTML = Object.keys(TYPE_PILL)
      .map((k) => `<button type="button" class="key" data-type="${k}" aria-pressed="${current === k}" onclick="pickType('${k}')"><i></i><span>${dict.typeLabels[k]} <b>${HERITAGE_SITES.filter((s) => s.type === k).length}</b></span></button>`)
      .join("");
  }
}

function pickType(type) {
  const select = document.getElementById("typeFilter");
  const selecting = select.value !== type;
  select.value = selecting ? type : "all";
  renderSites();
  if (selecting) document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
}

function renderSites() {
  const grid = document.getElementById("heritageGrid");
  const emptyState = document.getElementById("emptyState");
  const visibleCount = document.getElementById("visibleCount");

  const query = removeVietnameseTones(document.getElementById("searchInput").value);
  const villageVal = document.getElementById("villageFilter").value;
  const typeVal = document.getElementById("typeFilter").value;
  const dict = I18N[currentLang];

  const filtered = HERITAGE_SITES.filter((site) => {
    const matchVillage = villageVal === "all" || site.village === villageVal;
    const matchType = typeVal === "all" || site.type === typeVal;

    const searchable = removeVietnameseTones(
      `${site.code} ${site.name} ${site.nameEn} ${site.village} ${site.desc}`
    );
    const matchQuery = !query || searchable.includes(query);

    return matchVillage && matchType && matchQuery;
  });

  if (visibleCount.textContent !== String(filtered.length)) {
    visibleCount.textContent = String(filtered.length);
    visibleCount.classList.remove("count-pop");
    void visibleCount.offsetWidth;
    visibleCount.classList.add("count-pop");
  }

  renderWall(filtered);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered
    .map((site, idx) => {
      const title = currentLang === "vi" ? site.name : site.nameEn;
      const desc = currentLang === "vi" ? site.desc : site.descEn;
      const typeLabel = dict.typeLabels[site.type] || site.type;
      const villageText = formatUnitLabel(site.village, currentLang);
      const badgeClass = TYPE_PILL[site.type] || "pill-blue";
      const staggerDelay = `${(idx % 6) * 55}ms`;

      const imgs = site.images && site.images.length > 1 ? site.images : [site.image];
      const thumbSlideClass = imgs.length > 1 ? "dual-slideshow" : "";

      return `
        <article class="site-card reveal" id="card-${site.id}" data-type="${site.type}" style="--stagger:${staggerDelay}">
          <div class="site-card-inner">
            <div class="site-thumb ${thumbSlideClass}" onclick="openSiteModal(${site.id})">
              ${buildSlideshowImagesHtml(imgs, title, site.name, 'loading="lazy"')}
              <div class="thumb-top-badges">
                <span class="pill pill-navy">${site.code}</span>
                <span class="pill ${badgeClass}">${typeLabel}</span>
              </div>
            </div>
            <div class="site-body">
              <div class="site-village">${villageText}</div>
              <h3 class="site-title">${title}</h3>
              <p class="site-excerpt">${desc}</p>
              <div class="site-actions">
                <a href="${site.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-shine">
                  <span>🧭</span>
                  <span>${dict.btnDirections}</span>
                </a>
                <button type="button" class="btn btn-outline btn-sm" onclick="openSiteModal(${site.id})">
                  <span>🔍</span>
                  <span>${dict.btnDetailQr}</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm" onclick="shareSite(${site.id})" title="Chia sẻ liên kết">
                  <span>🔗</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  observeReveals(grid);
}

function resetAllFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  document.getElementById("villageFilter").value = "all";
  document.getElementById("typeFilter").value = "all";
  renderSites();
}

// Chia sẻ đường dẫn trực tiếp đến từng di tích (#site-ID)
function shareSite(siteId) {
  const url = `${window.location.origin}${window.location.pathname}#site-${siteId}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      showToast(I18N[currentLang].toastCopied);
    });
  } else {
    showToast(url);
  }
}

function copyCurrentSiteLink() {
  if (currentModalSite) {
    shareSite(currentModalSite.id);
  }
}

// Mở Modal chi tiết di tích + tạo mã QR
function openSiteModal(siteId) {
  const site = HERITAGE_SITES.find((s) => s.id === siteId);
  if (!site) return;

  stopAudioGuide();
  currentModalSite = site;
  const dict = I18N[currentLang];

  const title = currentLang === "vi" ? site.name : site.nameEn;
  const desc = currentLang === "vi" ? site.desc : site.descEn;
  const villageText = formatUnitLabel(site.village, currentLang);

  const modalImgBox = document.querySelector(".modal-img-box");
  const imgs = site.images && site.images.length > 1 ? site.images : [site.image];

  if (imgs.length > 1) {
    modalImgBox.classList.add("dual-slideshow");
    modalImgBox.innerHTML = `
      ${buildSlideshowImagesHtml(imgs, title, site.name)}
      <span class="zoom-hint" data-i18n="zoomHint">${dict.zoomHint}</span>
    `;
  } else {
    modalImgBox.classList.remove("dual-slideshow");
    modalImgBox.innerHTML = `
      <img id="modalImg" src="${site.image}" alt="${title}" data-fallback-title="${site.name}" onerror="handleImageFallback(this)" />
      <span class="zoom-hint" data-i18n="zoomHint">${dict.zoomHint}</span>
    `;
  }

  document.getElementById("modalCode").textContent = site.code;
  document.getElementById("modalVillage").textContent = villageText;
  document.getElementById("modalType").textContent = dict.typeLabels[site.type] || site.type;
  document.getElementById("modalType").className = "pill " + (TYPE_PILL[site.type] || "pill-blue");
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDesc").textContent = desc;
  document.getElementById("modalMapBtn").href = site.mapUrl;

  // Hỗ trợ nút chỉ đường thứ 2 nếu cụm di tích có 2 tọa độ riêng (như #41 Chùa Ngọ Khổng & Đền Vường Ngọ Khổng)
  let secondaryBtn = document.getElementById("modalMapBtnSecondary");
  if (site.mapUrlSecondary) {
    if (!secondaryBtn) {
      secondaryBtn = document.createElement("a");
      secondaryBtn.id = "modalMapBtnSecondary";
      secondaryBtn.target = "_blank";
      secondaryBtn.rel = "noopener noreferrer";
      secondaryBtn.className = "btn btn-outline";
      const mainMapBtn = document.getElementById("modalMapBtn");
      mainMapBtn.insertAdjacentElement("afterend", secondaryBtn);
    }
    secondaryBtn.href = site.mapUrlSecondary;
    secondaryBtn.innerHTML =
      currentLang === "vi"
        ? "<span>🧭</span><span>Bản đồ Đền Vường</span>"
        : "<span>🧭</span><span>Vuong Temple Map</span>";
    secondaryBtn.classList.remove("hidden");
  } else if (secondaryBtn) {
    secondaryBtn.classList.add("hidden");
  }

  const qrBox = document.getElementById("modalQrBox");
  qrBox.innerHTML = "";
  const deepLink = `${window.location.origin}${window.location.pathname}#site-${site.id}`;

  if (typeof QRCode !== "undefined") {
    new QRCode(qrBox, {
      text: deepLink,
      width: 84,
      height: 84,
      colorDark: "#005bb5",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    qrBox.innerHTML = `<span style="color:#005bb5;font-size:11px;font-weight:700;text-align:center;">QR #${site.id}</span>`;
  }

  history.replaceState(null, "", `#site-${site.id}`);
  document.getElementById("siteModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeSiteModal() {
  stopAudioGuide();
  document.getElementById("siteModal").classList.add("hidden");
  document.body.style.overflow = "";
  history.replaceState(null, "", window.location.pathname);
}

// Xuất ảnh biển mã QR chuẩn bị cho việc in gắn tại di tích
function downloadQrPlaque() {
  if (!currentModalSite) return;
  const qrCanvas = document.querySelector("#modalQrBox canvas");
  const qrImg = document.querySelector("#modalQrBox img");

  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#005bb5";
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.fillStyle = "#005bb5";
  ctx.fillRect(20, 20, canvas.width - 40, 128);

  ctx.fillStyle = "#fde047";
  ctx.font = "bold 20px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("★ BẢN ĐỒ SỐ ĐỊA CHỈ ĐỎ XÃ XUÂN CẨM ★", 320, 68);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 23px sans-serif";
  ctx.fillText("ĐOÀN TNCS HỒ CHÍ MINH XÃ XUÂN CẨM", 320, 108);

  const unitLabel = formatUnitLabel(currentModalSite.village, "vi");
  ctx.fillStyle = "#0284c7";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText(`Đơn vị: ${unitLabel}  •  Mã số ${currentModalSite.code}`, 320, 184);

  ctx.fillStyle = "#f0f7ff";
  ctx.beginPath();
  ctx.roundRect(145, 208, 350, 350, 20);
  ctx.fill();
  ctx.strokeStyle = "#bae6fd";
  ctx.lineWidth = 3;
  ctx.stroke();

  const sourceEl = qrCanvas || qrImg;
  if (sourceEl) {
    ctx.drawImage(sourceEl, 180, 243, 280, 280);
  }

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 25px sans-serif";
  const words = currentModalSite.name.split(" ");
  let line = "";
  let y = 610;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > 540 && i > 0) {
      ctx.fillText(line.trim(), 320, y);
      line = words[i] + " ";
      y += 34;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 320, y);

  ctx.fillStyle = "#dc2626";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("Quét mã QR để nghe thuyết minh & xem bản đồ chỉ đường", 320, 742);

  const link = document.createElement("a");
  link.download = `Bien-QR-DiaChiDo-${currentModalSite.id}-${currentModalSite.village}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();

  showToast(I18N[currentLang].toastQrSaved);
}

// ============================================================================
// TRÌNH PHÁT THUYẾT MINH:
// - Tiếng Việt (vi): Phát file âm thanh thật trong thư mục audio/ (tự khớp tên)
// - Tiếng Anh (en): Đọc tự động bằng giọng nói trình duyệt (TTS)
// ============================================================================
function setAudioUiPlaying(statusText) {
  const dict = I18N[currentLang];
  isSpeaking = true;
  const bar = document.getElementById("audioBar");
  if (bar) bar.classList.add("is-playing");
  document.getElementById("audioIcon").textContent = "⏹️";
  document.getElementById("audioLabel").textContent = dict.btnAudioStop;
  document.getElementById("audioStatus").textContent = statusText || dict.audioPlaying;
}

function playFallbackTTS() {
  if (!("speechSynthesis" in window) || !currentModalSite) {
    stopAudioGuide();
    showToast("Trình duyệt chưa hỗ trợ đọc giọng nói tự động.");
    return;
  }

  const dict = I18N[currentLang];
  const unitText = formatUnitLabel(currentModalSite.village, currentLang);
  const textToRead =
    currentLang === "vi"
      ? `${currentModalSite.name}, thuộc ${unitText}, xã Xuân Cẩm. ${currentModalSite.desc}`
      : `${currentModalSite.nameEn}, located in ${unitText}, Xuan Cam commune. ${currentModalSite.descEn}`;

  const utterance = new SpeechSynthesisUtterance(textToRead);
  const targetLang = currentLang === "vi" ? "vi-VN" : "en-US";
  utterance.lang = targetLang;
  utterance.rate = 0.96;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length) {
    const matchedVoice =
      voices.find(
        (v) =>
          v.lang.toLowerCase().includes(currentLang === "vi" ? "vi" : "en") &&
          /hoaimy|namminh|google|samantha|daniel/i.test(v.name)
      ) ||
      voices.find((v) =>
        v.lang.toLowerCase().startsWith(currentLang === "vi" ? "vi" : "en")
      );
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
  }

  utterance.onstart = () => setAudioUiPlaying(dict.audioPlayingFallback);
  utterance.onend = () => stopAudioGuide();
  utterance.onerror = () => stopAudioGuide();

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function toggleAudioGuide() {
  if (isSpeaking) {
    stopAudioGuide();
    return;
  }

  if (!currentModalSite) return;

  // 1. Nếu đang chọn Tiếng Anh -> dùng luôn giọng đọc tự động của trình duyệt
  if (currentLang === "en") {
    playFallbackTTS();
    return;
  }

  // 2. Nếu đang chọn Tiếng Việt -> tìm file trong thư mục audio/ khớp theo tên di tích (chuẩn NFC)
  const dict = I18N[currentLang];
  const rawName = currentModalSite.name.trim().normalize("NFC");
  const shortName = rawName.replace(/\s*\(.*?\)\s*/g, "").trim();

  const baseNames = [...new Set([rawName, shortName, String(currentModalSite.id)])];
  const extensions = ["mp3", "wav", "m4a"];
  const candidates = [];

  baseNames.forEach((base) => {
    extensions.forEach((ext) => {
      candidates.push(`audio/${encodeURIComponent(base)}.${ext}`);
    });
  });

  let idx = 0;
  function tryNextAudio() {
    if (idx >= candidates.length) {
      currentAudioPlayer = null;
      playFallbackTTS();
      return;
    }

    const src = candidates[idx++];
    const audio = new Audio(src);
    currentAudioPlayer = audio;

    audio.addEventListener(
      "playing",
      () => {
        setAudioUiPlaying(dict.audioPlaying);
      },
      { once: true }
    );

    audio.addEventListener(
      "ended",
      () => {
        stopAudioGuide();
      },
      { once: true }
    );

    audio.addEventListener(
      "error",
      () => {
        tryNextAudio();
      },
      { once: true }
    );

    audio.play().catch(() => {
      tryNextAudio();
    });
  }

  tryNextAudio();
}

function stopAudioGuide() {
  if (currentAudioPlayer) {
    currentAudioPlayer.pause();
    currentAudioPlayer.currentTime = 0;
    currentAudioPlayer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  const dict = I18N[currentLang];
  const bar = document.getElementById("audioBar");
  const icon = document.getElementById("audioIcon");
  const label = document.getElementById("audioLabel");
  const status = document.getElementById("audioStatus");
  if (bar) bar.classList.remove("is-playing");
  if (icon) icon.textContent = "🔊";
  if (label) label.textContent = dict.btnAudioPlay;
  if (status) status.textContent = dict.audioReady;
}

// Lightbox phóng to ảnh
function openLightbox() {
  if (!currentModalSite) return;
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");

  const activeModalImg =
    document.querySelector(".modal-img-box .slide-item.active") ||
    document.querySelector(".modal-img-box img");

  const unitText = formatUnitLabel(currentModalSite.village, currentLang);
  lbImg.src = activeModalImg ? activeModalImg.src : currentModalSite.image;
  lbCap.textContent =
    currentLang === "vi"
      ? `${currentModalSite.code} • ${currentModalSite.name} (${unitText})`
      : `${currentModalSite.code} • ${currentModalSite.nameEn} (${unitText})`;

  lb.classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

// Chuyển đổi ngôn ngữ Việt - Anh
function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];

  document.getElementById("langText").textContent = lang.toUpperCase();
  const flagWrap = document.getElementById("langFlagWrap");
  if (flagWrap) {
    flagWrap.innerHTML = FLAG_SVGS[lang] || FLAG_SVGS.vi;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  wrapRevealHeadings();

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  const villageSelect = document.getElementById("villageFilter");
  const currentVillage = villageSelect.value;
  Array.from(villageSelect.options).forEach((opt) => {
    if (opt.value === "all") {
      opt.textContent = dict.optAllVillages;
    } else {
      opt.textContent = formatUnitLabel(opt.value, lang);
    }
  });
  villageSelect.value = currentVillage;

  updateHeroSlideCaption();
  renderSites();
}

// Tự động chuyển đổi luân phiên qua lại giữa các ảnh mỗi 3 giây (3000ms)
function initDualSlideshows() {
  setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll(".dual-slideshow").forEach((box) => {
      const slides = box.querySelectorAll(".slide-item");
      if (slides.length < 2) return;
      let activeIdx = Array.from(slides).findIndex((img) => img.classList.contains("active"));
      if (activeIdx === -1) activeIdx = 0;
      slides[activeIdx].classList.remove("active");
      const nextIdx = (activeIdx + 1) % slides.length;
      slides[nextIdx].classList.add("active");
    });
  }, 3000);
}

// Khởi chạy sau khi tải DOM
document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow();
  initScrollReveal();
  initScrollTextAnimations();
  initRealVisitorCounter();
  initNavbarEnhancements();
  populateVillageFilter();
  renderSites();
  initWallSpotlight();
  initDualSlideshows();

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", () => {
    clearSearchBtn.classList.toggle("hidden", !searchInput.value);
    renderSites();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderSites();
  });

  document.getElementById("villageFilter").addEventListener("change", renderSites);
  document.getElementById("typeFilter").addEventListener("change", renderSites);
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "vi" ? "en" : "vi");
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const navLinks = document.getElementById("navLinks");
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.getElementById("siteModal").addEventListener("click", (e) => {
    if (e.target.id === "siteModal") closeSiteModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeSiteModal();
    }
  });

  if (window.location.hash.startsWith("#site-")) {
    const id = parseInt(window.location.hash.replace("#site-", ""), 10);
    if (!isNaN(id)) {
      openSiteModal(id);
    }
  }
});
