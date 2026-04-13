import { useState } from "react";
import "./History.css";

function History(){

const [showAll,setShowAll] = useState(false);

const history = JSON.parse(localStorage.getItem("history")) || [];

// latest 4
const visibleHistory = showAll
  ? [...history].reverse()
  : [...history].reverse().slice(0,4);

return(
<div className="historyPage">

<div className="historyCard">
<h2>Print History</h2>

<div className="historyList">
{visibleHistory.map((item,index)=>(
<div className="historyItem" key={index}>
<p><strong>File:</strong> {item.file}</p>
<p><strong>Pages:</strong> {item.pages}</p>
<p><strong>Price:</strong> ₹{item.price}</p>
<p className="status">Payment Done</p>
</div>
))}
</div>

{history.length > 4 && !showAll && (
<button
className="moreBtn"
onClick={()=>setShowAll(true)}
>
View More
</button>
)}

</div>

</div>
)
}

export default History;