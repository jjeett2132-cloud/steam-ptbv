/* Cấu hình tài khoản và bộ đếm lượt mở trang.
   Hai giá trị dưới đây lấy trong Supabase: Project Settings > API (hoặc Connect).
   Khóa publishable được phép công khai. KHÔNG dán khóa service_role hay secret vào đây. */
window.STEAM_CONFIG = {
  supabaseUrl: "https://ddqfubpsxxbkcarggneq.supabase.co",
  supabaseKey: "sb_publishable_Ra1QgN2EbTbx8BQJPaf1Mw_lIWH2vlY",
  requireLogin: true,    // true: phải đăng nhập mới thấy nội dung. false: ai cũng xem được, đăng nhập chỉ để lưu điểm
  teacherPageOnly: true  // true: trang Giáo viên chỉ mở cho tài khoản giáo viên
};
