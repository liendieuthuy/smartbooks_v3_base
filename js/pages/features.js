/* js/pages/features.js — tab Tính năng của trang sản phẩm, trình bày một cột theo chiều dọc.
   Nội dung rút gọn từ data.js; phân hệ của PFMIS đối chiếu thêm tài liệu PL03 (chỉ lấy tên nhóm nghiệp vụ chung).
   Hình: ['img', src] là ảnh giao diện thật, còn lại là sơ đồ vẽ bằng HTML/CSS. */
'use strict';

var FEAT = {
  "pfmis": {
    "modules": [
      {
        "name": "Phân hệ Đầu tư",
        "lead": "Quản lý dự án đầu tư công, từ danh mục đầu tư đến quyết toán vốn. Áp dụng cho dự án có và không có cấu phần xây dựng.",
        "steps": [
          [
            "Danh mục đầu tư",
            "Dự án, gói thầu, hợp đồng, chương trình mục tiêu dùng chung cho cả phân hệ."
          ],
          [
            "Chủ trương đầu tư",
            "Hồ sơ đề xuất chủ trương của từng dự án.",
            [
              "Lập",
              "Thẩm định",
              "Phê duyệt"
            ]
          ],
          [
            "Báo cáo nghiên cứu khả thi, kinh tế - kỹ thuật",
            "Hồ sơ dự án đầu tư.",
            [
              "Lập",
              "Thẩm định",
              "Phê duyệt"
            ]
          ],
          [
            "Thiết kế dự toán đầu tư",
            "Dự toán theo thiết kế của dự án.",
            [
              "Lập",
              "Thẩm định",
              "Phê duyệt"
            ]
          ],
          [
            "Hợp đồng và khối lượng thực hiện",
            "Theo dõi hợp đồng và khối lượng hoàn thành.",
            [
              "Kế hoạch thực hiện",
              "Tiến độ",
              "Nghiệm thu",
              "Bàn giao"
            ]
          ],
          [
            "Kế hoạch vốn trung hạn, hằng năm",
            "Bố trí vốn cho dự án theo giai đoạn và theo năm.",
            [
              "Lập",
              "Xem xét",
              "Phê duyệt",
              "Giao vốn"
            ]
          ],
          [
            "Cấp vốn và giải ngân",
            "Từ đề nghị cấp vốn đến khi vốn được giải ngân.",
            [
              "Đề nghị",
              "Xem xét",
              "Phê duyệt",
              "Cấp vốn",
              "Giải ngân"
            ]
          ],
          [
            "Quyết toán theo niên độ",
            "Quyết toán vốn đầu tư của từng năm ngân sách.",
            [
              "Đề nghị",
              "Xét duyệt",
              "Phê duyệt"
            ]
          ],
          [
            "Quyết toán dự án hoàn thành",
            "Quyết toán vốn đầu tư và chi phí của cả dự án.",
            [
              "Đề nghị",
              "Thẩm tra",
              "Phê duyệt"
            ]
          ]
        ],
        "end": "Báo cáo và dashboard đầu tư"
      },
      {
        "name": "Phân hệ Mua sắm",
        "lead": "Quản lý mua sắm vật tư, hàng hóa, dịch vụ bằng nguồn dự toán được giao.",
        "steps": [
          [
            "Danh mục mua sắm",
            "Nhiệm vụ, dự toán mua sắm, hàng hóa, dịch vụ và hợp đồng."
          ],
          [
            "Nhu cầu mua sắm",
            "Đơn vị sử dụng ngân sách lập theo từng hàng hóa, dịch vụ và nguồn kinh phí.",
            [
              "Lập",
              "Xem xét",
              "Phê duyệt"
            ]
          ],
          [
            "Dự toán mua sắm",
            "Dự toán được lập và giao cho đơn vị.",
            [
              "Lập",
              "Thẩm định",
              "Phê duyệt",
              "Giao dự toán"
            ]
          ],
          [
            "Hợp đồng và nghiệm thu",
            "Theo dõi khối lượng hợp đồng và kết quả nghiệm thu.",
            [
              "Hợp đồng",
              "Khối lượng",
              "Nghiệm thu"
            ]
          ],
          [
            "Cấp dự toán và giải ngân",
            "Thanh toán theo dự toán được cấp.",
            [
              "Đề nghị",
              "Xem xét",
              "Phê duyệt",
              "Cấp dự toán",
              "Giải ngân"
            ]
          ],
          [
            "Quyết toán hằng năm",
            "Quyết toán kinh phí mua sắm theo năm.",
            [
              "Đề nghị",
              "Xét duyệt",
              "Phê duyệt"
            ]
          ]
        ],
        "end": "Báo cáo và dashboard mua sắm"
      }
    ],
    "groups": [
      [
        "Quản lý ngân sách nhà nước",
        "Cơ quan tài chính và các đơn vị sử dụng ngân sách lập, xem xét, phê duyệt, giao và cấp dự toán trên hệ thống, sau đó theo dõi các khoản thu, chi và thực hiện quyết toán ngân sách nhà nước. Số liệu được đồng bộ với hệ thống TABMIS."
      ],
      [
        "Kế toán và hợp nhất báo cáo",
        "Kế toán các đơn vị hạch toán trên một sổ cái áp dụng được nhiều chế độ như TABMIS, hành chính sự nghiệp, ngân sách xã và doanh nghiệp. Hệ thống tự động định khoản và hợp nhất báo cáo tài chính, báo cáo quyết toán của các đơn vị."
      ],
      [
        "Quản lý chuyên ngành khác",
        "Ngoài hai phân hệ Đầu tư và Mua sắm, nền tảng còn phục vụ việc quản lý tài sản công, giá, nợ công, nguồn viện trợ, tiền lương và tài chính doanh nghiệp. Mỗi đơn vị triển khai những nghiệp vụ phù hợp với chức năng quản lý của mình."
      ],
      [
        "Điều hành công việc và khai thác dữ liệu",
        "Lãnh đạo giao việc theo quy trình điện tử và theo dõi tiến độ xử lý của từng cấp, từng cá nhân. Dữ liệu tài chính công được lưu tập trung để lập báo cáo, biểu đồ điều hành và chia sẻ với hệ thống của Trung ương, địa phương. Trợ lý AI cài đặt tại chỗ hỗ trợ tóm tắt văn bản, giải đáp câu hỏi và cảnh báo công việc chậm tiến độ."
      ]
    ]
  },
  "pabmis": {
    "groups": [
      [
        "Quản lý suốt vòng đời dự án",
        "Chủ đầu tư và ban quản lý dự án cập nhật hồ sơ, số liệu của dự án qua ba giai đoạn: chuẩn bị đầu tư, thực hiện đầu tư và kết thúc đầu tư. Ở giai đoạn chuẩn bị, hệ thống quản lý chủ trương đầu tư, tổng mức đầu tư và kế hoạch vốn trung hạn. Khi thực hiện, người dùng lập kế hoạch vốn hằng năm, theo dõi công tác bồi thường, giải phóng mặt bằng, khối lượng và tiến độ từng hạng mục, rồi giám sát việc thanh toán. Số liệu của các giai đoạn trước được dùng tiếp khi quyết toán.",
        [
          "flow",
          [
            "Chuẩn bị đầu tư",
            "Thực hiện đầu tư",
            "Kết thúc đầu tư"
          ]
        ]
      ],
      [
        "Quyết toán dự án hoàn thành",
        "Khi dự án hoàn thành, chủ đầu tư hoặc ban quản lý dự án lập hồ sơ đề nghị quyết toán trên hệ thống, kèm số liệu về nguồn vốn, chi phí đầu tư, công nợ và tài sản hình thành. Cơ quan thẩm tra kiểm tra, đối chiếu hồ sơ, sau đó cấp có thẩm quyền phê duyệt quyết toán. Các bên theo dõi được hồ sơ đang ở bước nào.",
        [
          "img",
          "assets/pabmis_sanpham.png"
        ]
      ],
      [
        "Bốn thành phần theo vai trò",
        "PABMIS được tổ chức thành bốn phần mềm thành phần, mỗi phần mềm dành cho một nhóm người dùng. Số liệu về dự án được trao đổi giữa các thành phần qua mạng, nhờ đó cơ quan quản lý, ban quản lý dự án và bộ phận kế toán cùng làm việc trên thông tin thống nhất.",
        [
          "hub",
          "PABMIS",
          [
            [
              "bank",
              "PABMIS uni",
              "Hội đồng nhân dân, Ủy ban nhân dân, cơ quan tài chính dùng để thẩm định, phê duyệt, giao kế hoạch vốn và theo dõi tình hình thực hiện dự án do các ban quản lý gửi lên."
            ],
            [
              "case",
              "PABMIS pmu",
              "Ban quản lý dự án dùng để lập hồ sơ, theo dõi hợp đồng, tiến độ, khối lượng và đề nghị thanh toán, quyết toán; hồ sơ được chuyển đến cơ quan quản lý."
            ],
            [
              "ledger",
              "SmartBooks pmu",
              "Kế toán ban quản lý dự án dùng để ghi sổ nguồn vốn, chi phí, công nợ; số liệu kế toán phục vụ đối chiếu thanh toán và quyết toán."
            ],
            [
              "book",
              "SmartBooks anu",
              "Kế toán đơn vị hành chính sự nghiệp dùng để hạch toán, lập báo cáo tài chính của đơn vị và đồng bộ số liệu dự án liên quan."
            ]
          ]
        ]
      ],
      [
        "Điều hành và phân tích dữ liệu",
        "Lãnh đạo giao việc theo quy trình, theo dõi người xử lý và thời hạn của từng hồ sơ dự án. Số liệu kế hoạch vốn, khối lượng nghiệm thu, giải ngân và quyết toán được tổng hợp thành báo cáo, biểu đồ để so sánh giữa các dự án và phát hiện dự án chậm tiến độ. Người có thẩm quyền ký số hồ sơ ngay trên hệ thống, và dữ liệu có thể chia sẻ với TABMIS, dịch vụ công của Kho bạc Nhà nước hoặc trung tâm điều hành của địa phương.",
        [
          "img",
          "assets/pabmis_sanpham1.png"
        ]
      ]
    ]
  },
  "project-finance": {
    "groups": [
      [
        "Chứng từ và giải ngân",
        "Kế toán lập chứng từ đề nghị thanh toán, tạm ứng và thu hồi tạm ứng theo từng hợp đồng. Phần mềm tự tính giá trị, định khoản và gửi giao dịch điện tử qua dịch vụ công của Kho bạc Nhà nước.",
        [
          "flow",
          [
            "Hợp đồng",
            "Đề nghị thanh toán",
            "Kho bạc",
            "Hạch toán"
          ]
        ]
      ],
      [
        "Phân bổ chi phí và quyết toán",
        "Phần mềm phân bổ chi phí ban quản lý dự án và chi phí đầu tư cho từng dự án theo tiêu thức mà đơn vị lựa chọn, chẳng hạn tổng mức đầu tư, kế hoạch vốn hoặc giá trị giải ngân. Khi dự án hoàn thành, số liệu được kết chuyển để phục vụ quyết toán.",
        [
          "merge",
          [
            "Tổng mức đầu tư",
            "Kế hoạch vốn",
            "Giá trị giải ngân"
          ],
          "Phân bổ chi phí",
          "Theo tiêu thức lựa chọn"
        ]
      ],
      [
        "Quản lý dự án và kế toán",
        "Người dùng theo dõi tổng mức đầu tư, dự toán, kế hoạch vốn, hợp đồng và hồ sơ pháp lý của dự án trên cùng phần mềm dùng để ghi sổ tiền mặt, tiền gửi, công nợ, tiền lương, vật tư và tài sản cố định.",
        [
          "hub",
          "Project Finance",
          [
            [
              "case",
              "Kế hoạch dự án",
              "Theo dõi tổng mức đầu tư, dự toán và kế hoạch vốn của từng dự án."
            ],
            [
              "shield",
              "Hợp đồng, pháp lý",
              "Lưu hợp đồng và hồ sơ pháp lý làm căn cứ thanh toán."
            ],
            [
              "ledger",
              "Kế toán",
              "Ghi sổ tiền, công nợ và tiền lương của ban quản lý dự án."
            ],
            [
              "tool",
              "Vật tư, tài sản",
              "Theo dõi vật tư và tài sản cố định."
            ]
          ]
        ]
      ],
      [
        "Báo cáo theo quy định",
        "Từ chứng từ đã ghi sổ, phần mềm lập báo cáo tài chính và báo cáo quyết toán theo Thông tư 24/2024/TT-BTC cùng các thông tư khác của Bộ Tài chính, đồng thời cho biết tình hình thực hiện kế hoạch vốn, hợp đồng và nợ đọng xây dựng cơ bản.",
        [
          "flow",
          [
            "Chứng từ",
            "Sổ kế toán",
            "Báo cáo tài chính",
            "Quyết toán"
          ]
        ]
      ]
    ]
  },
  "anu-online": {
    "groups": [
      [
        "Dự toán và quản lý thu",
        "Đơn vị lập dự toán thu, chi theo giai đoạn và theo từng năm, trình xem xét, phê duyệt rồi giao dự toán. Khi ghi nhận chứng từ, phần mềm đối chiếu với dự toán, cảnh báo khoản vượt định mức và lập báo cáo thu theo quy định.",
        [
          "flow",
          [
            "Lập",
            "Xem xét",
            "Phê duyệt",
            "Giao dự toán"
          ]
        ]
      ],
      [
        "Dự án đầu tư và tài sản",
        "Kế toán hạch toán các dự án đầu tư của đơn vị và theo dõi tài sản cố định, bao gồm hao mòn, khấu hao. Tài khoản, dự án, khách hàng và tài sản được khai báo một lần trong danh mục dùng chung cho các phân hệ.",
        [
          "hub",
          "Danh mục dùng chung",
          [
            [
              "ledger",
              "Tài khoản, ngân sách",
              "Hệ thống tài khoản và mục lục ngân sách dùng khi định khoản."
            ],
            [
              "case",
              "Dự án, hợp đồng",
              "Danh sách dự án và hợp đồng để hạch toán đúng đối tượng."
            ],
            [
              "users",
              "Đối tác",
              "Khách hàng và nhà cung cấp dùng để theo dõi công nợ."
            ],
            [
              "tool",
              "Tài sản cố định",
              "Danh sách tài sản để tính hao mòn, khấu hao."
            ]
          ]
        ]
      ],
      [
        "Làm việc trên nền web",
        "Mỗi người sử dụng được cấp một tài khoản và đăng nhập qua trình duyệt, không phải cài đặt trên máy. Đơn vị sao lưu, phục hồi dữ liệu khi cần và xem được số liệu của nhiều năm.",
        [
          "flow",
          [
            "Cấp tài khoản",
            "Làm việc trực tuyến",
            "Sao lưu, phục hồi"
          ]
        ]
      ]
    ]
  },
  "plus-2018": {
    "groups": [
      [
        "Dự toán ngân sách",
        "Kế toán lập dự toán theo thông báo của cơ quan tài chính, chi tiết theo mục lục ngân sách, chương trình và dự án. Phần mềm hỗ trợ lập giấy rút dự toán và đối chiếu số đã sử dụng với Kho bạc Nhà nước.",
        [
          "flow",
          [
            "Thông báo dự toán",
            "Lập dự toán",
            "Giấy rút dự toán",
            "Đối chiếu Kho bạc"
          ]
        ]
      ],
      [
        "Tìm kiếm và báo cáo",
        "Người dùng tìm đến từng dòng chứng từ, mở lại chứng từ gốc và lập báo cáo theo chế độ kế toán. Báo cáo có thể kết xuất ra Excel, XML hoặc in kèm mã vạch để nộp cho đơn vị cấp trên.",
        [
          "flow",
          [
            "Chứng từ",
            "Tìm kiếm",
            "Báo cáo",
            "Kết xuất"
          ]
        ]
      ],
      [
        "Máy đơn hoặc mạng nội bộ",
        "Đơn vị có một kế toán có thể cài phần mềm trên một máy, còn đơn vị nhiều người dùng chạy qua mạng nội bộ. Người quản trị phân quyền cho từng người đến từng chức năng và báo cáo.",
        [
          "hub",
          "Dữ liệu kế toán",
          [
            [
              "tool",
              "Máy đơn lẻ",
              "Cài đặt trên một máy tính của kế toán."
            ],
            [
              "users",
              "Mạng nội bộ",
              "Nhiều người cùng làm việc trên một bộ số liệu."
            ],
            [
              "shield",
              "Phân quyền",
              "Mỗi người chỉ mở được chức năng được giao."
            ],
            [
              "book",
              "Báo cáo",
              "Lập báo cáo từ số liệu đã ghi sổ."
            ]
          ]
        ]
      ]
    ]
  },
  "plus-plus-2018": {
    "groups": [
      [
        "Ba cách đưa dữ liệu vào",
        "Đơn vị cấp trên nhận số liệu của đơn vị trực thuộc bằng cách quét mã vạch trên báo cáo, nhập từ tệp dữ liệu do đơn vị gửi lên hoặc nhập trực tiếp các chứng từ phát sinh lẻ. Cách nhập được chọn theo khối lượng chứng từ.",
        [
          "merge",
          [
            "Quét mã vạch",
            "Nhập từ tệp mềm",
            "Nhập trực tiếp"
          ],
          "SmartBooks Plus+",
          "Dữ liệu tổng hợp"
        ]
      ],
      [
        "Hợp nhất báo cáo tài chính",
        "Sau khi nhận đủ dữ liệu, phần mềm tổng hợp số liệu của các đơn vị và lập sổ, báo cáo tài chính hợp nhất theo chế độ kế toán hành chính sự nghiệp.",
        [
          "flow",
          [
            "Nhận dữ liệu",
            "Tổng hợp",
            "Sổ kế toán",
            "Báo cáo"
          ]
        ]
      ],
      [
        "Đào tạo và hỗ trợ",
        "SmartBooks cài đặt phần mềm tại máy của khách hàng, hướng dẫn sử dụng trong hai ngày tại đơn vị, hỗ trợ nhập và kiểm tra số liệu thực tế, đồng thời bảo hành sản phẩm trong 12 tháng.",
        [
          "time",
          [
            [
              "Cài đặt",
              "Tại máy khách hàng"
            ],
            [
              "Đào tạo",
              "2 ngày tại đơn vị"
            ],
            [
              "Nhập liệu",
              "Hỗ trợ số liệu thực tế"
            ],
            [
              "Bảo hành",
              "12 tháng"
            ]
          ]
        ]
      ]
    ]
  },
  "sme-2017": {
    "groups": [
      [
        "14 phân hệ nghiệp vụ",
        "Phần mềm gồm 14 phân hệ để kế toán ghi nhận ngân sách, tiền mặt, tiền gửi ngân hàng, mua hàng, công nợ và các nghiệp vụ kế toán khác của doanh nghiệp. Số liệu tiền gửi được đối chiếu với ngân hàng, công nợ được theo dõi theo từng nhà cung cấp.",
        [
          "hub",
          "SME 2017",
          [
            [
              "ledger",
              "Ngân sách",
              "Lập dự toán thu, chi và đối chiếu khi thực hiện."
            ],
            [
              "bank",
              "Tiền",
              "Theo dõi thu chi tiền mặt và tiền gửi ngân hàng."
            ],
            [
              "case",
              "Mua hàng",
              "Ghi nhận hóa đơn mua hàng và nhập kho."
            ],
            [
              "users",
              "Công nợ",
              "Theo dõi số phải thu, phải trả theo từng đối tượng."
            ]
          ]
        ]
      ],
      [
        "Truy ngược từ báo cáo",
        "Khi cần kiểm tra một con số trên báo cáo tổng hợp, người dùng mở dần đến dữ liệu chi tiết và quay về đúng màn hình nhập chứng từ. Hồ sơ gốc dạng Word, Excel, PDF hoặc ảnh quét được lưu kèm chứng từ.",
        [
          "flow",
          [
            "Báo cáo tổng hợp",
            "Dữ liệu chi tiết",
            "Chứng từ gốc"
          ]
        ]
      ],
      [
        "Công nợ và hóa đơn",
        "Mỗi lần khởi động, phần mềm kiểm tra công nợ của khách hàng. Kế toán gửi thông báo công nợ kèm tệp PDF qua email ngay trên phần mềm và quản lý việc xuất hóa đơn giá trị gia tăng.",
        [
          "flow",
          [
            "Kiểm tra công nợ",
            "Lập thông báo",
            "Gửi email kèm PDF"
          ]
        ]
      ]
    ]
  },
  "smart-hospital": {
    "groups": [
      [
        "Liên lạc đa kênh",
        "Cuộc gọi, tin nhắn Zalo, Messenger, SMS và email của người bệnh được đưa về một đầu mối tiếp nhận. Lễ tân AI trả lời câu hỏi thủ tục, đặt và đổi lịch khám, chuyển cho nhân viên khi gặp câu hỏi chuyên môn hoặc khẩn cấp; AI không chẩn đoán bệnh.",
        [
          "merge",
          [
            "Cuộc gọi",
            "Zalo, Messenger, chat",
            "SMS, email"
          ],
          "Một đầu mối tiếp nhận",
          "Lễ tân AI, không chẩn đoán"
        ]
      ],
      [
        "Thiết bị tại điểm chạm",
        "Khi đến khám, người bệnh được robot hướng dẫn, tự đăng ký tại kiosk, thanh toán qua máy POS và nhận thuốc tại nhà thuốc tự động. Người bệnh nội trú bấm nút gọi đầu giường để báo cho trạm điều dưỡng, yêu cầu chưa được xử lý kịp thời sẽ được chuyển lên cấp cao hơn.",
        [
          "flow",
          [
            "Robot tiếp đón",
            "Kiosk check-in",
            "POS thanh toán",
            "Nhà thuốc tự động"
          ]
        ]
      ],
      [
        "Trung tâm điều hành IOC",
        "Trung tâm điều hành lấy dữ liệu từ HIS, LIS, PACS, EMR đang dùng tại bệnh viện mà không thay thế các phần mềm này. Ban Giám đốc theo dõi cuộc gọi nhỡ, thời gian phản hồi và phản ánh quá hạn trên màn hình tổng hợp, từ đó giao việc cho khoa phụ trách.",
        [
          "flow",
          [
            "Kết nối dữ liệu",
            "Tổng hợp, phân tích",
            "Dashboard",
            "Giao việc"
          ]
        ]
      ]
    ]
  },
  "truong-hoc-thong-minh": {
    "groups": [
      [
        "Kết nối nhà trường và phụ huynh",
        "Nhà trường gửi thông báo theo lớp, theo khối hoặc toàn trường đến ứng dụng của phụ huynh. Phụ huynh gửi ý kiến, phản ánh trên cùng ứng dụng và mỗi ý kiến được giao cho người phụ trách trả lời trong thời hạn quy định.",
        [
          "flow",
          [
            "Nhà trường gửi",
            "Phụ huynh nhận",
            "Phản ánh",
            "Trả lời đúng hạn"
          ]
        ]
      ],
      [
        "Thiết bị tại điểm chạm",
        "Thiết bị tại cổng trường ghi nhận học sinh ra vào, giáo viên điểm danh trên lớp và phụ huynh được báo khi học sinh vắng mặt. Màn hình thông tin và thiết bị lớp học hiển thị nội dung nhà trường cần thông báo.",
        [
          "flow",
          [
            "Học sinh đến trường",
            "Ghi nhận tại cổng",
            "Điểm danh lớp",
            "Báo phụ huynh"
          ]
        ]
      ],
      [
        "Trung tâm điều hành",
        "Dữ liệu chuyên cần, kết quả học tập, tài chính và tài sản được tập hợp về một nơi. Ban Giám hiệu xem báo cáo tổng hợp và giao việc cho tổ, bộ phận liên quan.",
        [
          "merge",
          [
            "Học sinh, kết quả",
            "Tài chính, kế toán",
            "Tài sản"
          ],
          "Trung tâm điều hành",
          "Dashboard, báo cáo"
        ]
      ],
      [
        "Các bước triển khai",
        "SmartBooks khảo sát hiện trạng và thống nhất các chỉ tiêu cần theo dõi, sau đó triển khai từng phần trong khi hệ thống cũ vẫn hoạt động, cuối cùng bàn giao màn hình điều hành cho nhà trường.",
        [
          "time",
          [
            [
              "Khảo sát",
              "Hiện trạng và chỉ tiêu"
            ],
            [
              "Triển khai",
              "Theo từng lớp"
            ],
            [
              "Điều hành",
              "Bàn giao dashboard"
            ]
          ]
        ]
      ]
    ]
  }
};

