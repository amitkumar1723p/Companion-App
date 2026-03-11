import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ConfigProvider, theme } from "antd";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import MainLayout from "./pages/MainLayout";
import CompanionDetail from "./pages/CompanionDetail";
import ChatSession from "./pages/sessions/ChatSession";
import VoiceSession from "./pages/sessions/VoiceSession";
import VideoSession from "./pages/sessions/VideoSession";

const App = () => {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#6C5CE7',
          colorInfo: '#6C5CE7',
          colorSuccess: '#00B894',
          colorError: '#FF4D6D',
          colorBgBase: '#0F0F14',
          colorBgContainer: '#1C1C24',
          colorBgElevated: '#2A2A35',
          fontFamily: 'inherit',
          borderRadius: 12,
        },
        components: {
          Button: {
            colorPrimary: 'linear-gradient(135deg, #6C5CE7 0%, #8E7CFF 100%)',
            colorPrimaryHover: 'linear-gradient(135deg, #8E7CFF 0%, #6C5CE7 100%)',
            colorPrimaryActive: '#5446C3',
            colorTextLightSolid: '#ffffff',
            controlHeight: 48,
            borderRadius: 16,
          },
          Input: {
            colorBgContainer: '#1C1C24',
            colorBorder: '#2A2A35',
            controlHeight: 48,
          }
        }
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/main/*" element={<MainLayout />} />
          <Route path="/companion/:id" element={<CompanionDetail />} />
          <Route path="/session/chat/:id" element={<ChatSession />} />
          <Route path="/session/voice/:id" element={<VoiceSession />} />
          <Route path="/session/video/:id" element={<VideoSession />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;