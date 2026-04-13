import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings(){

const [rangeType,setRangeType] = useState("all");
const [customRange,setCustomRange] = useState("");
const navigate = useNavigate();

return(
<div className="settingsPage">

<div className="settingsCard">
<h2>Print Settings</h2>

<label>Copies</label>
<input type="number" defaultValue="1"/>

<label>Color Mode</label>
<select>
<option>Black & White</option>
<option>Color</option>
</select>

<label>Pages</label>
<select>
<option>Single Side</option>
<option>Back to Back</option>
</select>

{/* PAGE RANGE */}
<label>Page Range</label>

<select 
value={rangeType}
onChange={(e)=>setRangeType(e.target.value)}
>
<option value="all">All Pages</option>
<option value="custom">Custom Range</option>
</select>

{rangeType === "custom" && (
<input
type="text"
placeholder="Example: 2,4 or 1-3"
value={customRange}
onChange={(e)=>setCustomRange(e.target.value)}
/>
)}

<label>Page Size</label>
<select>
<option>A4</option>
<option>A3</option>
</select>

<div className="btnRow">
<button 
className="backBtn"
onClick={() => navigate(-1)}
>
Back
</button>

<button 
className="nextBtn"
onClick={() => navigate("/price",{
  state:{
    totalPages:5,
    rangeType,
    customRange
  }
})}
>
Next
</button>
</div>

</div>

</div>
)
}

export default Settings;