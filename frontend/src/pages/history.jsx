import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import HistoryIcon from '@mui/icons-material/History';
import { Button, IconButton, Box, Container, Snackbar } from '@mui/material';

export default function History() {

    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([])
    const [snackbarMsg, setSnackbarMsg] = useState("");
    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                if (Array.isArray(history)) {
                    setMeetings(history);
                }
            } catch (e) {
                console.log("Error loading history", e);
            }
        }

        fetchHistory();
    }, [getHistoryOfUser])

    let formatDate = (dateString) => {
        if (!dateString) return "Recent";
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "Recent";
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }

    const copyCode = (code) => {
        navigator.clipboard.writeText(code);
        setSnackbarMsg(`Copied "${code}" to clipboard!`);
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
                <IconButton 
                    onClick={() => routeTo("/home")}
                    sx={{ 
                        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)', 
                        color: 'white',
                        '&:hover': { background: '#667eea' }
                    }}
                >
                    <HomeIcon />
                </IconButton>
                <Typography variant="h4" fontWeight="bold" color="text.primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <HistoryIcon fontSize="large" color="primary" /> Meeting History
                </Typography>
            </Box>

            {meetings && meetings.length !== 0 ? (
                meetings.map((e, i) => (
                    <Card key={i} variant="outlined" sx={{ 
                        mb: 2, 
                        borderRadius: '16px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }
                    }}>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                            <Box>
                                <Typography variant="h6" fontWeight="bold" color="primary">
                                    Meeting Code: {e.meetingCode}
                                </Typography>

                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                    Joined on: {formatDate(e.date)}
                                </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button 
                                    size="small" 
                                    variant="outlined" 
                                    startIcon={<ContentCopyIcon />}
                                    onClick={() => copyCode(e.meetingCode)}
                                >
                                    Copy Code
                                </Button>
                                <Button 
                                    size="small" 
                                    variant="contained" 
                                    startIcon={<PlayArrowIcon />}
                                    onClick={() => routeTo(`/${e.meetingCode}`)}
                                    style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                                >
                                    Rejoin Call
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <Card variant="outlined" sx={{ p: 5, textAlign: 'center', borderRadius: '16px', bgcolor: '#f8fafc' }}>
                    <HistoryIcon sx={{ fontSize: 60, color: '#94a3b8', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        No meeting history found yet.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Join or create a meeting to see your past call logs here.
                    </Typography>
                    <Button 
                        variant="contained" 
                        onClick={() => routeTo("/home")}
                        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                    >
                        Go to Home
                    </Button>
                </Card>
            )}

            <Snackbar
                open={Boolean(snackbarMsg)}
                autoHideDuration={3000}
                onClose={() => setSnackbarMsg("")}
                message={snackbarMsg}
            />
        </Container>
    )
}

