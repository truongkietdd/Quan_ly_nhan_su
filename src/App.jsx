import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import EmployeeTable from './components/EmployeeTable';

function App() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex">
      <Sidebar />
      <main className="ml-72 flex-1 flex flex-col min-h-screen relative">
        <Header />
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full flex-1">
          {/* Header Section */}
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase block">
                NHÂN SỰ & TỔ CHỨC
              </span>
              <h2 className="text-4xl font-extrabold text-on-surface tracking-tight">
                Danh sách Nhân viên
              </h2>
              <p className="text-secondary mt-2 max-w-lg leading-relaxed">
                Hệ thống quản lý định danh và quyền hạn đồng bộ thời gian thực với{' '}
                <span className="text-primary font-semibold">Azure Governance</span>.
                Đảm bảo tính tuân thủ và bảo mật dữ liệu nhân sự.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-xl">add</span>
                Thêm nhân viên mới
              </button>
              <button className="flex items-center gap-2 px-5 py-3 bg-surface-container-high text-on-surface font-semibold rounded-xl hover:bg-surface-container-highest transition-all">
                <span className="material-symbols-outlined text-xl">ios_share</span>
                Xuất báo cáo
              </button>
              <button className="flex items-center gap-2 px-5 py-3 bg-on-surface text-surface font-semibold rounded-xl hover:opacity-90 transition-all">
                <span className="material-symbols-outlined text-xl">sync</span>
                Đồng bộ Azure
              </button>
            </div>
          </div>

          <EmployeeTable />
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-on-surface text-surface rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 group">
        <span className="material-symbols-outlined text-2xl">support_agent</span>
        <span className="absolute right-16 bg-on-surface text-white px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Hỗ trợ kỹ thuật
        </span>
      </button>
    </div>
  );
}

export default App;
