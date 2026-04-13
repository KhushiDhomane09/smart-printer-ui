import { useLocation, useNavigate } from "react-router-dom";
import "./Price.css";

function Price(){

const navigate = useNavigate();
const location = useLocation();

// settings se values aayengi
const { totalPages, rangeType, customRange } = location.state || {};

let pages = totalPages;

// custom range calculate
if(rangeType === "custom" && customRange){
  const parts = customRange.split(",");
  pages = 0;

  parts.forEach(p => {
    if(p.includes("-")){
      const [start,end] = p.split("-").map(Number);
      pages += (end - start + 1);
    }else{
      pages += 1;
    }
  });
}

const pricePerPage = 2;
const total = pages * pricePerPage;

return(
<div className="pricePage">
<div className="priceCard">

<h2>Print Summary</h2>

<div className="row">
<span>Pages to Print</span>
<span>{pages}</span>
</div>

<div className="row">
<span>Price / Page</span>
<span>₹{pricePerPage}</span>
</div>

<div className="row total">
<span>Total</span>
<span>₹{total}</span>
</div>

<div className="btnRow">
<button className="backBtn" onClick={()=>navigate(-1)}>Back</button>
<button 
className="payBtn"
onClick={()=>navigate("/payment",{
  state:{ total }
})}
>
Pay Now
</button>
</div>

</div>
</div>
)
}

export default Price;