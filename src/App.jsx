import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, increment } from './counterReducer';

function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();


  return (
    // <div style={{ textAlign: "center", marginTop: "50px" }}>
    //   <h1>Redux Counter</h1>
    //   <h2>{count}</h2>

    //   <button onClick={() => dispatch(increment())}>
    //     +
    //   </button>

    //   <button onClick={() => dispatch(decrement())} style={{ marginLeft: "10px" }}>
    //     -
    //   </button>
    // </div>
    <div>
      <h1>counter</h1>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}

export default App
