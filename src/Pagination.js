import React, { useState, useMemo } from 'react';

// Mock dataset mimicking an enterprise MySQL user database payload
const MOCK_DB_USERS = [
  { id: 1, name: 'Arjun Mehta', email: 'arjun.mehta@capgemini.com', role: 'Architect', status: 'Active' },
  { id: 2, name: 'Priya Sharma', email: 'priya.sharma@capgemini.com', role: 'Senior Consultant', status: 'Active' },
  { id: 3, name: 'Rohan Das', email: 'rohan.das@capgemini.com', role: 'MERN Developer', status: 'Inactive' },
  { id: 4, name: 'Ananya Iyer', email: 'ananya.iyer@capgemini.com', role: 'Product Manager', status: 'Active' },
  { id: 5, name: 'Vikram Singh', email: 'vikram.singh@capgemini.com', role: 'DevOps Lead', status: 'Inactive' },
  { id: 6, name: 'Sneha Patel', email: 'sneha.patel@capgemini.com', role: 'QA Automation', status: 'Active' },
  { id: 7, name: 'Kabir Malhotra', email: 'kabir.m@capgemini.com', role: 'Security Analyst', status: 'Active' },
];

export default function Pagination() {
  // --- STATE LAYER ---
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // --- BUSINESS LOGIC / PERFORMANCE LAYER ---
  // Memoizing calculations prevents running filtering loops on every generic layout render
  const filteredUsers = useMemo(() => {
    return MOCK_DB_USERS.filter((user) => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  // Compute pagination tracking boundaries
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  
  // Safe bounds auto-correction if active page slips past filtered array size
  const activePage = currentPage > totalPages ? totalPages : currentPage;

  const paginatedUsers = useMemo(() => {
    const startIndex = (activePage - 1) * itemsPerPage;
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, activePage]);

  // --- UI INTERACTION HANDLERS ---
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to page 1 on active filtering changes
  };

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1); // Reset to page 1 on active filtering changes
  };

  return (
    <div className="mx-auto max-w-5xl p-6 antialiased">
      {/* HEADER ACTION CONTROLS BAR */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">System Directory</h1>
          <p className="text-sm text-gray-500">Manage clustered Node.js application access scopes</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Field */}
          <input
            type="text"
            placeholder="Search records..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:w-64"
          />

          {/* Filter Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* CORE SYSTEM DATA TABLE SCREEN */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-medium">Identity Name</th>
                <th className="px-6 py-4 font-medium">Assigned Role</th>
                <th className="px-6 py-4 font-medium">Network Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
                  <tr key={user.id} className="transition-colors hover:bg-gray-50/70">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 font-normal text-gray-600">{user.role}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          user.status === 'Active'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-200'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-sm font-medium text-blue-600 hover:text-blue-800 focus:outline-none transition-colors">
                        Edit Scope
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-400 bg-gray-50/30">
                    No directory segments found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* COMPONENT FOOTER / PAGINATION WORKFLOW MODULE */}
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-6 py-4">
          <div className="text-xs text-gray-500">
            Showing <span className="font-semibold text-gray-900">{paginatedUsers.length}</span> of{' '}
            <span className="font-semibold text-gray-900">{filteredUsers.length}</span> records
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={activePage === 1}
              className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white"
            >
              Previous
            </button>
            <div className="inline-flex items-center text-xs px-2 font-medium text-gray-600">
              Page {activePage} of {totalPages}
            </div>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={activePage === totalPages}
              className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
