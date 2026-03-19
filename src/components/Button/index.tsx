export default function Button({ children }: any) {
  return (
    <button style={{ padding: "10px", background: "black", color: "white" }}>
      {children}
    </button>
  );
}
