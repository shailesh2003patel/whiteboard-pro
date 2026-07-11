import "./AppLayout.css";
import Header from "./Header";
import Sidebar from "./Sidebar";
import CanvasArea from "./CanvasArea";
import StatusBar from "./StatusBar";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Header />

      <div className="main-content">
        <Sidebar />
        <CanvasArea />
      </div>

      <StatusBar />
    </div>
  );
}