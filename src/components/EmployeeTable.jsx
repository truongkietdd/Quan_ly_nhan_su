import React from 'react';

const employees = [
  {
    id: 'NV-2024-001',
    name: 'Nguyễn Văn Linh',
    avatar: null,
    initials: 'NL',
    role: 'Trưởng phòng Kỹ thuật',
    leaveUsed: 14,
    leaveTotal: 12,
    compensatoryLeave: '2 buổi',
    compensatoryDays: '1.5 ngày',
    color: 'bg-primary-fixed text-primary'
  },
  {
    id: 'NV-2024-042',
    name: 'Phạm Thị Mai Chi',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk9ZhnK_ema4MLz7LSTbITRnEVjqHM7wZtZM-3zThPjXDCRMygDSZEjDwt58mzzMhJGuVxiyVM_6ZoNGKYWMp7q0ro3u6-hCuMJuBmF4-ScM8kKCpdf0vrp3RfCguIvlgJl5TZDzqqo_zgeHwcDvyjSw3wveiW9mZ1u9Qzan0tgPQ0WDF32lxDxiesOk8pzdYNtwACmpOugUcfhFwQFBQ5YNLCWlzDBIGG7fuMn6Rg2uRTDNcoNcCH7gnYPiaEPz050SjOW2M413Vc',
    initials: null,
    role: 'Chuyên viên Nhân sự',
    leaveUsed: 14,
    leaveTotal: 8,
    compensatoryLeave: '0 buổi',
    compensatoryDays: '0 ngày'
  },
  {
    id: 'NV-2023-118',
    name: 'Quách Thành Trung',
    avatar: null,
    initials: 'QT',
    role: 'Kiến trúc sư Giải pháp',
    leaveUsed: 12,
    leaveTotal: 2,
    compensatoryLeave: '4 buổi',
    compensatoryDays: '2.0 ngày',
    color: 'bg-tertiary-fixed text-tertiary-container',
    error: true
  },
  {
    id: 'NV-2024-009',
    name: 'Lê Hoàng Nam',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDTfVL_fKv-iaJ4vef8Z6y-kOEQG91_hCUYAnNi89WbFZMBkLzA9FHduSEv-2kHbYGWDvVEbNcjbf8bDjx2Px4mVYisz5IkRJMCrEk8ATYquoKbmd5hjpPD3nX5bnSz1G2wIurrHw79z9PSL0qI5yFw_B3DtukAM-HS3YpYNfkPDfr-HbVLnvf0nkQRtfhz9s4QrjS_ppZ1FVdRBgatvr7OdQ9_j7Bmwh4ED1CuTZvmwri5fVs1O0rgWNdAJDc5LsDj0ipS4ciyQAQ',
    initials: null,
    role: 'Lập trình viên Senior',
    leaveUsed: 15,
    leaveTotal: 15,
    compensatoryLeave: '1 buổi',
    compensatoryDays: '0.5 ngày'
  }
];

const EmployeeTable = () => {
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/10">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-surface-container-low/50">
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Mã NV</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Họ tên</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Chức vụ</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Số ngày phép đã nghỉ</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Số ngày phép</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Nghỉ bù</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none">Số ngày bù</th>
              <th className="px-6 py-4 text-[11px] font-extrabold text-secondary uppercase tracking-widest border-none text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y-0">
            {employees.map((emp, index) => (
              <tr key={emp.id} className={`group ${index % 2 !== 0 ? 'bg-surface-container-low/10' : ''} hover:bg-surface-container-low/30 transition-colors`}>
                <td className="px-6 py-5 font-mono text-sm font-bold text-primary">{emp.id}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    {emp.avatar ? (
                      <img className="w-8 h-8 rounded-full object-cover" src={emp.avatar} alt={emp.name} />
                    ) : (
                      <div className={`w-8 h-8 rounded-full ${emp.color} flex items-center justify-center font-bold text-xs`}>
                        {emp.initials}
                      </div>
                    )}
                    <span className="font-semibold text-on-surface">{emp.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-secondary text-sm">{emp.role}</td>
                <td className="px-6 py-5 text-sm font-semibold text-secondary">{emp.leaveUsed}</td>
                <td className="px-6 py-5">
                  <span className={`px-2.5 py-1 bg-surface-container-high rounded-full text-sm font-bold ${emp.error ? 'text-error' : ''}`}>
                    {emp.leaveTotal < 10 ? `0${emp.leaveTotal}` : emp.leaveTotal}
                  </span>
                </td>
                <td className="px-6 py-5 text-sm">{emp.compensatoryLeave}</td>
                <td className="px-6 py-5 text-sm">{emp.compensatoryDays}</td>
                <td className="px-6 py-5 text-right space-x-2">
                  <button className="p-2 text-secondary hover:text-primary hover:bg-primary-fixed/20 rounded-lg transition-all">
                    <span className="material-symbols-outlined text-xl">edit</span>
                  </button>
                  <button className="p-2 text-secondary hover:text-error hover:bg-error-container/50 rounded-lg transition-all">
                    <span className="material-symbols-outlined text-xl">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-5 flex items-center justify-between border-t border-outline-variant/10">
        <p className="text-xs text-secondary font-medium italic">Hiển thị 4 trên 1,248 nhân sự</p>
        <div className="flex items-center gap-1">
          <button className="p-2 text-secondary hover:bg-surface-container-high rounded-lg transition-all disabled:opacity-30" disabled>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-primary text-white text-xs font-bold rounded-lg shadow-md shadow-primary/20">1</button>
          <button className="w-8 h-8 flex items-center justify-center text-secondary hover:bg-surface-container-high text-xs font-bold rounded-lg transition-all">2</button>
          <button className="w-8 h-8 flex items-center justify-center text-secondary hover:bg-surface-container-high text-xs font-bold rounded-lg transition-all">3</button>
          <span className="px-2 text-secondary opacity-50">...</span>
          <button className="w-8 h-8 flex items-center justify-center text-secondary hover:bg-surface-container-high text-xs font-bold rounded-lg transition-all">312</button>
          <button className="p-2 text-secondary hover:bg-surface-container-high rounded-lg transition-all">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeTable;