/* Giới thiệu chung: mỗi phần tử là một đoạn văn */
var FEAT_INTRO = {
  "pfmis": [
    "PFMIS Ecosystem là hệ sinh thái số quản lý tài chính công mà SmartBooks phát triển theo mô hình nền tảng. Phạm vi của hệ thống gồm quản lý ngân sách nhà nước, kế toán và hợp nhất báo cáo, đầu tư công, mua sắm, tài sản công, nợ công, viện trợ và các lĩnh vực chuyên ngành khác. Hệ thống có thể triển khai cho một cấp chính quyền, một ngành hoặc một đơn vị sử dụng ngân sách.",
    "Các phân hệ dùng chung công nghệ và dữ liệu, vì vậy đơn vị không phải nhập lại số liệu trên nhiều phần mềm rời rạc. Trong đó, hai phân hệ Đầu tư và Mua sắm được trình bày chi tiết dưới đây."
  ],
  "pabmis": [
    "PABMIS Ecosystem, một thành phần của PFMIS Ecosystem, là nền tảng quản lý dự án đầu tư sử dụng vốn ngân sách nhà nước trong suốt vòng đời dự án, từ chuẩn bị đầu tư, thực hiện đầu tư đến kết thúc và quyết toán. Hệ thống kết nối HĐND, UBND, cơ quan tài chính, Kho bạc Nhà nước với chủ đầu tư và ban quản lý dự án.",
    "Việc dùng chung một cơ sở dữ liệu dự án giúp các bên theo dõi kế hoạch vốn, tiến độ, thanh toán và nhận cảnh báo khi vượt định mức, vượt kế hoạch vốn hoặc chậm tiến độ."
  ],
  "project-finance": [
    "SmartBooks Project Finance 2025 phục vụ công tác kế toán tại các Ban quản lý dự án, bao gồm dự án sử dụng vốn ngân sách nhà nước, vốn ODA và dự án do doanh nghiệp nhà nước làm chủ đầu tư. Kế toán lập chứng từ, theo dõi nguồn vốn, chi phí, hợp đồng và lập báo cáo theo Thông tư 24/2024/TT-BTC cùng các quy định liên quan của Bộ Tài chính."
  ],
  "anu-online": [
    "Các đơn vị hành chính sự nghiệp và cơ quan nhà nước sử dụng SmartBooks Anu Online để hạch toán kế toán, lập dự toán và lập báo cáo trên trình duyệt web. Do không phải cài đặt, mỗi kế toán viên chỉ cần tài khoản được cấp để làm việc; hệ thống tuân thủ quy định, chuẩn mực kế toán Việt Nam và hỗ trợ lãnh đạo đơn vị theo dõi số liệu."
  ],
  "plus-2018": [
    "SmartBooks Plus 2018 là phần mềm kế toán dành cho đơn vị hành chính sự nghiệp làm việc trên máy đơn hoặc mạng nội bộ. Khi kế toán cập nhật chứng từ gốc, phần mềm thực hiện việc ghi sổ, đối chiếu dự toán và lập báo cáo tài chính, thay cho cách làm thủ công; người dùng có thể tra cứu đến từng dòng chứng từ."
  ],
  "plus-plus-2018": [
    "Đơn vị hành chính sự nghiệp cấp I và cấp II phải tổng hợp báo cáo tài chính từ nhiều đơn vị trực thuộc. SmartBooks Plus+ 2018 tiếp nhận dữ liệu do các đơn vị này lập trên SmartBooks Plus và hợp nhất thành báo cáo chung, hạn chế việc cộng gộp số liệu bằng tay."
  ],
  "sme-2017": [
    "SmartBooks SME 2017 đáp ứng công tác kế toán của doanh nghiệp nhỏ và vừa theo chế độ do Bộ Tài chính ban hành. Phần mềm ghi nhận chứng từ phát sinh hằng ngày, theo dõi tiền, hàng hóa, công nợ, từ đó lập báo cáo tài chính và báo cáo quản trị cho chủ doanh nghiệp."
  ],
  "smart-hospital": [
    "Bệnh viện thông minh là mô hình giải pháp SmartBooks đề xuất cho bệnh viện, Sở Y tế và cơ sở chăm sóc sức khỏe, tập trung vào khâu liên lạc và tiếp đón người bệnh vốn còn phụ thuộc nhiều vào điện thoại bàn, ghi chép tay. Mô hình gồm trung tâm liên lạc AI, thiết bị tại điểm chạm và trung tâm điều hành; phần mềm HIS, EMR của bệnh viện được giữ nguyên và kết nối để lấy dữ liệu."
  ],
  "truong-hoc-thong-minh": [
    "Trường học thông minh là mô hình giải pháp đề xuất cho công tác quản lý, điều hành nhà trường. Mô hình hướng tới việc chuyển thông báo và phản ánh giữa nhà trường với phụ huynh về một kênh thống nhất, đồng thời tập hợp dữ liệu chuyên cần, học tập, thu chi để Ban Giám hiệu theo dõi và giao việc."
  ]
};

