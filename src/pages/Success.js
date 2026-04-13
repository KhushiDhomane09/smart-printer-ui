import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Success.css";

function Success(){

const navigate = useNavigate();
const location = useLocation();

// 👇 yaha se data aayega (price page se)
const { file, pages, total } = location.state || {};

useEffect(()=>{

// old history get karo
const history = JSON.parse(localStorage.getItem("history")) || [];

// new entry add karo
history.push({
file: file || "Document.pdf",
pages: pages || 1,
price: total || 0
});

// save back
localStorage.setItem("history", JSON.stringify(history));

},[]);

return(
<div className="successPage">

<div className="successCard">

<div className="tick">✔</div>

<h2>Payment Successful</h2>

<p className="printing">Printing your document...</p>

<p className="thank">
Thank you for using Smart Print Shop
</p>

<button 
className="doneBtn"
onClick={()=>navigate("/")}
>
Done
</button>

</div>

</div>
)
}

export default Success;