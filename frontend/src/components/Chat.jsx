import { useState, useEffect, useRef } from 'react';
import { connectSocket, disconnectSocket } from '../services/socket';

export default function Chat({ user, onLogout }) {
  const [room, setRoom] = useState('general');
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState('');
  const [activeUsersCount, setActiveUsersCount] = useState(0);
  const socketRef = useRef(null);


  useEffect(() => {
    if (!user?.token) return;

    document.title = `Chat room - ${room}`;
    // Connect socket using user's JWT
    const socket = connectSocket(user.token);
    socketRef.current = socket;
    setMessages([]);

    // Listening for user joining
    const addSystemMessage = ({ message }) =>
      setMessages((prev) => [
        ...prev,
        { _id: `sys-${Date.now()}-${Math.random()}`, system: true, content: message, createdAt: new Date() },
      ]);

    const onReceive = (msg) => setMessages((prev) => [...prev, msg]);
    const onTyping = ({ username, isTyping }) => setTypingUser(isTyping ? username : '');
    const onCount = (count) => setActiveUsersCount(count);

    // Listen for new messages
    socket.on('receive_message', onReceive);
    socket.on('user_typing', onTyping);
    socket.on('user_joined', addSystemMessage);
    socket.on('user_left', addSystemMessage);
    socket.on('room_users_count', onCount);

    socket.emit('join_room', room)


    // Cleaning
    return () => {
      document.title = 'RTChat - Login';
      socket.off('receive_message', onReceive);
      socket.off('user_typing', onTyping);
      socket.off('user_joined', addSystemMessage);
      socket.off('user_left', addSystemMessage);
      socket.off('room_users_count', onCount);
    };
  }, [user?.token, room]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const socket = socketRef.current;

    // Send message to backend
    socket.emit('send_message', { room, content: messageText });
    setMessageText('');

    // Stop typing bubble
    socket.emit('typing', { room, isTyping: false });
  };

  const handleInputChange = (e) => {
    setMessageText(e.target.value);
    socketRef.current?.emit('typing', { room, isTyping: e.target.value.length > 0 });
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Room: {room} (Hi, {user.username})</h3>
        <span className="badge">{activeUsersCount} {activeUsersCount === 1 ? 'user connected' : 'users connected'}</span>
        <button onClick={() => { disconnectSocket(); onLogout(); }}>Close session</button>
      </div>

      {/* Message history */}
      <div style={{ height: '300px', overflowY: 'auto', border: '1px solid #eee', padding: '10px', marginBottom: '10px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: '10px', textAlign: msg.sender?.username === user.username ? 'right' : 'left' }}>
            <small style={{ fontWeight: 'bold' }}>{msg.sender?.username || 'Usuario'}:</small>
            <div style={{
              display: 'inline-block',
              padding: '6px 12px',
              borderRadius: '12px',
              backgroundColor: msg.sender?.username === user.username ? '#dcf8c6' : '#f1f0f0',
              marginLeft: '5px',
              color: 'black'
            }}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {typingUser && <p style={{ fontStyle: 'italic', fontSize: '12px', color: '#666' }}>{typingUser} is writting...</p>}

      {/* Send form */}
      <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Write a message..."
          style={{ flex: 1, padding: '10px' }}
          value={messageText}
          onChange={handleInputChange}
        />
        <button type="submit" style={{ padding: '10px 20px' }}>Send</button>
      </form>
    </div>
  );
}