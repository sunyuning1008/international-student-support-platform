/**
 * K-Scholar Hub - Client-Side Web Application Script
 * Features: Timetable Grid, NLP Scheduler, Assignment & Exam Trackers, 
 * Professor Email Draft Generator, LocalStorage, Multilingual Translation, and CSV Portability.
 */

// ==========================================
// 1. Localization Dictionary (Multilingual)
// ==========================================
const TRANSLATIONS = {
  ko: {
    brand_subtitle: "고려대학교 유학생 통합 포털",
    nav_dashboard: "대시보드",
    nav_timetable: "시간표",
    nav_tasks: "과제 & 시험",
    nav_life: "캠퍼스 생활",
    nav_korean: "학업 한국어",
    nav_mypage: "마이페이지",
    pref_darkmode: "다크 모드",
    
    // Dashboard
    dash_stat_classes: "오늘의 수업",
    dash_stat_tasks: "진행 중인 과제",
    dash_stat_exams: "다가오는 시험",
    dash_timeline_title: "오늘의 수업 일정",
    dash_tasks_title: "마감 직전 과제",
    dash_exams_title: "시험 디데이 D-Day",
    dash_no_classes: "오늘 예정된 수업이 없습니다. 여유로운 하루를 보내세요!",
    dash_no_tasks: "진행 중인 과제가 없습니다. 아주 훌륭합니다!",
    dash_no_exams: "등록된 시험 일정이 없습니다. 편안히 학습하세요.",

    // Timetable
    timetable_main_title: "주간 학업 시간표",
    btn_add_class: "수업 등록",
    collision_warning: "수업 시간표 충돌이 감지되었습니다! {detail} 수업들이 서로 겹칩니다.",
    time_lbl: "시간",
    day_mon: "월요일",
    day_tue: "화요일",
    day_wed: "수요일",
    day_thu: "목요일",
    day_fri: "금요일",
    day_sat: "토요일",
    day_sun: "일요일",
    
    // Tasks & Exams
    tasks_column_title: "수행할 과제",
    exams_column_title: "시험 일정",
    btn_add_task: "과제 등록",
    btn_add_exam: "시험 등록",
    task_done: "완료",
    task_pending: "진행 중",
    exam_dday: "D-{days}",
    exam_dday_today: "D-Day (오늘)",
    exam_dday_passed: "종료됨",
    no_tasks_placeholder: "등록된 과제가 없습니다.",
    no_exams_placeholder: "등록된 시험이 없습니다.",

    // Campus Life Detail Titles
    life_main_title: "캠퍼스 생활 적응 정보",
    life_card_map_title: "캠퍼스 지도",
    life_card_map_desc: "건물 번호 검색, 단과대 위치, 그리고 학교 셔틀버스 정류장 정보를 확인할 수 있습니다.",
    life_card_lib_title: "도서관 이용 안내",
    life_card_lib_desc: "중앙도서관 및 백주년기념관 출입 방법, 스터디룸 예약, 도서 대출 규정 안내입니다.",
    life_card_cafe_title: "학생식당 정보",
    life_card_cafe_desc: "학생회관, 애기능 생활관, CJ 식품관 등의 오늘 식단표와 운영 시간을 확인하세요.",
    life_card_office_title: "국제처 (Global Services)",
    life_card_office_desc: "외국인 유학생 지원 서비스, 비자 연장, 표준입학허가서 발급 및 상담실 정보입니다.",
    life_card_notice_title: "학교 주요 공지사항",
    life_card_notice_desc: "수강 신청, 장학금 신청, 학점 이월 등 신입생이 꼭 확인해야 할 주요 공지 목록입니다.",
    life_card_scholar_title: "장학금 안내",
    life_card_scholar_desc: "글로벌 리더 장학금, 성적 장학금, 유학생 생활 지원비 신청 자격과 일정입니다.",
    life_card_calendar_title: "학사 일정",
    life_card_calendar_desc: "중간고사, 기말고사, 대동제 축제, 방학 기간 및 다음 학기 등록금 수납 일정입니다.",
    btn_detail: "자세히 보기",
    btn_close: "닫기",

    // Korean Helper
    kor_cat_pres_intro: "발표 시작 표현",
    kor_cat_pres_body: "발표 진행 표현",
    kor_cat_pres_outro: "발표 마무리 표현",
    kor_cat_academic: "수업 중 자주 쓰는 표현",
    email_generator_title: "교수님께 드리는 이메일 생성기",
    email_generator_desc: "정보를 입력하면 정중한 한국어 이메일이 자동으로 완성됩니다. 복사하여 사용하세요.",
    email_label_prof_name: "교수님 이름",
    email_label_course_name: "수업명",
    email_label_situation: "메일 용건 상황",
    email_label_details: "세부 문의 내용 (영어 또는 간략한 한국어로 작성)",
    email_opt_grade: "성적 문의 (Grade inquiry)",
    email_opt_absence: "결석 사유 설명 (Absence explanation)",
    email_opt_extension: "과제 마감 연장 요청 (Extension request)",
    email_opt_meeting: "면담 예약 (Meeting reservation)",
    email_opt_question: "수업 관련 질문 (Class question)",
    btn_generate_email: "이메일 초안 생성하기",
    btn_copy_email: "초안 복사",
    toast_copied: "클립보드에 복사되었습니다!",
    toast_saved: "성공적으로 저장되었습니다!",
    toast_deleted: "삭제되었습니다.",
    toast_import_success: "CSV 데이터가 성공적으로 복원되었습니다!",
    toast_import_error: "CSV 파일 형식이 올바르지 않습니다.",

    // My Page
    stat_lbl_classes: "등록한 수업",
    stat_lbl_tasks: "과제 수",
    stat_lbl_exams: "시험 일정",
    profile_edit_title: "프로필 정보 편집",
    profile_label_name: "이름 (Name)",
    profile_label_id: "학번 (Student ID)",
    profile_label_dept: "학과 (Department)",
    btn_save_profile: "변경사항 저장",
    data_mgmt_title: "학업 데이터 관리 (Backup & Restore)",
    data_mgmt_desc: "현재 등록된 시간표, 과제, 시험 일정을 백업용 CSV 파일로 다운로드하거나, 이전에 저장한 CSV 파일을 업로드하여 데이터를 복원할 수 있습니다.",
    btn_export_csv: "CSV 내보내기 (Backup)",
    csv_drop_title: "CSV 파일 업로드 (Restore)",
    csv_drop_desc: "클릭하여 CSV 파일을 선택하거나 여기로 드래그하세요.",

    // Add Modals
    modal_class_title: "새로운 수업 등록",
    modal_tab_manual: "직접 입력 (Manual)",
    modal_tab_nlp: "스마트 자연어 분석 (Smart Input)",
    lbl_class_name: "수업명",
    lbl_class_room: "강의실",
    lbl_class_day: "요일",
    lbl_class_start: "시작 시간",
    lbl_class_end: "종료 시간",
    lbl_nlp_title: "수업 정보 & 일정 자유 입력",
    lbl_nlp_help: "수업명, 요일, 시작-종료 시간, 강의실이 포함된 문장을 자유롭게 적어주세요. 시스템이 자동으로 요일과 시간을 추출하여 시간표에 등록합니다.",
    modal_task_title: "새로운 과제 등록",
    lbl_task_name: "과제명",
    lbl_task_course: "과목명",
    lbl_task_deadline: "마감일",
    modal_exam_title: "새로운 시험 일정 등록",
    lbl_exam_name: "시험명",
    lbl_exam_course: "과목명",
    lbl_exam_date: "시험일",
    btn_cancel: "취소",
    btn_save: "등록"
  },
  en: {
    brand_subtitle: "Korea University International Portal",
    nav_dashboard: "Dashboard",
    nav_timetable: "Timetable",
    nav_tasks: "Tasks & Exams",
    nav_life: "Campus Life",
    nav_korean: "Academic Korean",
    nav_mypage: "My Page",
    pref_darkmode: "Dark Mode",
    
    // Dashboard
    dash_stat_classes: "Today's Classes",
    dash_stat_tasks: "Pending Tasks",
    dash_stat_exams: "Upcoming Exams",
    dash_timeline_title: "Today's Schedule",
    dash_tasks_title: "Urgent Assignments",
    dash_exams_title: "Exam D-Days",
    dash_no_classes: "No classes scheduled for today. Have a nice day!",
    dash_no_tasks: "No pending tasks. Fantastic job!",
    dash_no_exams: "No upcoming exams registered. Keep up the good work.",

    // Timetable
    timetable_main_title: "Weekly Academic Schedule",
    btn_add_class: "Add Class",
    collision_warning: "Timetable conflict detected! {detail} overlap each other.",
    time_lbl: "Time",
    day_mon: "Monday",
    day_tue: "Tuesday",
    day_wed: "Wednesday",
    day_thu: "Thursday",
    day_fri: "Friday",
    day_sat: "Saturday",
    day_sun: "Sunday",
    
    // Tasks & Exams
    tasks_column_title: "Assignments",
    exams_column_title: "Exams",
    btn_add_task: "Add Assignment",
    btn_add_exam: "Add Exam",
    task_done: "Done",
    task_pending: "Pending",
    exam_dday: "D-{days}",
    exam_dday_today: "D-Day (Today)",
    exam_dday_passed: "Passed",
    no_tasks_placeholder: "No assignments registered.",
    no_exams_placeholder: "No exams registered.",

    // Campus Life Detail Titles
    life_main_title: "Campus Adaptation Guide",
    life_card_map_title: "Campus Map",
    life_card_map_desc: "Look up building numbers, college locations, and routes for school shuttle buses.",
    life_card_lib_title: "Library Information",
    life_card_lib_desc: "Information on Central Library and Centennial Hall access, study room booking, and loan policies.",
    life_card_cafe_title: "Cafeteria Information",
    life_card_cafe_desc: "Check today's menu lists and operation hours for Student Union, Aegineung Hall, and CJ Food court.",
    life_card_office_title: "Global Services Center",
    life_card_office_desc: "Visa registration, residency extensions, health insurance, and 1:1 consultation support for international students.",
    life_card_notice_title: "Important Announcements",
    life_card_notice_desc: "Crucial guidelines on course enrollment, scholarship application timelines, and credits transfers.",
    life_card_scholar_title: "Scholarships Guide",
    life_card_scholar_desc: "Eligibility conditions and dates for Global Leader scholarships and emergency bursaries.",
    life_card_calendar_title: "Academic Calendar",
    life_card_calendar_desc: "Key schedules for midterms, finals, campus festivals (Ipselenti), holidays, and tuition registration.",
    btn_detail: "View Details",
    btn_close: "Close",

    // Korean Helper
    kor_cat_pres_intro: "Presentation Introduction",
    kor_cat_pres_body: "Presentation Body Transitions",
    kor_cat_pres_outro: "Presentation Conclusion",
    kor_cat_academic: "Common Classroom Expressions",
    email_generator_title: "Professor Email Draft Generator",
    email_generator_desc: "Input core info to automatically construct a polite, formal email in Korean. Copy and send.",
    email_label_prof_name: "Professor's Name",
    email_label_course_name: "Course Name",
    email_label_situation: "Inquiry Reason",
    email_label_details: "Inquiry Details (Brief Korean or English)",
    email_opt_grade: "Grade Inquiry (성적 문의)",
    email_opt_absence: "Absence Explanation (결석 사유)",
    email_opt_extension: "Extension Request (과제 제출 연장)",
    email_opt_meeting: "Meeting Reservation (면담 예약)",
    email_opt_question: "Class Question (수업 관련 질문)",
    btn_generate_email: "Generate Email Draft",
    btn_copy_email: "Copy Email",
    toast_copied: "Copied to clipboard!",
    toast_saved: "Saved successfully!",
    toast_deleted: "Deleted.",
    toast_import_success: "CSV data successfully restored!",
    toast_import_error: "Invalid CSV file format.",

    // My Page
    stat_lbl_classes: "Registered Classes",
    stat_lbl_tasks: "Assignments Count",
    stat_lbl_exams: "Exams Count",
    profile_edit_title: "Edit Profile Info",
    profile_label_name: "Name",
    profile_label_id: "Student ID",
    profile_label_dept: "Department",
    btn_save_profile: "Save Profile Settings",
    data_mgmt_title: "Academic Data Backup & Restore",
    data_mgmt_desc: "Download your registered classes, tasks, and exam data into a backup CSV file, or upload a previously saved CSV to restore your workspace.",
    btn_export_csv: "Export CSV (Backup)",
    csv_drop_title: "Upload CSV (Restore)",
    csv_drop_desc: "Click to select a CSV file or drag and drop it here.",

    // Add Modals
    modal_class_title: "Register New Class",
    modal_tab_manual: "Manual Input",
    modal_tab_nlp: "Smart Input (NLP)",
    lbl_class_name: "Course Title",
    lbl_class_room: "Classroom",
    lbl_class_day: "Day of Week",
    lbl_class_start: "Start Time",
    lbl_class_end: "End Time",
    lbl_nlp_title: "Free-text Schedule Input",
    lbl_nlp_help: "Enter a sentence containing the course name, day of the week, start-end times, and classroom. The parser will extract them automatically.",
    modal_task_title: "Register New Assignment",
    lbl_task_name: "Assignment Title",
    lbl_task_course: "Course Title",
    lbl_task_deadline: "Deadline Date",
    modal_exam_title: "Register New Exam",
    lbl_exam_name: "Exam Title",
    lbl_exam_course: "Course Title",
    lbl_exam_date: "Exam Date",
    btn_cancel: "Cancel",
    btn_save: "Add"
  },
  zh: {
    brand_subtitle: "高丽大学留学生综合服务门户",
    nav_dashboard: "仪表盘",
    nav_timetable: "课程表",
    nav_tasks: "作业 & 考试",
    nav_life: "校园生活",
    nav_korean: "学术韩语",
    nav_mypage: "个人中心",
    pref_darkmode: "深色模式",
    
    // Dashboard
    dash_stat_classes: "今日课程",
    dash_stat_tasks: "进行中的作业",
    dash_stat_exams: "即将到来的考试",
    dash_timeline_title: "今日日程安排",
    dash_tasks_title: "紧急截止作业",
    dash_exams_title: "考试倒计时 D-Day",
    dash_no_classes: "今天没有安排课程。享受悠闲的一天吧！",
    dash_no_tasks: "没有待处理的作业。干得漂亮！",
    dash_no_exams: "没有登记的考试日程。请轻松学习。",

    // Timetable
    timetable_main_title: "每周学术课程表",
    btn_add_class: "添加课程",
    collision_warning: "检测到课程表冲突！课程 {detail} 存在时间重叠。",
    time_lbl: "时间",
    day_mon: "星期一",
    day_tue: "星期二",
    day_wed: "星期三",
    day_thu: "星期四",
    day_fri: "星期五",
    day_sat: "星期六",
    day_sun: "星期日",
    
    // Tasks & Exams
    tasks_column_title: "待交作业",
    exams_column_title: "考试日程",
    btn_add_task: "登记作业",
    btn_add_exam: "登记考试",
    task_done: "已完成",
    task_pending: "进行中",
    exam_dday: "D-{days}",
    exam_dday_today: "D-Day (今天)",
    exam_dday_passed: "已结束",
    no_tasks_placeholder: "未登记任何作业。",
    no_exams_placeholder: "未登记任何考试。",

    // Campus Life Detail Titles
    life_main_title: "校园生活指南",
    life_card_map_title: "校园地图",
    life_card_map_desc: "查询教学楼编号、学院位置以及校车运行路线。",
    life_card_lib_title: "图书馆使用指南",
    life_card_lib_desc: "中央图书馆及百年纪念馆出入方法、研讨室预订及借阅规定说明。",
    life_card_cafe_title: "学生食堂信息",
    life_card_cafe_desc: "查看学生会馆、爱起陵馆、CJ食品馆等的今日菜单和运营时间。",
    life_card_office_title: "国际处 (Global Services)",
    life_card_office_desc: "为外国留学生提供签证办理、滞留延期、医疗保险及1:1咨询服务。",
    life_card_notice_title: "学校重要公告",
    life_card_notice_desc: "选课申请、奖学金申请、学分结转等新生必看的关键公告列表。",
    life_card_scholar_title: "奖学金指南",
    life_card_scholar_desc: "全球领袖奖学金、成绩奖学金、留学生生活补助的申请资格与日程。",
    life_card_calendar_title: "学事日程",
    life_card_calendar_desc: "期中考试、期末考试、大同祭庆典、放假期间及下学期学费缴纳日程。",
    btn_detail: "查看详情",
    btn_close: "关闭",

    // Korean Helper
    kor_cat_pres_intro: "发表导入表达",
    kor_cat_pres_body: "发表进行与过渡表达",
    kor_cat_pres_outro: "发表结语表达",
    kor_cat_academic: "课堂常用学术用语",
    email_generator_title: "给教授发送韩语邮件生成器",
    email_generator_desc: "输入基本信息后，系统会自动为您生成一封礼貌、正式的韩语邮件草稿。复制并发送即可。",
    email_label_prof_name: "教授姓名",
    email_label_course_name: "课程名称",
    email_label_situation: "邮件事由",
    email_label_details: "详细咨询内容 (可用英文或简易韩文书写)",
    email_opt_grade: "成绩查询 (성적 문의)",
    email_opt_absence: "缺勤事由说明 (결석 사유)",
    email_opt_extension: "作业截止延期申请 (과제 제출 연장)",
    email_opt_meeting: "面谈预约 (면담 예약)",
    email_opt_question: "课程相关提问 (수업 관련 질문)",
    btn_generate_email: "生成邮件草稿",
    btn_copy_email: "复制草稿",
    toast_copied: "已成功复制到剪贴板！",
    toast_saved: "保存成功！",
    toast_deleted: "已删除。",
    toast_import_success: "CSV 数据已成功恢复！",
    toast_import_error: "CSV 文件格式不正确。",

    // My Page
    stat_lbl_classes: "已登记课程",
    stat_lbl_tasks: "作业总数",
    stat_lbl_exams: "考试总数",
    profile_edit_title: "编辑个人信息",
    profile_label_name: "姓名",
    profile_label_id: "学号",
    profile_label_dept: "专业/学部",
    btn_save_profile: "保存个人设置",
    data_mgmt_title: "学业数据管理 (备份与恢复)",
    data_mgmt_desc: "可将当前登记的课程表、作业及考试日程下载为备份CSV文件，或上传先前保存的CSV文件来恢复数据。",
    btn_export_csv: "导出为 CSV (备份)",
    csv_drop_title: "上传 CSV 文件 (恢复)",
    csv_drop_desc: "点击选择 CSV 文件，或将其拖拽到此处。",

    // Add Modals
    modal_class_title: "登记新课程",
    modal_tab_manual: "手动输入",
    modal_tab_nlp: "智能自然语言分析 (Smart Input)",
    lbl_class_name: "课程名称",
    lbl_class_room: "教室",
    lbl_class_day: "星期",
    lbl_class_start: "开始时间",
    lbl_class_end: "结束时间",
    lbl_nlp_title: "随性输入课程与日程",
    lbl_nlp_help: "输入包含课程名称、星期、开始-结束时间、教室的完整句子。系统将自动解析出对应字段并放置到课表上。",
    modal_task_title: "登记新作业",
    lbl_task_name: "作业名称",
    lbl_task_course: "学科名称",
    lbl_task_deadline: "截止日期",
    modal_exam_title: "登记新考试日程",
    lbl_exam_name: "考试名称",
    lbl_exam_course: "学科名称",
    lbl_exam_date: "考试日期",
    btn_cancel: "取消",
    btn_save: "添加"
  }
};

