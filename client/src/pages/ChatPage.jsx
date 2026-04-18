function ChatPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Chat Page</h1>
      <p>General market discussion room</p>

      <div
        style={{
          border: "1px solid #ccc",
          height: "300px",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
        }}
      >
        <p><strong>Alex:</strong> Apple looks strong today.</p>
        <p><strong>Jordan:</strong> Nvidia is still pushing up.</p>
      </div>

      <input
        type="text"
        placeholder="Type a message"
        style={{ padding: "10px", width: "300px" }}
      />
      <button style={{ padding: "10px", marginLeft: "10px" }}>
        Send
      </button>
    </div>
  );
}

export default ChatPage;