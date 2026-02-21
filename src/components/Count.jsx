import scss from "./Count.module.scss";
const Count = ({ count, setCount }) => {
  return (
    <div>
      <div className="container">
        <div className={scss.count}>
          <button onClick={() => setCount(count + 100)}>+</button>
          <h3>{count}</h3>
          <button onClick={() => setCount(count === 0 ? count : count - 100)}>
            -
          </button>
        </div>
      </div>
    </div>
  );
};
export default Count;