// ==========================================
// 2. Mock / Initial Example Data (KU Theme)
// ==========================================
const DEFAULT_PROFILE = {
  username: "Guest Student",
  userid: "0000000000",
  userdept: "International Student"
};

const DEFAULT_CLASSES = [
  { id: "class-1", className: "Academic Writing (학술적 글쓰기)", room: "West Hall 102 (서관 102호)", day: 0, startTime: "10:30", endTime: "12:00", colorIdx: 1 },
  { id: "class-2", className: "General Physics I (일반물리학I)", room: "Science Library 205 (과학도서관 205호)", day: 1, startTime: "13:00", endTime: "14:30", colorIdx: 2 },
  { id: "class-3", className: "Introduction to Business (경영학원론)", room: "Hyundai Motor Hall 301 (현대자동차관 301호)", day: 2, startTime: "14:00", endTime: "15:30", colorIdx: 3 }
];

const DEFAULT_TASKS = [
  { id: "task-1", taskName: "Physics WebAssign Ch.1", course: "General Physics I", deadline: "2026-06-18", completed: false },
  { id: "task-2", taskName: "Draft Essay on Technology", course: "Academic Writing", deadline: "2026-06-25", completed: false }
];

const DEFAULT_EXAMS = [
  { id: "exam-1", examName: "General Physics I Final Exam", course: "General Physics I", date: "2026-06-21" },
  { id: "exam-2", examName: "Business Presentation Final", course: "Introduction to Business", date: "2026-06-23" }
];

