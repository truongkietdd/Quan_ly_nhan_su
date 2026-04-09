import React from 'react';

const Sidebar = () => {
  return (
    <aside className="h-screen w-72 left-0 top-0 fixed bg-[#f2f3ff] flex flex-col py-8 px-6 overflow-y-auto font-manrope text-[15px] tracking-wide z-50">
      <div className="mb-10">
        <h1 className="text-lg font-extrabold text-[#131b2e]">Quản trị Doanh nghiệp</h1>
        <p className="text-xs text-secondary opacity-70">Hệ thống điều hành</p>
      </div>
      <button className="mb-8 w-full py-3 px-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/10 hover:opacity-90 transition-all">
        <span className="material-symbols-outlined">add_circle</span>
        Tạo yêu cầu mới
      </button>
      <nav className="flex-1 space-y-2">
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg" href="#">
          <span className="material-symbols-outlined">dashboard</span>
          Bảng điều khiển
        </a>
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg" href="#">
          <span className="material-symbols-outlined">assignment</span>
          Công việc
        </a>
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg" href="#">
          <span className="material-symbols-outlined">event_busy</span>
          Quản lý Nghỉ phép
        </a>
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg" href="#">
          <span className="material-symbols-outlined">calendar_month</span>
          Lịch Bộ phận
        </a>
        <a className="flex items-center gap-4 py-3 text-[#005FB8] font-semibold border-l-4 border-[#005FB8] pl-4 bg-[#e2e7ff]/50 rounded-r-lg" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>group</span>
          Quản lý Nhân sự
        </a>
      </nav>
      <div className="mt-auto pt-6 border-t border-outline-variant/20 space-y-2">
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg" href="#">
          <span className="material-symbols-outlined">settings</span>
          Cài đặt
        </a>
        <a className="flex items-center gap-4 py-3 text-[#515f74] pl-4 hover:bg-[#e2e7ff] hover:text-[#005FB8] transition-all rounded-lg text-error" href="#">
          <span className="material-symbols-outlined">logout</span>
          Đăng xuất
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
