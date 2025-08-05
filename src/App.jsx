import React, { useState } from "react";

const steps = [
  "Xuất hồ sơ thiết kế",
  "Gửi thẩm tra",
  "Gửi thẩm định",
  "Photo phát hành đủ bộ",
  "Giao HSTK cho CĐT"
];

function App() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState("");

  const addProject = () => {
    if (!newProject.trim()) return;
    setProjects([
      ...projects,
      { name: newProject.trim(), progress: Array(steps.length).fill(false) }
    ]);
    setNewProject("");
  };

  const toggleStep = (projectIndex, stepIndex) => {
    const updated = [...projects];
    updated[projectIndex].progress[stepIndex] =
      !updated[projectIndex].progress[stepIndex];
    setProjects(updated);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Theo dõi tiến độ thiết kế dự án
      </h1>

      <div className="flex mb-4 gap-2">
        <input
          type="text"
          placeholder="Nhập tên dự án..."
          className="border p-2 rounded w-full"
          value={newProject}
          onChange={(e) => setNewProject(e.target.value)}
        />
        <button
          onClick={addProject}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Thêm dự án
        </button>
      </div>

      <div className="overflow-auto">
        <table className="table-auto border-collapse w-full text-sm">
          <thead>
            <tr>
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Tên dự án</th>
              {steps.map((step, i) => (
                <th key={i} className="border px-4 py-2">
                  {step}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((proj, pIdx) => (
              <tr key={pIdx}>
                <td className="border px-2 text-center">{pIdx + 1}</td>
                <td className="border px-4">{proj.name}</td>
                {steps.map((_, sIdx) => (
                  <td
                    key={sIdx}
                    className="border px-2 text-center cursor-pointer"
                    onClick={() => toggleStep(pIdx, sIdx)}
                  >
                    {proj.progress[sIdx] ? "✅" : "❌"}
                  </td>
                ))}
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={steps.length + 2} className="text-center py-4 text-gray-500">
                  Chưa có dự án nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