// Campus adaptation descriptions (localized)
const CAMPUS_LIFE_DETAILS = {
  campus_map: {
    ko: `<h5>고려대학교 안암캠퍼스 건물 배치</h5>
         <p>고려대학교 안암캠퍼스는 3개의 주요 구역(인문계 캠퍼스, 자연계 캠퍼스, 녹지 캠퍼스)으로 나뉘어 있습니다.</p>
         <ul>
           <li><strong>인문사회계열 캠퍼스:</strong> 대학본관, 서관(인문관), 정경관, LG-POSCO 경영관, 현대자동차경영관 등이 있으며 안암역 1번/2번 출구와 가깝습니다.</li>
           <li><strong>자연계열 캠퍼스:</strong> 아산이학관, 신공학관, 과학도서관, 하나스퀘어 등이 있으며 안암역 4번 출구 또는 고려대역을 이용합니다.</li>
           <li><strong>녹지 캠퍼스:</strong> 의과대학, 간호대학, 생명과학관(녹지) 및 화정체육관이 언덕 위에 자리 잡고 있습니다.</li>
         </ul>
         <p><strong>캠퍼스 셔틀버스:</strong> 무료로 운행되는 셔틀버스가 약 10-15분 간격으로 인문계 캠퍼스(교우회관 앞) - 과학도서관 - 녹지캠퍼스(의대/체육관) 노선을 순환합니다.</p>`,
    en: `<h5>Korea University Anam Campus Buildings</h5>
         <p>Anam Campus is divided into three main zones: Humanities, Science/Engineering, and Green Campus.</p>
         <ul>
           <li><strong>Humanities Campus:</strong> Main Administration, West Hall (Humanities), College of Political Science, LG-POSCO Hall, Hyundai Motor Hall. Nearest to Anam Station Exit 1 & 2.</li>
           <li><strong>Science & Engineering Campus:</strong> Asan Science Hall, New Engineering Hall, Science Library, Hana Square. Nearest to Anam Station Exit 4.</li>
           <li><strong>Green Campus:</strong> College of Medicine, College of Nursing, and Tiger Dome (Hwajeong Gym) situated on the hill.</li>
         </ul>
         <p><strong>Campus Shuttle Bus:</strong> Free shuttle buses run at 10-15 min intervals circulating between Alumni Hall (Humanities) - Science Library - Green Campus.</p>`,
    zh: `<h5>高丽大学安岩校区建筑分布</h5>
         <p>安岩校区分为三个主要区域：人文社科校区、自然科学/工科校区和绿地校区。</p>
         <ul>
           <li><strong>人文社科校区：</strong> 大学本馆、西馆（人文馆）、政经馆、LG-POSCO商学馆、现代汽车商学馆等，靠近安岩站1、2号出口。</li>
           <li><strong>自然科学与工科校区：</strong> 牙山理学馆、新工学馆、科学图书馆、Hana Square等，靠近安岩站4号出口。</li>
           <li><strong>绿地校区：</strong> 医学院、护理学院和化汀体育馆（位于山顶）。</li>
         </ul>
         <p><strong>校园班车：</strong> 免费班车每10-15分钟一班，在校友会馆（人文） - 科学图书馆 - 绿地校区（医学院/体育馆）路线间循环运行。</p>`
  },
  library: {
    ko: `<h5>도서관 시설 및 대출 규정</h5>
         <p>고려대학교 도서관은 유기적인 통합 검색 시스템을 제공합니다.</p>
         <ul>
           <li><strong>중앙도서관 / 대학원도서관:</strong> 인문사회 분야 단행본이 소장되어 있으며 아늑한 일반 열람실을 운영합니다.</li>
           <li><strong>과학도서관:</strong> 이공계 서적 및 저널이 중심이며, 하나스퀘어 지하 공부 공간과 바로 연결됩니다.</li>
           <li><strong>백주년기념삼성관:</strong> 디지털 도서관, 미디어실, 대형 열람실 및 스터디룸(그룹 스터디룸)이 있습니다.</li>
         </ul>
         <p><strong>출입 및 이용:</strong> 모바일 학생증 앱(쿠카드/KUPID) 바코드를 게이트에 인식하고 입장합니다. 열람실 좌석은 입구 무인기기나 앱을 통해 배정받습니다.</p>
         <p><strong>대출 규정:</strong> 학부생 기준 최대 10권, 14일간 대출 가능하며 연장은 1회 가능합니다.</p>`,
    en: `<h5>Library Facilities & Borrowing Rules</h5>
         <p>Korea University Libraries offer a unified system across multiple specialized locations:</p>
         <ul>
           <li><strong>Central Library:</strong> Collection of humanities/social science books and classic study rooms.</li>
           <li><strong>Science Library:</strong> STEM books and journals, directly linked to Hana Square's underground study plaza.</li>
           <li><strong>Centennial Memorial Samsung Hall:</strong> Multi-media rooms, digital resources, individual study cells, and bookable group study rooms.</li>
         </ul>
         <p><strong>Access & Booking:</strong> Scan the barcode on your Mobile Student ID app (KU Card) to enter. Reserve reading room desks through kiosk screens or the mobile app.</p>
         <p><strong>Loan Policy:</strong> Undergraduates can borrow up to 10 books for 14 days. Renewable once if there is no hold.</p>`,
    zh: `<h5>图书馆设施与借阅规定</h5>
         <p>高丽大学图书馆在多个专业馆区提供统一的检索和借阅服务：</p>
         <ul>
           <li><strong>中央图书馆 / 研究生院图书馆：</strong> 藏有人文社会领域的单行本，设有舒适的普通阅览室。</li>
           <li><strong>科学图书馆：</strong> 主要是理工科图书及期刊，与Hana Square地下学习广场直接相连。</li>
           <li><strong>百年纪念三星馆：</strong> 拥有数字图书馆、多媒体室、大型阅览室和可预约的小组研讨室。</li>
         </ul>
         <p><strong>出入与使用：</strong> 在通道闸机扫移动学生证App (KU Card/KUPID)的条形码即可进入。阅览室座位可通过门口自助机或App进行预约。</p>
         <p><strong>借阅政策：</strong> 本科生最多可借10本书，借期14天，无预约情况下可续借1次。</p>`
  },
  cafeteria: {
    ko: `<h5>캠퍼스 주요 학생식당 안내</h5>
         <p>고렴이들을 위한 가성비 식당 정보입니다.</p>
         <ul>
           <li><strong>학생회관 식당 (안암계열 1층):</strong> 찌개류, 돈까스, 면류 등 다양한 한식 및 일품 메뉴를 저렴한 가격에 제공합니다. (중식: 11:00-14:30 / 석식: 17:00-19:00)</li>
           <li><strong>애기능 생활관 식당 (자연계열):</strong> 따뜻한 가마솥 백반 백반이 유명하며 이공계 학생들에게 인기가 높습니다. (중식 11:30-13:30)</li>
           <li><strong>CJ 식품관 (경영대 뒤편):</strong> 캐주얼 푸드코트 형태로 외부 프랜차이즈 및 다양한 분식, 양식이 들어와 있습니다.</li>
         </ul>
         <p>식단 확인은 고려대학교 공식 웹사이트 또는 '쿠밥' 모바일 간이 메뉴판을 사용하면 편리합니다.</p>`,
    en: `<h5>Main Campus Cafeterias</h5>
         <p>Affordable meals on campus for students:</p>
         <ul>
           <li><strong>Student Union Cafeteria (Humanities, 1F):</strong> Serves diverse stews, pork cutlets, and noodles. Very cost-effective. (Lunch: 11:00-14:30 / Dinner: 17:00-19:00)</li>
           <li><strong>Aegineung Student Hall Cafeteria (Science Campus):</strong> Famous for its daily home-style buffet trays, highly popular among engineering majors. (Lunch: 11:30-13:30)</li>
           <li><strong>CJ Food Court (Behind Business School):</strong> A franchise-heavy food court offering Western, Chinese, and Korean snacks/pizza.</li>
         </ul>
         <p>Menus can be checked on the KU official website portal.</p>`,
    zh: `<h5>校内主要学生食堂指南</h5>
         <p>为高丽大学学生提供的性价比食堂信息：</p>
         <ul>
           <li><strong>学生会馆餐厅 (人文校区 1层)：</strong> 提供各种大酱汤、炸猪排、面条等韩餐和日常特色菜，价格亲民。(中餐: 11:00-14:30 / 晚餐: 17:00-19:00)</li>
           <li><strong>爱起陵生活馆餐厅 (理工校区)：</strong> 以家常自助式套餐出名，深受理工科学生的喜爱。(中餐: 11:30-13:30)</li>
           <li><strong>CJ食品馆 (商学院后方)：</strong> 采用美食广场形式，入驻了各类加盟连锁店，提供小吃、西餐等。</li>
         </ul>
         <p>菜谱可以通过高丽大学官方网站进行查询。</p>`
  },
  global_services: {
    ko: `<h5>국제처 글로벌서비스센터 (Global Services Center)</h5>
         <p>외국인 유학생들의 모든 행정 및 캠퍼스 안착을 돕는 심장부입니다.</p>
         <ul>
           <li><strong>위치:</strong> 동원글로벌리더십홀(Dongwon Global Leadership Hall) 2층</li>
           <li><strong>상담시간:</strong> 평일 09:00 - 17:30 (점심시간 12:00-13:00 제외)</li>
           <li><strong>지원 내용:</strong>
             <br>• D-2 유학 비자 신청 및 연장 업무 대행/안내
             <br>• 표준입학허가서 및 외국인 재학 입증 서류 발급
             <br>• 유학생 의료보험 가입 대행 및 클레임 안내
             <br>• 한국 문화 체험 행사 및 유학생 멘토링 프로그램 운영
           </li>
         </ul>`,
    en: `<h5>Global Services Center (GSC)</h5>
         <p>The primary administrative support center for international students.</p>
         <ul>
           <li><strong>Location:</strong> Dongwon Global Leadership Hall, 2nd Floor</li>
           <li><strong>Office Hours:</strong> Weekdays 09:00 - 17:30 (Closed for lunch 12:00-13:00)</li>
           <li><strong>Services Provided:</strong>
             <br>• Application guidance for D-2 student visas and stay extensions.
             <br>• Issuance of Certificate of Admission and enrollment records.
             <br>• Mandatory alien health insurance sign-ups and claims assistance.
             <br>• Intercultural events and peer mentoring programs (KUBA).
           </li>
         </ul>`,
    zh: `<h5>国际处全球服务中心 (Global Services Center)</h5>
         <p>帮助外国留学生处理行政事务和适应校园生活的核心部门。</p>
         <ul>
           <li><strong>位置：</strong> 东远全球领导力会堂 (Dongwon Global Leadership Hall) 2层</li>
           <li><strong>咨询时间：</strong> 工作日 09:00 - 17:30（午休时间 12:00-13:00 除外）</li>
           <li><strong>服务内容：</strong>
             <br>• D-2留学签证申请及滞留延期业务代理/指南
             <br>• 发放标准入学许可书及外国学生在读证明材料
             <br>• 代理加入外国留学生医疗保险及理赔指南
             <br>• 举办韩国文化体验活动，运营留学生辅导计划(KUBA)
           </li>
         </ul>`
  },
  announcements: {
    ko: `<h5>신입 유학생 필수 확인 공지사항</h5>
         <p>학교 생활을 위해 반드시 숙지해야 하는 규정 공지입니다.</p>
         <ul>
           <li><strong>[수강신청 일정]:</strong> 매년 2월 초(1학기) 및 8월 초(2학기)에 학년별로 진행됩니다. 희망과목등록(바구니 담기) 제도를 통해 미리 담아둘 수 있으니 일정을 놓치지 마세요.</li>
           <li><strong>[졸업 외국어 요건]:</strong> 외국인 유학생도 전공 졸업요건인 공인영어성적(TOEFL, TOEIC 등) 또는 한국어 토픽(TOPIK) 점수를 졸예 학기말까지 포털(KUPID)에 제출해야 합니다.</li>
           <li><strong>[등록금 납부]:</strong> 가상계좌 이체를 통해 매 학기 초(2월 말, 8월 말) 납부하며 분할 납부 신청도 가능합니다.</li>
         </ul>`,
    en: `<h5>Must-Know Academic Announcements</h5>
         <p>Essential notifications regarding administration policies:</p>
         <ul>
           <li><strong>[Course Registration]:</strong> Held in early February (Spring) and early August (Fall) by academic year. Utilize the 'Wishlist Registration' (preferred course system) to select modules in advance.</li>
           <li><strong>[Graduation Language Requirement]:</strong> Foreign students must submit official English test scores (TOEFL, TOEIC, etc.) or TOPIK Korean certificates to the portal by their final semester.</li>
           <li><strong>[Tuition Payments]:</strong> Transferred to personalized virtual bank accounts at the end of February & August. Installment payment plans are requestable in advance.</li>
         </ul>`,
    zh: `<h5>新生留学生必看通知公告</h5>
         <p>为顺利完成学业，必须熟知的学校政策通知：</p>
         <ul>
           <li><strong>[选课申请日程]：</strong> 每年2月初（第一学期）和8月初（第二学期）按年级进行。可以通过“希望修读科目登录”制度预先加入购物车，请务必关注日程。</li>
           <li><strong>[毕业外语要求]：</strong> 外国留学生也必须在毕业学期结束前，将公认英语成绩（TOEFL、TOEIC等）或韩语能力考试 (TOPIK) 成绩提交至门户网站(KUPID)。</li>
           <li><strong>[缴纳学费]：</strong> 通过虚拟账户转账，在每学期初（2月底、8月底）缴纳，也可申请分期付款。</li>
         </ul>`
  },
  scholarship: {
    ko: `<h5>외국인 유학생 전용 장학금 정보</h5>
         <p>글로벌 인재 유치를 위해 마련된 교내 장학 혜택입니다.</p>
         <ul>
           <li><strong>Global Leader Scholarship (A):</strong> 등록금 100% 면제. 매 학기 평점 평균 4.0(A) 이상을 유지해야 하며 국제처 추천으로 선발됩니다.</li>
           <li><strong>Global Leader Scholarship (B):</strong> 등록금 60% 면제. 직전 학기 평점 평균 3.5 이상 취득 시 유지됩니다.</li>
           <li><strong>유학생 디딤돌 장학금:</strong> 가정 형편이 어려워 학업에 곤란을 겪는 유학생을 대상(TOPIK 4급 이상 우대)으로 매달 30만원의 보조형 생활비를 매 학기 초 심사를 통해 지급합니다.</li>
         </ul>`,
    en: `<h5>International Student Scholarships</h5>
         <p>Internal scholarship benefits designed for international scholars:</p>
         <ul>
           <li><strong>Global Leader Scholarship (A):</strong> 100% tuition waiver. Candidates must maintain a GPA of 4.0+ and be nominated by the Global Services Center.</li>
           <li><strong>Global Leader Scholarship (B):</strong> 60% tuition waiver. Awarded to students maintaining a GPA of 3.5+ in the previous semester.</li>
           <li><strong>Stepping Stone Stipend:</strong> Grants 300,000 KRW monthly living subsidy to financially struggling students (TOPIK Level 4+ preferred). Apply at GSC in March or September.</li>
         </ul>`,
    zh: `<h5>留学生专属奖学金信息</h5>
         <p>高丽大学为吸引全球优秀人才而设立的校内奖学金福利：</p>
         <ul>
           <li><strong>全球领袖奖学金 (A)：</strong> 免除100%学费。每学期绩点(GPA)必须保持在4.0以上，由国际处推荐选拔。</li>
           <li><strong>全球领袖奖学金 (B)：</strong> 免除60%学费。前一学期平均绩点达到3.5以上时可以继续享受。</li>
           <li><strong>留学生垫脚石奖学金：</strong> 针对家庭经济困难、学业难以为继的留学生（TOPIK 4级以上者优先），在每学期初通过审查后，每月发放30万韩元的生活补助费。</li>
         </ul>`
  },
  academic_calendar: {
    ko: `<h5>고려대학교 주요 학사 일정</h5>
         <p>1년 동안 반복되는 안암골 학사 사이클입니다.</p>
         <ul>
           <li><strong>3월 / 9월:</strong> 개강 및 수강신청 확인/변경 (개강 첫 주)</li>
           <li><strong>4월 말 / 10월 말:</strong> 중간고사 기간 (보통 8주차)</li>
           <li><strong>5월 말:</strong> 대동제 축제 주간 및 응원제 (입실렌티-지.야.의 함성) 개최</li>
           <li><strong>6월 중순 / 12월 중순:</strong> 기말고사 기간 (15주차)</li>
           <li><strong>6월 22일 / 12월 22일:</strong> 방학 시작 (동하계 방학 계절학기 개설)</li>
         </ul>`,
    en: `<h5>Korea University Academic Calendar</h5>
         <p>Standard annual timeline for both semesters:</p>
         <ul>
           <li><strong>March / September:</strong> Semester starts; add/drop modules in the first week.</li>
           <li><strong>Late April / Late October:</strong> Midterm Exam Period (Week 8).</li>
           <li><strong>Late May:</strong> Campus Festival Week & Ipselenti Cheer Festival.</li>
           <li><strong>Mid-June / Mid-December:</strong> Final Exam Period (Week 15).</li>
           <li><strong>June 22 / December 22:</strong> Summer & Winter Vacations begin (optional seasonal courses open).</li>
         </ul>`,
    zh: `<h5>高丽大学关键学事日程</h5>
         <p>一年中循环的安岩校园学术周期：</p>
         <ul>
           <li><strong>3月 / 9月：</strong> 开学及课程确认/更改（开学第一周）</li>
           <li><strong>4月底 / 10月底：</strong> 期中考试期间（通常为第8周）</li>
           <li><strong>5月底：</strong> 大同祭校庆周以及应援祭 (Ipselenti-知.野.之.呐喊) 举办</li>
           <li><strong>6月中旬 / 12月中旬：</strong> 期末考试期间（第15周）</li>
           <li><strong>6月22日 / 12月22日：</strong> 寒暑假开始（开设寒暑期学校/季节选修课）</li>
         </ul>`
  }
};

