import { Link, Outlet, useLocation } from 'react-router-dom';
import { FileText, Settings, List } from 'lucide-react';

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/' || location.pathname === '/requests';
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold text-[#E3002B]">
                Neo-Accounting
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link
                  to="/"
                  className={`flex items-center gap-2 text-sm font-medium ${
                    isActive('/') ? 'text-[#E3002B]' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  요청 목록
                </Link>
                <Link
                  to="/approval-lines"
                  className={`flex items-center gap-2 text-sm font-medium ${
                    isActive('/approval-lines') ? 'text-[#E3002B]' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <List className="w-4 h-4" />
                  결재라인 관리
                </Link>
                <Link
                  to="/approval-settings"
                  className={`flex items-center gap-2 text-sm font-medium ${
                    isActive('/approval-settings') ? 'text-[#E3002B]' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  결재라인 설정
                </Link>
              </nav>
            </div>
            <div className="text-sm text-gray-600">
              홍길동님
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}

