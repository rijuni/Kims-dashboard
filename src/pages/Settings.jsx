import React, { useState } from "react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">
        ⚙️ Settings & Administration
      </h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="Theme" onClick={() => setActiveTab("theme")} active={activeTab === "theme"} />
        <MenuButton text="User Roles" onClick={() => setActiveTab("users")} active={activeTab === "users"} />
        <MenuButton text="Notifications" onClick={() => setActiveTab("notifications")} active={activeTab === "notifications"} />
        <MenuButton text="Branch" onClick={() => setActiveTab("branch")} active={activeTab === "branch"} />
        <MenuButton text="Security" onClick={() => setActiveTab("security")} active={activeTab === "security"} />
        <MenuButton text="Backup" onClick={() => setActiveTab("backup")} active={activeTab === "backup"} />
        <MenuButton text="Data Refresh" onClick={() => setActiveTab("refresh")} active={activeTab === "refresh"} />
        <MenuButton text="System Logs" onClick={() => setActiveTab("logs")} active={activeTab === "logs"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="grid md:grid-cols-4 gap-5">
          <Card title="Users" value="125" icon="👥" />
          <Card title="Branches" value="8" icon="🏥" />
          <Card title="Active Sessions" value="42" icon="🟢" />
          <Card title="System Health" value="99.8%" icon="⚡" />
        </div>
      )}

      {/* THEME */}
      {activeTab === "theme" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🎨 Theme Settings</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 text-white font-medium px-5 py-3 rounded-lg hover:bg-green-700 shadow-sm transition-colors">
              Medical Green
            </button>
            <button className="bg-blue-600 text-white font-medium px-5 py-3 rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
              Hospital Blue
            </button>
            <button className="bg-gray-800 text-white font-medium px-5 py-3 rounded-lg hover:bg-gray-900 shadow-sm transition-colors">
              Dark Mode
            </button>
          </div>
        </div>
      )}

      {/* USER ROLES */}
      {activeTab === "users" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">👥 User Roles</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-700">
              <thead>
                <tr className="border-b bg-gray-50 text-gray-600">
                  <th className="py-3 px-4 font-medium rounded-tl-lg">Name</th>
                  <th className="py-3 px-4 font-medium">Role</th>
                  <th className="py-3 px-4 font-medium rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 font-medium">Admin</td>
                  <td className="py-4 px-4">Full Access</td>
                  <td className="py-4 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">🟢 Active</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 font-medium">CFO</td>
                  <td className="py-4 px-4">Finance Access</td>
                  <td className="py-4 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">🟢 Active</span></td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 font-medium">Medical Superintendent</td>
                  <td className="py-4 px-4">Operations</td>
                  <td className="py-4 px-4"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">🟢 Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {activeTab === "notifications" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🔔 Notification Settings</h2>
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded focus:ring-green-500" />
              <span className="font-medium text-gray-700">Revenue Alerts</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded focus:ring-green-500" />
              <span className="font-medium text-gray-700">ICU Occupancy Alerts</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded focus:ring-green-500" />
              <span className="font-medium text-gray-700">Drug Expiry Alerts</span>
            </label>
          </div>
        </div>
      )}

      {/* BRANCH */}
      {activeTab === "branch" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🏥 Branch Configuration</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-700">
              <tbody>
                <tr className="border-b"><td className="py-4 font-medium">Main Hospital</td><td className="py-4 text-green-600 font-bold">Active</td></tr>
                <tr className="border-b"><td className="py-4 font-medium">City Branch</td><td className="py-4 text-green-600 font-bold">Active</td></tr>
                <tr><td className="py-4 font-medium">Diagnostic Center</td><td className="py-4 text-green-600 font-bold">Active</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECURITY */}
      {activeTab === "security" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Password Policy" value="Enabled" icon="🔒" />
          <Card title="2FA" value="Enabled" icon="🛡️" />
          <Card title="Audit Logs" value="Available" icon="📜" />
        </div>
      )}

      {/* BACKUP */}
      {activeTab === "backup" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">💾 Backup & Restore</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-green-700 shadow-sm transition-colors flex items-center gap-2">
              <span>💾</span> Create Backup
            </button>
            <button className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2">
              <span>🔄</span> Restore Backup
            </button>
          </div>
        </div>
      )}

      {/* REFRESH */}
      {activeTab === "refresh" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🔄 Data Refresh</h2>
          <button className="bg-green-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-green-700 shadow-sm transition-colors">
            Refresh Dashboard Data
          </button>
        </div>
      )}

      {/* LOGS */}
      {activeTab === "logs" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">📜 System Logs</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-700">
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-500 w-32">10:05 AM</td>
                  <td className="py-3 text-gray-900">Revenue Data Refreshed</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-500">09:45 AM</td>
                  <td className="py-3 text-gray-900">New User Added</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-500">09:10 AM</td>
                  <td className="py-3 text-gray-900">Backup Completed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuButton({ text, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`shadow-sm px-4 py-2 rounded-lg font-medium transition-colors ${
        active 
          ? "bg-green-600 text-white" 
          : "bg-white text-gray-700 hover:bg-green-100"
      }`}
    >
      {text}
    </button>
  );
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-2">{value}</h2>
        </div>
        <div className="text-4xl bg-gray-50 p-2 rounded-lg">{icon}</div>
      </div>
    </div>
  );
}