// ==========================================
// 3. Korean Language Phrases (Copiable)
// ==========================================
const KOREAN_PHRASES = {
  intro: [
    { ko: "지금부터 발표를 시작하겠습니다.", en: "I will now begin the presentation.", zh: "现在开始我的发表。" },
    { ko: "오늘 제가 발표할 주제는 ~입니다.", en: "The topic of my presentation today is ~.", zh: "今天我要发表的主题是~。" },
    { ko: "발표를 시작하기 앞서, 목차를 먼저 말씀드리겠습니다.", en: "Before starting, I would like to show the table of contents.", zh: "在发表开始之前，我先介绍一下目录。" },
    { ko: "먼저, ~에 대한 배경을 소개하겠습니다.", en: "First, I will introduce the background of ~.", zh: "首先，我将介绍~的背景。" }
  ],
  body: [
    { ko: "첫 번째로, ~에 대해 설명해 드리겠습니다.", en: "First, I will explain ~.", zh: "第一，我来解释一下~。" },
    { ko: "다음으로, 이 그래프를 보시면 알 수 있듯이 ~", en: "Next, as you can see from this graph ~", zh: "接下来，正如这张图表所示~" },
    { ko: "이에 대한 구체적인 예시로, ~를 들 수 있습니다.", en: "As a specific example of this, we can look at ~.", zh: "关于这一点，一个具体的例子是~。" },
    { ko: "이어서 다음 내용으로 넘어가겠습니다.", en: "Moving on to the next section.", zh: "接着进入下一个内容。" }
  ],
  outro: [
    { ko: "이상으로 발표를 마치겠습니다. 들어주셔서 감사합니다.", en: "That concludes my presentation. Thank you for listening.", zh: "我的发表到此结束。谢谢倾听。" },
    { ko: "혹시 질문이 있으시면 편하게 해주시기 바랍니다.", en: "If you have any questions, please feel free to ask.", zh: "如果大家有什么问题，请随时提问。" },
    { ko: "지금까지 ~에 대한 발표였습니다. 감사합니다.", en: "So far, this has been a presentation about ~. Thank you.", zh: "以上是关于~的发表。谢谢。" }
  ],
  academic: [
    { ko: "이 부분은 다시 한번 설명해 주실 수 있나요?", en: "Could you explain this part one more time?", zh: "能再解释一下这个部分吗？" },
    { ko: "교수님, 질문이 있어서 메일 드립니다.", en: "Professor, I am emailing you because I have a question.", zh: "教授，因为有问题所以给您发了这封邮件。" },
    { ko: "이번 과제의 마감일이 언제까지인가요?", en: "When is the deadline for this assignment?", zh: "这次作业的截止日期是什么时候？" },
    { ko: "교수님, 질문이 있는데 수업 끝나고 잠깐 면담이 가능할까요?", en: "Professor, I have a question, could we meet briefly after class?", zh: "教授，我有个问题，下课后能进行简短的面谈吗？" }
  ]
};

