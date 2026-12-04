import "./Sidebar.css";
import { useContext, useEffect, useState } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
    const {
        allThreads, setAllThreads, currThreadId,
        setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats
    } = useContext(MyContext);

    const [isOpen, setIsOpen] = useState(false);
    const token = localStorage.getItem("token");

    const getAllThreads = async () => {
        try {
            const response = await fetch("https://sigmagpt-backend-u30q.onrender.com/api/thread", {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            const res = await response.json();
            const filteredData = res.map(thread => ({ threadId: thread.threadId, title: thread.title }));
            setAllThreads(filteredData);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getAllThreads();
    }, [currThreadId]);

    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
        setIsOpen(false); // Close sidebar on mobile after clicking New Chat
    };

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);
        setIsOpen(false); // Close sidebar on mobile after selecting a thread

        try {
            const response = await fetch(`https://sigmagpt-backend-u30q.onrender.com/api/thread/${newThreadId}`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            const res = await response.json();
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        } catch (err) {
            console.log(err);
        }
    };

    const deleteThread = async (threadId) => {
        try {
            const response = await fetch(`https://sigmagpt-backend-u30q.onrender.com/api/thread/${threadId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            await response.json();

            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));

            if (threadId === currThreadId) {
                createNewChat();
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            {/* Mobile Hamburger Toggle Button */}
            <button
                className="mobile-menu-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Sidebar"
            >
                <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>

            {/* Dark Backdrop when sidebar is open on mobile */}
            {isOpen && (
                <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
            )}

            <section className={`sidebar ${isOpen ? "open" : ""}`}>
                <button className="new-chat-btn" onClick={createNewChat}>
                    <img src="src/assets/blacklogo.png" alt="gpt logo" className="logo" />
                    <span><i className="fa-solid fa-pen-to-square"></i></span>
                </button>

                <ul className="history">
                    {allThreads?.map((thread, idx) => (
                        <li
                            key={idx}
                            onClick={() => changeThread(thread.threadId)}
                            className={thread.threadId === currThreadId ? "highlighted" : ""}
                        >
                            {thread.title}
                            <i
                                className="fa-solid fa-trash"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteThread(thread.threadId);
                                }}
                            ></i>
                        </li>
                    ))}
                </ul>

                <div className="sign">
                    <p>By Arshad Kokani &hearts;</p>
                </div>
            </section>
        </>
    );
}

export default Sidebar;