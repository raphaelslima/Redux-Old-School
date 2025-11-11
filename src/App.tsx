import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { connect, useDispatch, useSelector } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch({
      type: "count/increment",
    });
  };

  const handleClickAmount = () => {
    dispatch({
      type: "count/incrementAmount",
      payload: 10,
    });
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={handleClick}>count is {count}</button>
        <button onClick={handleClickAmount}>countAmount is {count}</button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;

// const mapStateToProps = (state) => {
//   return {
//     count: state.counter.value,
//   };
// };

// const mapDispatchToProps = (dispatch) => {
//   return {
//     increment: () =>
//       dispatch({
//         type: "count/increment",
//       }),

//     incrementAmount: (amount) =>
//       dispatch({
//         type: "count/incrementAmount",
//         payload: amount,
//       }),
//   };
// };

// export default connect(mapStateToProps, mapDispatchToProps)(App);
