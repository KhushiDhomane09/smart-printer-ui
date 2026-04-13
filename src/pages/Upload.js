import React, { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);

  return (
    <div>
      <h2>Upload File</h2>

      <input type="file" onChange={(e)=>setFile(e.target.files[0])} />

      {file && <p>{file.name}</p>}

      <button>Next</button>
    </div>
  );
}

export default Upload;