function featDiagram(d, title) {
  var type = d[0];
  if (type === 'img') {
    var src = IMG[d[1]] || d[1];
    return '<figure class="ft-shot"><img src="' + src + '" alt="Giao diện: ' + esc(title) + '" loading="lazy"></figure>';
  }
  var body = '';
  if (type === 'flow') body = '<div class="ft-flow">' + d[1].map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('<i aria-hidden="true"></i>') + '</div>';
  if (type === 'time') body = '<div class="ft-time">' + d[1].map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>';
  if (type === 'layers') body = '<div class="ft-layers">' + d[1].map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>';
  if (type === 'merge') body = '<div class="ft-merge"><div>' + d[1].map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div><i aria-hidden="true"></i><p><b>' + esc(d[2]) + '</b><small>' + esc(d[3]) + '</small></p></div>';
  if (type === 'hub') body = '<div class="ft-hub"><b>' + esc(d[1]) + '</b>' + d[2].map(function (n) {
    return '<div>' + icon(n[0]) + '<span><strong>' + esc(n[1]) + '</strong>' + esc(n[2]) + '</span></div>';
  }).join('') + '</div>';
  return '<div class="ft-dia" role="group" aria-label="Sơ đồ: ' + esc(title) + '">' + body + '</div>';
}

function featModule(m) {
  return '<section class="ft-mod"><h2>' + esc(m.name) + '</h2><p class="ft-lead">' + esc(m.lead) + '</p>' +
    '<ol class="ft-zig">' + m.steps.map(function (st) {
      return '<li><h3>' + esc(st[0]) + '</h3><p>' + esc(st[1]) + '</p>' +
        (st[2] ? '<div class="ft-seq">' + st[2].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') + '</li>';
    }).join('') + '</ol><p class="ft-end">' + esc(m.end) + '</p></section>';
}

function featureTab(p) {
  var f = FEAT[p.slug];
  if (!f) return '<p class="pd-empty">Chưa có tính năng cho sản phẩm này.</p>';
  var body = (f.modules || []).map(featModule).join('') + (f.groups || []).map(function (g) {
    return '<article class="ft-block"><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p>' + (g[2] ? featDiagram(g[2], g[0]) : '') + '</article>';
  }).join('');
  var intro = FEAT_INTRO[p.slug];
  return '<div class="ft"><section class="ft-about"><h2>Giới thiệu chung</h2>' + intro.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') +
    '</section>' + body + '</div>';
}