// ==========================================
// 4. Professor Email Templates Dict
// ==========================================
const EMAIL_TEMPLATES = {
  grade: {
    ko: `안녕하세요, {prof} 교수님.
{course} 수업을 수강하고 있는 {name}(학번: {id}, 학과: {dept})입니다.

다름이 아니라, 이번 학기 성적에 대해 정중히 문의드리고자 연락을 드렸습니다.
성적을 확인해보았으나, 제 학업 수행 성적 결과에 대해 부족했던 점을 점검하고 보완하고자 조심스럽게 피드백을 부탁드리고자 합니다.

- 세부 설명: {details}

교수님의 소중한 지도에 항상 감사드리며, 바쁘시겠지만 확인해 주시면 깊이 감사하겠습니다.
항상 건강 유의하십시오.

- {name} 드림`
  },
  absence: {
    ko: `안녕하세요, {prof} 교수님.
{course} 수업을 수강하고 있는 {name}(학번: {id}, 학과: {dept})입니다.

다름이 아니라, 부득이하게 결석하게 되는 사유를 말씀드리고 너른 양해를 구하고자 연락드렸습니다.
해당 날짜 수업에 불참하게 되어 매우 아쉽고 죄송합니다.

- 결석 사유 및 상세 내용: {details}
- 관련 증빙 서류: 다음 수업 시간에 직접 지참하여 교수님께 제출하도록 하겠습니다.

수업 진도에 뒤처지지 않도록 다른 학우의 필기를 얻거나 자율 학습을 통해 예습과 복습을 철저히 수행하도록 하겠습니다.
너그러운 마음으로 양해를 부탁드립니다. 감사합니다.

- {name} 드림`
  },
  extension: {
    ko: `안녕하세요, {prof} 교수님.
{course} 수업을 수강하고 있는 {name}(학번: {id}, 학과: {dept})입니다.

다름이 아니라, 현재 진행 중인 과제와 관련하여 제출 기한 연장 가능성을 정중히 여쭙고자 메일 드립니다.
과제의 퀄리티를 더욱 높이고 완성도 있게 마무리하여 제출하고자 하나, 부득이한 사정으로 마감 시간을 지키는 데 어려움이 생겨 부득이하게 글을 올립니다.

- 요청 사유 및 세부 사항: {details}

갑작스럽고 무리한 부탁을 드려 죄송합니다. 혹시 조금이라도 제출 일정 조율이 가능할지 조심스럽게 검토를 부탁드립니다.
감사합니다.

- {name} 드림`
  },
  meeting: {
    ko: `안녕하세요, {prof} 교수님.
{course} 수업을 수강하고 있는 {name}(학번: {id}, 학과: {dept})입니다.

다름이 아니라 학과 전공 및 학업과 관련하여 교수님께 조언을 듣고 상담을 나누고자 개별 면담을 예약할 수 있을지 여쭙고 싶습니다.
바쁘신 학사 업무 중 번거롭게 해드려 죄송하지만, 아래 주제에 대해 교수님의 지도를 받고 싶습니다.

- 면담 요청 용건: {details}

교수님께서 대면이나 온라인(Zoom 등) 면담이 가능한 요일과 시간대를 알려주시면 일정을 맞추어 찾아뵙도록 하겠습니다.
답변 기다리겠습니다. 감사합니다.

- {name} 드림`
  },
  question: {
    ko: `안녕하세요, {prof} 교수님.
{course} 수업을 수강하고 있는 {name}(학번: {id}, 학과: {dept})입니다.

교수님의 훌륭한 강의를 감사히 수강하고 있습니다. 수업을 복습하던 도중 스스로 풀지 못하는 학문적 질문이 생겨 조언을 구하고자 연락을 남깁니다.

- 상세 질문 사항: {details}

제가 참고 서적이나 강의 노트를 다시 읽어보았으나 명확히 이해되지 않아 질문드리는 바입니다. 
바쁘신 시간 내주어 읽어주셔서 대단히 감사드립니다.

- {name} 드림`
  }
};

// ==========================================
// 5. Global State Management
// ==========================================
let state = {
  theme: "light",
  lang: "ko",
  profile: { ...DEFAULT_PROFILE },
  classes: [],
  tasks: [],
  exams: []
};

// Active input tab inside add class modal ('manual' | 'nlp')
let classInputMode = "manual";

// ==========================================
// 6. NLP parser logic
// ==========================================
const DAYS_MAP = {
  '월': 0, '월요일': 0, 'mon': 0, 'monday': 0,
  '화': 1, '화요일': 1, 'tue': 1, 'tuesday': 1,
  '수': 2, '수요일': 2, 'wed': 2, 'wednesday': 2,
  '목': 3, '목요일': 3, 'thu': 3, 'thursday': 3,
  '금': 4, '금요일': 4, 'fri': 4, 'friday': 4,
  '토': 5, '토요일': 5, 'sat': 5, 'saturday': 5,
  '일': 6, '일요일': 6, 'sun': 6, 'sunday': 6
};

function parseTime(timeStr) {
  // Extract standard format HH:MM
  let match = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (match) {
    let hours = parseInt(match[1], 10);
    let minutes = parseInt(match[2], 10);
    return { hours, minutes };
  }

  // Parse Korean style "2시 30분", "오후 2시"
  let isPm = /오후|pm|afternoon/i.test(timeStr);
  let isAm = /오전|am|morning/i.test(timeStr);

  match = timeStr.match(/(\d{1,2})\s*시\s*(\d{1,2})?\s*분?/);
  if (match) {
    let hours = parseInt(match[1], 10);
    let minutes = match[2] ? parseInt(match[2], 10) : 0;
    if (isPm && hours < 12) hours += 12;
    if (isAm && hours === 12) hours = 0;
    return { hours, minutes };
  }

  // Single hour digit (e.g., "오후 2시")
  match = timeStr.match(/(\d{1,2})\s*시/);
  if (match) {
    let hours = parseInt(match[1], 10);
    if (isPm && hours < 12) hours += 12;
    if (isAm && hours === 12) hours = 0;
    return { hours, minutes: 0 };
  }

  return null;
}

function parseScheduleString(input) {
  const text = input.trim();

  // Find Day of Week
  let detectedDay = null;
  let dayStartIndex = -1;
  let dayEndIndex = -1;

  // Search day words
  const sortedDayKeys = Object.keys(DAYS_MAP).sort((a, b) => b.length - a.length);
  for (const key of sortedDayKeys) {
    const regex = new RegExp(`\\b${key}\\b|${key}`, 'i');
    const match = text.match(regex);
    if (match) {
      detectedDay = DAYS_MAP[key];
      dayStartIndex = match.index;
      dayEndIndex = match.index + match[0].length;
      break;
    }
  }

  if (detectedDay === null) {
    return { error: 'Day of week not recognized.' };
  }

  // Extract text segments before and after the day indicator
  let beforeDay = text.substring(0, dayStartIndex).trim();
  let afterDay = text.substring(dayEndIndex).trim();

  let startTime = null;
  let endTime = null;
  let timeRawString = "";

  // Separators: -, ~, 부터, 에서, to, ~
  const timePatterns = [
    // 10:30-12:00
    /(\d{1,2}:\d{2})\s*[-~~]\s*(\d{1,2}:\d{2})/,
    // 오후 2시부터 3시 30분까지 / 2시부터 3시 30분
    /(오전|오후|am|pm)?\s*(\d{1,2}\s*시(?:\s*\d{1,2}\s*분)?)\s*(?:부터|에서|[-~~to])\s*(오전|오후|am|pm)?\s*(\d{1,2}\s*시(?:\s*\d{1,2}\s*분)?\s*(?:까지)?)/i
  ];

  let timeMatch = null;
  let timePatternIndex = -1;

  for (let i = 0; i < timePatterns.length; i++) {
    const match = afterDay.match(timePatterns[i]);
    if (match) {
      timeMatch = match;
      timePatternIndex = i;
      break;
    }
  }

  if (timeMatch) {
    timeRawString = timeMatch[0];
    if (timePatternIndex === 0) {
      let startObj = parseTime(timeMatch[1]);
      let endObj = parseTime(timeMatch[2]);
      if (startObj && endObj) {
        startTime = `${String(startObj.hours).padStart(2, '0')}:${String(startObj.minutes).padStart(2, '0')}`;
        endTime = `${String(endObj.hours).padStart(2, '0')}:${String(endObj.minutes).padStart(2, '0')}`;
      }
    } else if (timePatternIndex === 1) {
      let startPrefix = timeMatch[1] || "";
      let startText = timeMatch[2];
      let endPrefix = timeMatch[3] || startPrefix; 
      let endText = timeMatch[4];

      let startObj = parseTime(startPrefix + " " + startText);
      let endObj = parseTime(endPrefix + " " + endText);

      if (startObj && endObj) {
        // Contextual hour adjustment (e.g. 1시 to 3시 -> 13:00 to 15:00)
        if (endObj.hours >= 12 && startObj.hours < 12 && startObj.hours > 0) {
          let adjustStartPm = startObj.hours + 12;
          if (adjustStartPm < endObj.hours) {
            startObj.hours = adjustStartPm;
          }
        }
        startTime = `${String(startObj.hours).padStart(2, '0')}:${String(startObj.minutes).padStart(2, '0')}`;
        endTime = `${String(endObj.hours).padStart(2, '0')}:${String(endObj.minutes).padStart(2, '0')}`;
      }
    }
  }

  if (!startTime || !endTime) {
    return { error: 'Could not parse schedule times.' };
  }

  // Refine Course and Classroom strings
  let remainingAfterDay = afterDay.replace(timeRawString, '').trim();

  let className = beforeDay.trim();
  let roomName = remainingAfterDay.trim();

  if (!className && roomName) {
    // If text was "Monday 10:30-12:00 Calculus Room 101"
    let parts = remainingAfterDay.split(/\s+/);
    if (parts.length > 0) {
      className = parts[0];
      roomName = parts.slice(1).join(' ');
    }
  }

  if (!className) className = 'New Course';
  if (!roomName) roomName = 'KU Room';

  return {
    className,
    day: detectedDay,
    startTime,
    endTime,
    room: roomName
  };
}

