import AuthProvider from "./context/AuthContext";
import AppContent from "./navigation/AppContent";
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
