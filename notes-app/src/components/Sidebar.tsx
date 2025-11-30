export default function Sidebar({ setOpenForm, formData, setindex }) {
  return (
    <div className="w-72 bg-black rounded-r-3xl p-8 flex flex-col h-screen">
      <h2 className="text-white text-2xl font-bold mb-8">YOUR PROJECTS</h2>

      <button
        onClick={() => setOpenForm("projectForm")}
        className="bg-gray-700 hover:bg-gray-600 text-gray-300 px-4 py-3 rounded-lg font-semibold transition-colors mb-8"
      >
        + Add Project
      </button>

      {/* Correct condition */}
      {Array.isArray(formData) && formData.length > 0 ? (
        <div className="space-y-4 overflow-y-auto flex-1">
          {formData.map((item, index) => (
            <button onClick={() => { setOpenForm("projectDetail"); setindex(index) }}
              key={index}
              className="p-3 bg-gray-800 rounded-lg text-white border border-gray-700"
            >
              {item?.title}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-center text-sm">No projects yet</p>
        </div>
      )}
    </div>
  );
}
