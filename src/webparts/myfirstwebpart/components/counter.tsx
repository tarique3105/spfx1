import * as React from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = React.useState<number>(0);

  return (
    <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8, maxWidth: 360 }}>
      <h3 style={{ marginTop: 0 }}>Counter</h3>

      <div style={{ fontSize: 32, fontWeight: 600, margin: '12px 0' }}>
        {count}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setCount(c => c + 1)}>+ Increment</button>
        <button onClick={() => setCount(c => c - 1)}>- Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
