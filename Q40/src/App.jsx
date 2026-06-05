const Student = ({ name, course }) => {
  return <h2>{`${name} is learning ${course}`}</h2>;
};

function App() {
  return (
    <div>
      <Student name="John" course="React" />
    </div>
  );
}

export default App;