// ==========================================
// 7. Schedule Collision Detection
// ==========================================
function convertTimeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function checkTimetableCollisions() {
  const collisions = [];
  const classList = state.classes;

  for (let i = 0; i < classList.length; i++) {
    for (let j = i + 1; j < classList.length; j++) {
      const classA = classList[i];
      const classB = classList[j];

      if (classA.day === classB.day) {
        const startA = convertTimeToMinutes(classA.startTime);
        const endA = convertTimeToMinutes(classA.endTime);
        const startB = convertTimeToMinutes(classB.startTime);
        const endB = convertTimeToMinutes(classB.endTime);

        // Overlap condition
        if (startA < endB && startB < endA) {
          collisions.push({ classA, classB });
        }
      }
    }
  }
  return collisions;
}

function updateCollisionWarningAlert() {
  const alertEl = document.getElementById("collision-alert");
  const alertTextEl = document.getElementById("collision-alert-text");
  const collisions = checkTimetableCollisions();

  if (collisions.length > 0) {
    const details = collisions.map(c => `[${c.classA.className}] & [${c.classB.className}]`).join(', ');
    const template = TRANSLATIONS[state.lang].collision_warning;
    alertTextEl.textContent = template.replace("{detail}", details);
    alertEl.style.display = "flex";
  } else {
    alertEl.style.display = "none";
  }
}

