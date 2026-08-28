import { useLocation } from "react-router";

export default function VerifyPage() {
    const location = useLocation();
    const email = location.state?.email;
    return (
        <div className="page">
            <h3>We've sent an email to {email} to verify your account.</h3>
            <button className="cursor-pointer">Resend</button>
        </div>
    );
}
