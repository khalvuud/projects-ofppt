import AppRouter from "./routes/AppRouter";
import NotificationContainer from "./components/ui/NotificationContainer";

function App() {
  return (
    <>
      <NotificationContainer />
      <AppRouter />
    </>
  );
}

export default App;
