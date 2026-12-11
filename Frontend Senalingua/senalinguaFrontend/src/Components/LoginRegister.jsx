import { useState } from "react"
import Login from "../Pages/Login"
import Register from "../Pages/Register"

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
                            <h2>¡Qué bueno verte de nuevo!</h2>
                            <p>Si ya tienes una cuenta registrada, inicia sesión para continuar.</p>
                            <button
                                type="button"
                                className="auth-ghost-btn"
                                onClick={() => setIsRegisterActive(false)}
                            >
                                Iniciar sesión
                            </button>
                        </div>
                        <div className="auth-overlay-panel auth-overlay-right">
                            <span className="auth-brand-badge">SEÑALINGUA</span>
                            <h2>¡Hola, bienvenido!</h2>
                            <p>Crea tu cuenta y selecciona tu rol para empezar a usar SeñaLingua.</p>
                            <button
                                type="button"
                                className="auth-ghost-btn"
                                onClick={() => setIsRegisterActive(true)}
                            >
                                Registrarse
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}