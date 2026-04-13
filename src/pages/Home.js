import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

  const navigate = useNavigate();
  const [menu,setMenu] = useState(false)
  const [theme,setTheme] = useState("light")

  return (
    <div className={`home ${theme}`}>

      {/* HEADER */}
      <div className="header">
        <div className="logo">
          <span className="icon">🖨️</span>
          <h2>Smart Print Shop</h2>
        </div>

        <div className="menuIcon" onClick={()=>setMenu(!menu)}>
          ☰
        </div>

        {menu && (
          <div className="dropdown">
            <p onClick={()=>navigate("/history")}>History</p>

            <div className="themeSelect">
              <label>Theme</label>
              <select
                onChange={(e)=>setTheme(e.target.value)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* CENTER CARD */}
      <div className="centerBox">
        <div className="printerIcon">🖨️</div>

        <h1>
          Welcome to <span>Smart Print Shop</span>
        </h1>

        <p>Upload your document and get instant print</p>

        <div className="uploadBox">
          <input type="file"/>
          <p>Drag & drop your file here</p>
        </div>

      <button 
  className="printBtn"
  onClick={() => navigate("/settings")}
>
  Print Document
</button>
      </div>

    </div>
  );
}

export default Home;