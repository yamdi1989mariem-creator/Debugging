function Counter({ count, setCount }) {
  const increment = () => {
    setCount(count + 1
    ); // ❌ BUG : devrait incrémenter de 1
  };

  return (
    <div>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;