// ==========================================
// 8. CSV Import & Export Utilities
// ==========================================
function escapeCSVField(str) {
  if (typeof str !== 'string') return str;
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function exportDataToCSV() {
  let csvRows = [];
  // CSV Headers
  csvRows.push("Category,Title,Detail1,Detail2,Detail3,Status");

  // Profile Row
  csvRows.push(`Profile,${escapeCSVField(state.profile.username)},${escapeCSVField(state.profile.userid)},${escapeCSVField(state.profile.userdept)},,`);

  // Classes Rows
  state.classes.forEach(c => {
    csvRows.push(`Class,${escapeCSVField(c.className)},${escapeCSVField(c.room)},${c.day},${c.startTime}-${c.endTime},`);
  });

  // Tasks Rows
  state.tasks.forEach(t => {
    csvRows.push(`Task,${escapeCSVField(t.taskName)},${escapeCSVField(t.course)},${t.deadline},,${t.completed ? 'Done' : 'Pending'}`);
  });

  // Exams Rows
  state.exams.forEach(e => {
    csvRows.push(`Exam,${escapeCSVField(e.examName)},${escapeCSVField(e.course)},${e.date},,`);
  });

  const csvContent = "\uFEFF" + csvRows.join("\n"); // Include BOM for Korean encoding in Excel
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  const formattedDate = new Date().toISOString().slice(0, 10);
  link.setAttribute("href", url);
  link.setAttribute("download", `kscholar_backup_${state.profile.username}_${formattedDate}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function triggerCSVFileInput() {
  document.getElementById('csv-file-input').click();
}

function importDataFromCSV(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    
    // Parse CSV safely (handles simple CSV structures)
    const lines = text.split(/\r?\n/);
    if (lines.length < 2) {
      showToast(TRANSLATIONS[state.lang].toast_import_error, "error");
      return;
    }

    // Temporary arrays
    let newProfile = { ...DEFAULT_PROFILE };
    let newClasses = [];
    let newTasks = [];
    let newExams = [];

    // Skip header row
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Split while considering simple quote escapes
      const cols = [];
      let currentVal = '';
      let insideQuote = false;
      for (let charIndex = 0; charIndex < line.length; charIndex++) {
        const char = line[charIndex];
        if (char === '"') {
          insideQuote = !insideQuote;
        } else if (char === ',' && !insideQuote) {
          cols.push(currentVal.trim());
          currentVal = '';
        } else {
          currentVal += char;
        }
      }
      cols.push(currentVal.trim());

      if (cols.length < 4) continue;

      const category = cols[0];
      const title = cols[1];
      const detail1 = cols[2];
      const detail2 = cols[3];
      const detail3 = cols[4] || "";
      const status = cols[5] || "";

      if (category === "Profile") {
        newProfile.username = title || DEFAULT_PROFILE.username;
        newProfile.userid = detail1 || DEFAULT_PROFILE.userid;
        newProfile.userdept = detail2 || DEFAULT_PROFILE.userdept;
      } else if (category === "Class") {
        const timeSplit = detail3.split('-');
        const startTime = timeSplit[0] || "09:00";
        const endTime = timeSplit[1] || "10:15";
        newClasses.push({
          id: `class-${Date.now()}-${Math.random()}`,
          className: title,
          room: detail1,
          day: parseInt(detail2, 10),
          startTime,
          endTime,
          colorIdx: (newClasses.length % 7) + 1
        });
      } else if (category === "Task") {
        newTasks.push({
          id: `task-${Date.now()}-${Math.random()}`,
          taskName: title,
          course: detail1,
          deadline: detail2,
          completed: status.toLowerCase() === 'done'
        });
      } else if (category === "Exam") {
        newExams.push({
          id: `exam-${Date.now()}-${Math.random()}`,
          examName: title,
          course: detail1,
          date: detail2
        });
      }
    }

    // Commit to state
    state.profile = newProfile;
    state.classes = newClasses;
    state.tasks = newTasks;
    state.exams = newExams;

    saveStateToLocalStorage();
    renderAllViews();
    showToast(TRANSLATIONS[state.lang].toast_import_success);
  };
  
  reader.readAsText(file);
  // Reset input file value
  event.target.value = '';
}

// ==========================================
// 9. Toast Notification Builder
// ==========================================
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  if (type === "error") {
    toast.style.borderLeftColor = "#D32F2F";
  }

  // Dynamic Icon
  const iconName = type === "success" ? "check-circle" : "alert-circle";
  toast.innerHTML = `<i data-lucide="${iconName}"></i> <span>${message}</span>`;
  container.appendChild(toast);
  lucide.createIcons();

  // Remove toast automatically after animation (3s total)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================================
// 10. Email Draft Generator Engine
// ==========================================
function generateProfessorEmail() {
  const prof = document.getElementById("email-prof-name").value.trim() || "김고려 교수님";
  const course = document.getElementById("email-course-name").value.trim() || "데이터베이스";
  const situation = document.getElementById("email-situation").value;
  const details = document.getElementById("email-details").value.trim() || "(추가 정보 없음)";

  const templateObj = EMAIL_TEMPLATES[situation];
  if (!templateObj) return;

  let emailBody = templateObj.ko; // Always generates formal Korean email draft
  emailBody = emailBody.replace(/{prof}/g, prof)
                       .replace(/{course}/g, course)
                       .replace(/{name}/g, state.profile.username)
                       .replace(/{id}/g, state.profile.userid)
                       .replace(/{dept}/g, state.profile.userdept)
                       .replace(/{details}/g, details);

  document.getElementById("email-output").value = emailBody;
}

function copyEmailToClipboard() {
  const emailText = document.getElementById("email-output").value;
  if (!emailText) return;

  navigator.clipboard.writeText(emailText).then(() => {
    showToast(TRANSLATIONS[state.lang].toast_copied);
  });
}

// ==========================================
// 11. View Render Functions
// ==========================================

// Render Active Tab Content
function renderAllViews() {
  // Sync localized texts
  updateLocalization();
  
  // Render sub elements
  renderTopbarInfo();
  renderDashboard();
  renderTimetableGrid();
  renderTasksExamsView();
  renderKoreanPhrases();
  renderMyPageSettings();
}

function renderTopbarInfo() {
  document.getElementById("topbar-username").textContent = state.profile.username;
  document.getElementById("topbar-userdept").textContent = state.profile.userdept;
  
  // Avatar Circle initials
  const initials = state.profile.username.split(" ")
                                         .map(n => n[0])
                                         .join("")
                                         .substring(0, 2)
                                         .toUpperCase();
  document.getElementById("avatar-circle").textContent = initials || "GS";

  // Date
  const daysEng = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const daysKor = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  const daysZh = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const date = String(now.getDate()).padStart(2, '0');
  const dayIdx = now.getDay();

  let formattedDate = `${year}-${month}-${date} `;
  if (state.lang === "ko") formattedDate += daysKor[dayIdx];
  else if (state.lang === "zh") formattedDate += daysZh[dayIdx];
  else formattedDate += daysEng[dayIdx];

  document.getElementById("topbar-date").textContent = formattedDate;
}

// Render Dashboard Panel
function renderDashboard() {
  const langToken = TRANSLATIONS[state.lang];

  // 1. Calculate count stats
  // Filter classes scheduled for today
  const todayDayIdx = (new Date().getDay() + 6) % 7; // Monday is 0, Sunday is 6
  const todayClasses = state.classes.filter(c => c.day === todayDayIdx)
                                    .sort((a, b) => a.startTime.localeCompare(b.startTime));
  
  const pendingTasks = state.tasks.filter(t => !t.completed);
  const activeExams = state.exams;

  document.getElementById("dash-count-classes").textContent = todayClasses.length;
  document.getElementById("dash-count-tasks").textContent = pendingTasks.length;
  document.getElementById("dash-count-exams").textContent = activeExams.length;

  // 2. Schedule timeline render
  const timelineContainer = document.getElementById("dash-timeline-list");
  timelineContainer.innerHTML = "";

  if (todayClasses.length === 0) {
    timelineContainer.innerHTML = `
      <div class="empty-state">
        <i data-lucide="sun"></i>
        <p>${langToken.dash_no_classes}</p>
      </div>`;
  } else {
    todayClasses.forEach(c => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      item.style.borderLeftColor = `var(--color-course-${c.colorIdx})`;
      item.innerHTML = `
        <div class="timeline-time">${c.startTime} - ${c.endTime}</div>
        <div class="timeline-info">
          <h4>${c.className}</h4>
          <p>${c.room}</p>
        </div>`;
      timelineContainer.appendChild(item);
    });
  }

  // 3. Urgent tasks render
  const dashTasksContainer = document.getElementById("dash-task-list");
  dashTasksContainer.innerHTML = "";

  // Sort tasks by deadline date ascending
  const sortedTasks = [...pendingTasks].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 4);

  if (sortedTasks.length === 0) {
    dashTasksContainer.innerHTML = `
      <div class="empty-state">
        <i data-lucide="smile"></i>
        <p>${langToken.dash_no_tasks}</p>
      </div>`;
  } else {
    sortedTasks.forEach(t => {
      const row = document.createElement("div");
      row.className = "task-item-dash";
      row.innerHTML = `
        <div class="task-item-dash-left">
          <span class="task-title-dash">${t.taskName}</span>
          <span class="task-course-dash">${t.course}</span>
        </div>
        <span class="task-date-dash">${t.deadline}</span>`;
      dashTasksContainer.appendChild(row);
    });
  }

  // 4. Exam D-days render
  const dashExamsContainer = document.getElementById("dash-exam-list");
  dashExamsContainer.innerHTML = "";

  if (activeExams.length === 0) {
    dashExamsContainer.innerHTML = `
      <div class="empty-state" style="grid-column: span 4;">
        <i data-lucide="award"></i>
        <p>${langToken.dash_no_exams}</p>
      </div>`;
  } else {
    // Calculate D-days
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayTime = new Date(todayStr).getTime();

    activeExams.forEach(e => {
      const examTime = new Date(e.date).getTime();
      const diffDays = Math.ceil((examTime - todayTime) / (1000 * 60 * 60 * 24));
      
      let ddayText = "";
      let badgeClass = "green";

      if (diffDays === 0) {
        ddayText = langToken.exam_dday_today;
        badgeClass = "red";
      } else if (diffDays < 0) {
        ddayText = langToken.exam_dday_passed;
        badgeClass = "green";
      } else {
        ddayText = langToken.exam_dday.replace("{days}", diffDays);
        if (diffDays <= 3) badgeClass = "red";
        else if (diffDays <= 7) badgeClass = "amber";
      }

      const card = document.createElement("div");
      card.className = "exam-dday-card";
      card.innerHTML = `
        <div class="exam-info-dday">
          <h4>${e.examName}</h4>
          <p>${e.course} | ${e.date}</p>
        </div>
        <div class="dday-badge ${badgeClass}">${ddayText}</div>`;
      dashExamsContainer.appendChild(card);
    });
  }

  // Re-generate Lucide Icons in dashboard widgets
  lucide.createIcons();
}

// Render Timetable Tab
function renderTimetableGrid() {
  // 1. Load static time vertical axes dynamically (08:00 - 22:00)
  const axisContainer = document.getElementById("timetable-time-axis");
  axisContainer.innerHTML = "";
  for (let hour = 8; hour < 22; hour++) {
    const label = `${String(hour).padStart(2, '0')}:00`;
    const block = document.createElement("div");
    block.className = "grid-time-label";
    block.textContent = label;
    axisContainer.appendChild(block);
  }

  // 2. Clear all previous timetable content blocks
  for (let day = 0; day < 7; day++) {
    const col = document.getElementById(`col-day-${day}`);
    col.innerHTML = "";
    // Re-create background hour slots
    for (let hour = 8; hour < 22; hour++) {
      const slot = document.createElement("div");
      slot.className = "col-hour-marker";
      col.appendChild(slot);
    }
  }

  // 3. Populate course cards onto positions
  state.classes.forEach(c => {
    const col = document.getElementById(`col-day-${c.day}`);
    if (!col) return;

    // Calculate Y coordinates
    const gridStartHour = 8;
    const hourHeight = 50; // px matching CSS col-hour-marker

    const [startH, startM] = c.startTime.split(':').map(Number);
    const [endH, endM] = c.endTime.split(':').map(Number);

    const startMinutesOffset = (startH - gridStartHour) * 60 + startM;
    const durationMinutes = (endH - startH) * 60 + (endM - startM);

    const topPosition = (startMinutesOffset / 60) * hourHeight;
    const heightSpan = (durationMinutes / 60) * hourHeight;

    const block = document.createElement("div");
    block.className = "timetable-course-block";
    block.style.top = `${topPosition}px`;
    block.style.height = `${heightSpan}px`;
    block.style.backgroundColor = `var(--color-course-${c.colorIdx})`;

    block.innerHTML = `
      <div class="course-block-name">${c.className}</div>
      <div class="course-block-details">
        <span>${c.room}</span>
        <span>${c.startTime}-${c.endTime}</span>
      </div>
      <button class="delete-course-btn" onclick="deleteClass('${c.id}', event)">&times;</button>
    `;
    col.appendChild(block);
  });

  // Calculate timetable warnings
  updateCollisionWarningAlert();
}

// Render Tasks & Exams Tab
function renderTasksExamsView() {
  const langToken = TRANSLATIONS[state.lang];

  // 1. Render Assignments
  const tasksContainer = document.getElementById("tasks-scroll-list");
  tasksContainer.innerHTML = "";

  if (state.tasks.length === 0) {
    tasksContainer.innerHTML = `<p style="font-size: 13px; color: var(--text-muted); text-align: center; margin-top:20px;">${langToken.no_tasks_placeholder}</p>`;
  } else {
    // Sort completed tasks to the bottom, active by deadline
    const sortedTasks = [...state.tasks].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return a.deadline.localeCompare(b.deadline);
    });

    sortedTasks.forEach(t => {
      const card = document.createElement("div");
      card.className = `task-item-card ${t.completed ? 'completed' : ''}`;
      card.innerHTML = `
        <div class="task-item-left">
          <div class="task-checkbox ${t.completed ? 'checked' : ''}" onclick="toggleTaskCompletion('${t.id}')">
            ${t.completed ? '<i data-lucide="check"></i>' : ''}
          </div>
          <div class="task-content">
            <span class="task-title">${t.taskName}</span>
            <div class="task-meta">
              <span class="task-course-badge">${t.course}</span>
              <span>${t.deadline}</span>
            </div>
          </div>
        </div>
        <button class="delete-action-btn" onclick="deleteTask('${t.id}')"><i data-lucide="trash-2"></i></button>
      `;
      tasksContainer.appendChild(card);
    });
  }

  // 2. Render Exams
  const examsContainer = document.getElementById("exams-scroll-list");
  examsContainer.innerHTML = "";

  if (state.exams.length === 0) {
    examsContainer.innerHTML = `<p style="font-size: 13px; color: var(--text-muted); text-align: center; margin-top:20px;">${langToken.no_exams_placeholder}</p>`;
  } else {
    const sortedExams = [...state.exams].sort((a, b) => a.date.localeCompare(b.date));

    sortedExams.forEach(e => {
      const card = document.createElement("div");
      card.className = "exam-item-card";
      
      const todayStr = new Date().toISOString().slice(0, 10);
      const todayTime = new Date(todayStr).getTime();
      const examTime = new Date(e.date).getTime();
      const diffDays = Math.ceil((examTime - todayTime) / (1000 * 60 * 60 * 24));
      
      let ddayText = "";
      let badgeClass = "green";

      if (diffDays === 0) {
        ddayText = langToken.exam_dday_today;
        badgeClass = "red";
      } else if (diffDays < 0) {
        ddayText = langToken.exam_dday_passed;
        badgeClass = "green";
      } else {
        ddayText = langToken.exam_dday.replace("{days}", diffDays);
        if (diffDays <= 3) badgeClass = "red";
        else if (diffDays <= 7) badgeClass = "amber";
      }

      card.innerHTML = `
        <div class="exam-card-left">
          <h4>${e.examName}</h4>
          <div class="exam-card-meta">
            <span class="task-course-badge">${e.course}</span>
            <span>${e.date}</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="dday-badge ${badgeClass}" style="padding: 6px 10px; font-size:12px;">${ddayText}</div>
          <button class="delete-action-btn" onclick="deleteExam('${e.id}')"><i data-lucide="trash-2"></i></button>
        </div>
      `;
      examsContainer.appendChild(card);
    });
  }

  lucide.createIcons();
}

// Render Academic Korean Phrases
function renderKoreanPhrases() {
  const containers = {
    intro: document.getElementById("phrase-list-intro"),
    body: document.getElementById("phrase-list-body"),
    outro: document.getElementById("phrase-list-outro"),
    academic: document.getElementById("phrase-list-academic")
  };

  Object.keys(containers).forEach(cat => {
    const list = KOREAN_PHRASES[cat];
    const container = containers[cat];
    container.innerHTML = "";

    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "phrase-item";
      card.onclick = () => {
        navigator.clipboard.writeText(p.ko).then(() => {
          showToast(TRANSLATIONS[state.lang].toast_copied);
        });
      };

      const translationText = state.lang === "zh" ? p.zh : p.en;

      card.innerHTML = `
        <div>
          <div class="phrase-text-korean">${p.ko}</div>
          <div class="phrase-translation">${translationText}</div>
        </div>
        <i data-lucide="copy" class="phrase-copy-icon"></i>
      `;
      container.appendChild(card);
    });
  });

  lucide.createIcons();
}

// Render My Page Profile Settings
function renderMyPageSettings() {
  // Stats
  document.getElementById("stat-num-classes").textContent = state.classes.length;
  document.getElementById("stat-num-tasks").textContent = state.tasks.length;
  document.getElementById("stat-num-exams").textContent = state.exams.length;

  document.getElementById("profile-card-username").textContent = state.profile.username;
  document.getElementById("profile-card-userdept").textContent = state.profile.userdept;
  document.getElementById("profile-card-userid").textContent = state.profile.userid;

  document.getElementById("profile-avatar-large").textContent = 
    state.profile.username.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() || "GS";

  // Inputs
  document.getElementById("input-username").value = state.profile.username;
  document.getElementById("input-userid").value = state.profile.userid;
  document.getElementById("input-userdept").value = state.profile.userdept;
}

// ==========================================
// 12. State & Database Syncing
// ==========================================
function saveStateToLocalStorage() {
  localStorage.setItem("k_scholar_hub_state", JSON.stringify({
    theme: state.theme,
    lang: state.lang,
    profile: state.profile,
    classes: state.classes,
    tasks: state.tasks,
    exams: state.exams
  }));
}

function loadStateFromLocalStorage() {
  const saved = localStorage.getItem("k_scholar_hub_state");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.theme = parsed.theme || "light";
      state.lang = parsed.lang || "ko";
      state.profile = parsed.profile || { ...DEFAULT_PROFILE };
      state.classes = parsed.classes || [];
      state.tasks = parsed.tasks || [];
      state.exams = parsed.exams || [];
    } catch (e) {
      console.error("Failed to load local storage state.", e);
    }
  } else {
    // Fill first-load mock database details (KU theme)
    state.profile = { ...DEFAULT_PROFILE };
    state.classes = [...DEFAULT_CLASSES];
    state.tasks = [...DEFAULT_TASKS];
    state.exams = [...DEFAULT_EXAMS];
    saveStateToLocalStorage();
  }
}

// ==========================================
// 13. UI Navigation & Actions Handlers
// ==========================================
function switchTab(tabId) {
  // Update sidebar buttons
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    if (item.getAttribute("data-tab") === tabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Switch display panes
  const panes = document.querySelectorAll(".tab-pane");
  panes.forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });

  // Set Topbar title
  const topbarTitle = document.getElementById("topbar-title");
  topbarTitle.setAttribute("data-i18n", `nav_${tabId}`);
  topbarTitle.textContent = TRANSLATIONS[state.lang][`nav_${tabId}`];
}

// Modals controller
function openModal(modalId) {
  document.getElementById(modalId).classList.add("active");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
  // Clean inputs
  if (modalId === "add-class-modal") {
    document.getElementById("class-name-input").value = "";
    document.getElementById("class-room-input").value = "";
    document.getElementById("class-nlp-input").value = "";
  } else if (modalId === "add-task-modal") {
    document.getElementById("task-name-input").value = "";
    document.getElementById("task-course-input").value = "";
    document.getElementById("task-deadline-input").value = "";
  } else if (modalId === "add-exam-modal") {
    document.getElementById("exam-name-input").value = "";
    document.getElementById("exam-course-input").value = "";
    document.getElementById("exam-date-input").value = "";
  }
}

// Open life card modal descriptions
function openLifeModal(lifeKey) {
  const detail = CAMPUS_LIFE_DETAILS[lifeKey];
  if (!detail) return;

  const content = detail[state.lang] || detail.en;
  const title = TRANSLATIONS[state.lang][`life_card_${lifeKey === 'global_services' ? 'office' : lifeKey.split('_')[1] || lifeKey}_title`] || "Info";

  document.getElementById("life-detail-title").textContent = title;
  document.getElementById("life-detail-content").innerHTML = content;
  openModal("life-detail-modal");
}

// Toggle manual vs NLP fields inside class modal
function toggleFormInputMode(mode) {
  classInputMode = mode;
  const btnManual = document.getElementById("btn-input-manual");
  const btnNlp = document.getElementById("btn-input-nlp");
  const manualFields = document.getElementById("class-manual-fields");
  const nlpFields = document.getElementById("class-nlp-fields");

  if (mode === "manual") {
    btnManual.classList.add("active");
    btnNlp.classList.remove("active");
    manualFields.style.display = "block";
    nlpFields.style.display = "none";
  } else {
    btnManual.classList.remove("active");
    btnNlp.classList.add("active");
    manualFields.style.display = "none";
    nlpFields.style.display = "block";
  }
}

// Add Class Form submission
function submitClassForm() {
  let newClass = null;

  if (classInputMode === "manual") {
    const className = document.getElementById("class-name-input").value.trim();
    const room = document.getElementById("class-room-input").value.trim() || "KU Room";
    const day = parseInt(document.getElementById("class-day-input").value, 10);
    const startTime = document.getElementById("class-start-input").value;
    const endTime = document.getElementById("class-end-input").value;

    if (!className) {
      showToast(state.lang === 'ko' ? "수업명을 입력해 주세요." : "Please enter course title.", "error");
      return;
    }

    newClass = {
      id: `class-${Date.now()}`,
      className,
      room,
      day,
      startTime,
      endTime,
      colorIdx: (state.classes.length % 7) + 1
    };
  } else {
    // NLP Parse Mode
    const rawText = document.getElementById("class-nlp-input").value.trim();
    if (!rawText) {
      showToast(state.lang === 'ko' ? "정보를 입력해 주세요." : "Please enter information.", "error");
      return;
    }

    const parsed = parseScheduleString(rawText);
    if (parsed.error) {
      showToast(state.lang === 'ko' ? "요일과 시간을 인식하지 못했습니다." : "Could not identify day and times.", "error");
      return;
    }

    newClass = {
      id: `class-${Date.now()}`,
      className: parsed.className,
      room: parsed.room,
      day: parsed.day,
      startTime: parsed.startTime,
      endTime: parsed.endTime,
      colorIdx: (state.classes.length % 7) + 1
    };
  }

  // Save to list
  state.classes.push(newClass);
  saveStateToLocalStorage();
  closeModal("add-class-modal");
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_saved);
}

// Add Task Form submission
function submitTaskForm() {
  const taskName = document.getElementById("task-name-input").value.trim();
  const course = document.getElementById("task-course-input").value.trim() || "General";
  const deadline = document.getElementById("task-deadline-input").value;

  if (!taskName) {
    showToast(state.lang === 'ko' ? "과제명을 입력해 주세요." : "Please enter task title.", "error");
    return;
  }
  if (!deadline) {
    showToast(state.lang === 'ko' ? "마감일을 선택해 주세요." : "Please select deadline.", "error");
    return;
  }

  state.tasks.push({
    id: `task-${Date.now()}`,
    taskName,
    course,
    deadline,
    completed: false
  });

  saveStateToLocalStorage();
  closeModal("add-task-modal");
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_saved);
}

// Add Exam Form submission
function submitExamForm() {
  const examName = document.getElementById("exam-name-input").value.trim();
  const course = document.getElementById("exam-course-input").value.trim() || "General";
  const date = document.getElementById("exam-date-input").value;

  if (!examName) {
    showToast(state.lang === 'ko' ? "시험명을 입력해 주세요." : "Please enter exam title.", "error");
    return;
  }
  if (!date) {
    showToast(state.lang === 'ko' ? "시험일을 선택해 주세요." : "Please select exam date.", "error");
    return;
  }

  state.exams.push({
    id: `exam-${Date.now()}`,
    examName,
    course,
    date
  });

  saveStateToLocalStorage();
  closeModal("add-exam-modal");
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_saved);
}

// Checkbox interaction
function toggleTaskCompletion(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    saveStateToLocalStorage();
    renderAllViews();
  }
}

// Deletions
function deleteClass(classId, event) {
  event.stopPropagation(); // Prevent grid click triggers
  state.classes = state.classes.filter(c => c.id !== classId);
  saveStateToLocalStorage();
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_deleted);
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter(t => t.id !== taskId);
  saveStateToLocalStorage();
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_deleted);
}

function deleteExam(examId) {
  state.exams = state.exams.filter(e => e.id !== examId);
  saveStateToLocalStorage();
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_deleted);
}

// Save Profile
function saveProfileSettings() {
  const username = document.getElementById("input-username").value.trim() || DEFAULT_PROFILE.username;
  const userid = document.getElementById("input-userid").value.trim() || DEFAULT_PROFILE.userid;
  const userdept = document.getElementById("input-userdept").value.trim() || DEFAULT_PROFILE.userdept;

  state.profile = { username, userid, userdept };
  saveStateToLocalStorage();
  renderAllViews();
  showToast(TRANSLATIONS[state.lang].toast_saved);
}

// Switch Languages Dynamic
function updateLocalization() {
  const dictionary = TRANSLATIONS[state.lang];
  const elements = document.querySelectorAll("[data-i18n]");
  
  elements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dictionary[key]) {
      // Don't overwrite if it's topbar-title and not matching the active tab name
      if (el.id === "topbar-title") {
        const activeTab = document.querySelector(".nav-item.active").getAttribute("data-tab");
        el.textContent = dictionary[`nav_${activeTab}`];
      } else {
        el.textContent = dictionary[key];
      }
    }
  });

  // Re-adjust dropdowns placeholder labels
  document.getElementById("email-prof-name").placeholder = state.lang === 'ko' ? "예: 김고려 교수님" : "e.g. Prof. Kim";
  document.getElementById("email-course-name").placeholder = state.lang === 'ko' ? "예: 데이터베이스" : "e.g. Databases";
  document.getElementById("email-details").placeholder = state.lang === 'ko' ? "예: 아파서 감기 몸살로 어제 수업에 참석하지 못했습니다. 진단서 첨부합니다." : "e.g. I was sick with a cold and couldn't attend class yesterday. Medical certificate attached.";
}

// Theme switch
function applyTheme() {
  document.body.setAttribute("data-theme", state.theme);
  document.getElementById("dark-mode-toggle").checked = (state.theme === "dark");
}

// ==========================================
// 14. Event Listeners & Bootstrapping
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Load local state
  loadStateFromLocalStorage();
  
  // Apply visual theme
  applyTheme();

  // Load View
  renderAllViews();

  // Navigation tab binds
  document.querySelectorAll(".nav-menu .nav-item").forEach(item => {
    item.addEventListener("click", () => {
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  // Dark mode toggle bind
  document.getElementById("dark-mode-toggle").addEventListener("change", (e) => {
    state.theme = e.target.checked ? "dark" : "light";
    saveStateToLocalStorage();
    applyTheme();
  });

  // Language switcher bind
  const langSel = document.getElementById("lang-selector");
  langSel.value = state.lang;
  langSel.addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveStateToLocalStorage();
    renderAllViews();
  });

  // Setup email form default values on generation tab visit
  generateProfessorEmail();
  document.getElementById("email-prof-name").addEventListener("input", generateProfessorEmail);
  document.getElementById("email-course-name").addEventListener("input", generateProfessorEmail);
  document.getElementById("email-situation").addEventListener("change", generateProfessorEmail);
  document.getElementById("email-details").addEventListener("input", generateProfessorEmail);
});
