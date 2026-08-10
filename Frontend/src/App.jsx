import {Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import {MyContext} from "./MyContext.jsx";
import { useState } from 'react';
import {v1 as uuidv1} from "uuid";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/signup" replace />;
}

function AuthRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? <Navigate to="/" replace /> : children;
} 

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //stores all chats of curr threads
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats,
    allThreads, setAllThreads
  }; 

  return (
    <div className='app'>
      <MyContext.Provider value={providerValues}>
  <Routes>
    <Route
  path="/"
  element={
    <ProtectedRoute>
      <Sidebar />
      <ChatWindow />
    </ProtectedRoute>
    }
    />

    <Route
  path="/login"
  element={
    <AuthRoute>
      <Login />
    </AuthRoute>
    }
    />

    <Route
  path="/signup"
  element={
    <AuthRoute>
      <Signup />
    </AuthRoute>
    }
    />

  </Routes>
      </MyContext.Provider>
    </div>
  )
}

export default App
