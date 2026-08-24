import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'

export default function LandingPage() {
    const router = useNavigate();

    const handleJoinAsGuest = () => {
        const randomRoom = "guest-" + Math.random().toString(36).substring(2, 8);
        router(`/${randomRoom}`);
    };

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>Apna Video Call</h2>
                </div>
                <div className='navlist'>
                    <p style={{ cursor: 'pointer' }} onClick={handleJoinAsGuest}>
                        Join as Guest
                    </p>
                    <p style={{ cursor: 'pointer' }} onClick={() => router("/auth")}>
                        Register
                    </p>
                    <div onClick={() => router("/auth")} role='button' style={{ cursor: 'pointer' }}>
                        <p>Login</p>
                    </div>
                </div>
            </nav>

            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "#FF9839" }}>Connect</span> with your loved Ones</h1>
                    <p>Cover a distance by Apna Video Call with real-time video, audio, and secure peer messaging.</p>
                    <div role='button' style={{ display: 'flex', gap: '15px' }}>
                        <Link to={"/auth"}>Get Started</Link>
                        <button 
                            onClick={handleJoinAsGuest}
                            style={{
                                padding: '12px 24px',
                                background: 'transparent',
                                border: '2px solid #FF9839',
                                color: '#FF9839',
                                borderRadius: '25px',
                                fontSize: '1rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Quick Instant Call
                        </button>
                    </div>
                </div>
                <div>
                    <img src="/mobile.png" alt="WebRTC Mobile App Preview" />
                </div>
            </div>
        </div>
    )
}

