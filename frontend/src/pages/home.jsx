import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {

    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);

    let handleJoinVideoCall = async (codeToJoin) => {
        const targetCode = codeToJoin || meetingCode;
        if (!targetCode || !targetCode.trim()) {
            alert("Please enter a valid meeting code!");
            return;
        }
        try {
            await addToUserHistory(targetCode);
        } catch (e) {
            console.log("Could not save to history:", e);
        }
        navigate(`/${targetCode}`);
    }

    let handleCreateNewMeeting = () => {
        const newCode = "room-" + Math.random().toString(36).substring(2, 8);
        handleJoinVideoCall(newCode);
    }

    return (
        <>
            <div className="navBar">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <VideoCallIcon style={{ fontSize: "32px", color: "#FF9839" }} />
                    <h2>WEB RTC Video Call</h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }} onClick={() => navigate("/history")}>
                        <IconButton color="primary">
                            <RestoreIcon />
                        </IconButton>
                        <p style={{ margin: 0, fontWeight: 500 }}>History</p>
                    </div>

                    <Button variant="outlined" color="error" onClick={() => {
                        localStorage.removeItem("token");
                        navigate("/auth");
                    }}>
                        Logout
                    </Button>
                </div>
            </div>

            <div className="meetContainer">
                <div className="leftPanel">
                    <div>
                        <h2>Providing Quality Video Call Just Like Quality Education</h2>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: "12px", marginTop: "20px" }}>
                            <TextField 
                                value={meetingCode}
                                onChange={e => setMeetingCode(e.target.value)} 
                                id="outlined-basic" 
                                label="Meeting Code" 
                                variant="outlined" 
                            />
                            <Button 
                                onClick={() => handleJoinVideoCall()} 
                                variant='contained' 
                                size="large"
                                style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
                            >
                                Join
                            </Button>
                            <Button 
                                onClick={handleCreateNewMeeting} 
                                variant='contained' 
                                color="success"
                                size="large"
                                startIcon={<VideoCallIcon />}
                            >
                                Create New Meeting
                            </Button>
                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <img srcSet='/logo3.png' alt="Video Call Illustration" />
                </div>
            </div>
        </>
    )
}

export default withAuth(HomeComponent)