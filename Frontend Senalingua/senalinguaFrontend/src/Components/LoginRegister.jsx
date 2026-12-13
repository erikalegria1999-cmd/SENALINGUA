import { useState } from "react"
import Login from "../Pages/Login"
import Register from "../Pages/Register"
import "../Styles/LoginRegister.css"

export default function LoginRegister() {
    const [isRegisterActive, setIsRegisterActive] = useState(false)
    return (
        <div className="auth-wrapper">
            <div className={`auth-container ${isRegisterActive ? "active" : ""}`}>
                <div className="auth-form-box auth-signin-box">
                    <Login />
                </div>
                <div className="auth-form-box auth-signup-box">
                    <Register />
                </div>
                <div className="auth-overlay-container">
                    <div className="auth-overlay">
                        <div className="auth-overlay-panel auth-overlay-left">
                            <span className="auth-brand-badge">SEÑALINGUA</span>
                            <h2>Great to see you again!</h2>
                            <p>If you already have a registered account, sign in to continue.</p>
                            <button
                                type="button"
                                className="auth-ghost-btn"
                                onClick={() => setIsRegisterActive(false)}
                            >
                                Sign in
                            </button>
                        </div>
                        <div className="auth-overlay-panel auth-overlay-right">
                            <span className="auth-brand-badge">SEÑALINGUA</span>
                            <h2>Hello, welcome!</h2>
                            <p>Create your account and select your role to start using SeñaLingua.</p>
                            <button
                                type="button"
                                className="auth-ghost-btn"
                                onClick={() => setIsRegisterActive(true)}
                            >
                                Sign up
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}