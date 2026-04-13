import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment(){

const navigate = useNavigate();
const location = useLocation();

const total = location.state?.total || 0;

// 👇 YE LINE missing hai (add karo)
const upiLink = `upi://pay?pa=testuser@okaxis&pn=Test%20User&am=${total}&mam=${total}&cu=INR&tn=Smart%20Print`;

return(
<div className="paymentPage">

<div className="paymentCard">

<h2>Complete Payment</h2>

<div className="amountBox">₹ {total}</div>

<img
className="qr"
src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`}
alt="qr"
/>

<button
className="payBtn"
onClick={()=>navigate("/success")}
>
Payment Done
</button>

</div>

</div>
)
}

export default Payment;