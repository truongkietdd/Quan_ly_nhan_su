import React from 'react';

const Header = () => {
  return (
    <header className="w-full top-0 sticky h-16 px-8 flex justify-between items-center bg-[#faf8ff] z-40">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-lg">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border-none rounded-lg text-sm focus:ring-2 focus:ring-primary-fixed transition-all placeholder:text-secondary/50"
            placeholder="Tìm kiếm nhân viên theo tên hoặc mã NV..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <button className="p-2 text-secondary hover:text-primary transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <button className="p-2 text-secondary hover:text-primary transition-colors">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
        <div className="h-8 w-[1px] bg-outline-variant/30"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-on-surface leading-none">Trần Anh Quân</p>
            <p className="text-[10px] text-secondary font-medium tracking-widest uppercase mt-1">Quản trị viên</p>
          </div>
          <img
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
            alt="professional corporate headshot"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuASO4OFsnvs1zVmaARefYfDCpSZoM6iagT2MCpzTQFCOSWbCIdEaADUR9MTxJSPxcQPEgkx1pg2iUIz5wz8tGcF-f4YC331zLF-n6Q1uryFwErmbYp1kPC76a5oBx7piN44Ge0JNWVfoVf3KCQuo5H_ZQk8a9iBsl_09NymKK-UHZzZxlotooD3RLY0TrzyoSV10Z4tiKvBtNOO7lER89W9Hcc9ntEqFjk8out2KAZD9wY0UXOVLl0Gje4UaoHtlmJBx4Y1H7YfkGp8"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
