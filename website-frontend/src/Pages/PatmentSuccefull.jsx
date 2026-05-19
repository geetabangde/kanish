// src/pages/PaymentSuccess.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 30000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="p-5 text-center bg-light rounded shadow mt-5">
    <h3 className="text-success">🎉 Payment Completed Successfully</h3>
    <p>Thank you for your payment. Your transaction has been processed securely.</p>
    <p>A confirmation email with the details has been sent to your registered email address.</p>
    <p>You will be redirected to the home page shortly...</p>
  </div>
  
  );
};

export default PaymentSuccess;
