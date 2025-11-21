import ChatContent from "./components/ChatContent";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex min-h-screen bg-neutral-800 p-6">
      <Sidebar />

      <div className="w-2/3 px-6 space-y-6 flex flex-col">
        <Header />
        <ChatContent />
      </div>
    </div>
  );
}

export default App;
