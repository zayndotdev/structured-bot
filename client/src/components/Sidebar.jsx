/* eslint-disable no-unused-vars */
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
function Sidebar() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    console.log("selectedFile", selectedFile);
    setFile(selectedFile);
    const formData = new FormData();
    formData.append("pdf", selectedFile);
    console.log("upload start");
    console.log("form data", formData);
    const response = await fetch("http://localhost:5000/upload/pdf", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    console.log("data", data);
  };

  return (
    <div className="w-1/3 flex bg-purple-700 p-6 min-h-screen text-white flex-col justify-center items-center rounded">
      <h2 className="text-2xl font-bold mb-4">
        <Upload
          size={96}
          onClick={() => {
            inputRef.current && inputRef.current.click();
          }}
        />
      </h2>
      <input
        type="file"
        name="pdf"
        id="pdf"
        className="hidden"
        ref={inputRef}
        onChange={handleFileChange}
      />
      <p>upload pdf file</p>
    </div>
  );
}

export default Sidebar;
