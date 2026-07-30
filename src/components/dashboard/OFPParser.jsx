import { useRef, useState } from "react";
import {
  FileUp,
  FileText,
  CheckCircle2,
  Trash2,
} from "lucide-react";

function InfoCard({ label, value }) {
  return (
    <div className="bg-[#0f172a] border border-slate-700 rounded-xl p-4">
      <p className="text-slate-400 text-sm">{label}</p>
      <h3 className="text-white text-lg font-semibold mt-1">{value}</h3>
    </div>
  );
}

export default function OFPParser() {
  const [selectedFile, setSelectedFile] = useState(null);

  const fileInputRef = useRef(null);

  const handleChooseFile = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="bg-[#111827] border border-slate-700 rounded-2xl p-6 shadow-xl">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-white text-xl font-bold">
            Operational Flight Plan
          </h2>

          <p className="text-slate-400 text-sm">
            Upload an OFP PDF for automatic flight extraction
          </p>
        </div>

        <FileText
          className="text-yellow-400"
          size={30}
        />

      </div>

      {/* Hidden File Input */}

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Upload Button */}

      <button
        onClick={handleChooseFile}
        className="w-full flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-3 rounded-xl transition"
      >
        <FileUp size={20} />

        Upload OFP PDF
      </button>

      {/* Selected File */}

      <div className="mt-5 bg-[#0f172a] border border-slate-700 rounded-xl p-4">

        <p className="text-slate-400 text-sm mb-3">
          Selected File
        </p>

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2">

            <CheckCircle2
              size={18}
              className="text-green-400"
            />

            <span className="text-white">
              {selectedFile
                ? selectedFile.name
                : "No file uploaded"}
            </span>

          </div>

          {selectedFile && (
            <button
              onClick={handleRemoveFile}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white text-sm transition"
            >
              <Trash2 size={16} />

              Remove
            </button>
          )}

        </div>

      </div>

      {/* Flight Information */}

      <div className="grid grid-cols-2 gap-4 mt-6">

        <InfoCard
          label="Flight Number"
          value="--"
        />

        <InfoCard
          label="Aircraft"
          value="--"
        />

        <InfoCard
          label="Departure"
          value="--"
        />

        <InfoCard
          label="Arrival"
          value="--"
        />

        <InfoCard
          label="Route"
          value="--"
        />

        <InfoCard
          label="Cruise Level"
          value="--"
        />

        <InfoCard
          label="Fuel"
          value="--"
        />

        <InfoCard
          label="Status"
          value={
            selectedFile
              ? "Ready for Parsing"
              : "Waiting for Parsing"
          }
        />

      </div>

    </div>
  );
}