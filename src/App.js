import "./styles.css";
import { useState } from "react";

export default function App() {
  let [tip, setTip] = useState("0");
  let [num, setNum] = useState("");
  let [ftip, setFtip] = useState("0");
  function UpdateBill(e) {
    setNum(e);
  }

  function addTip(e) {
    setTip(Number(e));
  }
  function addFtip(e) {
    setFtip(Number(e));
  }

  return (
    <div className="App">
      <Text num={num} UpdateBill={UpdateBill}>
        <span>How much was the bill?</span>
      </Text>
      <Select tips={addTip} tip={tip}>
        <span>How did you like the service?</span>
      </Select>
      <Selectfrind tips={addFtip} tip={ftip}>
        <span>How did your friend like the service?</span>
      </Selectfrind>
      {num && <Output num={num} tip={tip} frindTip={ftip} />}
    </div>
  );
}
function Text({ num, children, UpdateBill }) {
  return (
    <div>
      {children}
      <input
        type="text"
        placeholder="Bill value"
        value={num}
        onChange={(e) => UpdateBill(e.target.value)}
      />
    </div>
  );
}
function Select({ children, tips, tip }) {
  return (
    <div>
      {children}
      <select onChange={(e) => tips(e.target.value)} value={tip}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}
function Selectfrind({ children, tips, tip }) {
  return (
    <div>
      {children}
      <select onChange={(e) => tips(e.target.value)} value={tip}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}
function Output({ num, tip, frindTip }) {
  let persantage = 0;
  let PersantageFrind = 0;

  if (Number(tip) > 0) {
    persantage = (Number(num) * (Number(tip) / 100)) / 2;
  }

  if (Number(frindTip) > 0) {
    PersantageFrind = (Number(num) * (Number(frindTip) / 100)) / 2;
  }
  return (
    <p>
      You pay ${Number(num) + (persantage + PersantageFrind)} (${num} + $
      {persantage + PersantageFrind} tip)
    </p>
  );
}
