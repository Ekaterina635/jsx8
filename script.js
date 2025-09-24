const { useState, useEffect } = React;

function withLoading(Component) {
  return function WrappedComponent(props) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);

    if (loading) {
      return <p>Загрузка...</p>;
    }

    return <Component {...props} />;
  };
}

function UserCard({ name }) {
  return (
    <div className="box">
      <h2>Пользователь</h2>
      <p>Имя: {name}</p>
    </div>
  );
}

const UserCardWithLoading = withLoading(UserCard);

function App() {
  return (
    <div>
      <h1>Пример HOC withLoading</h1>
      <UserCardWithLoading name="Катя" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
