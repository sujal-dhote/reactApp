import "./App.css";
import Login from "./Component/Login";
import Profile from "./Component/Profile";
import UserContextProvider from "./Context/UserContextProvider";

function App() {
  return (
    <UserContextProvider>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center">
        <h1 className="bg-blue-500 text-white text-3xl font-bold p-4 rounded-b-2xl  shadow-md w-full text-center">
          React with Sujal ⚡
        </h1>
        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  );
}

export default App;
