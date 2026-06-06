import { CalendarDays, Salad, ShoppingBasket } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const demoItems = [
  { name: "Fresh vegetables", amount: "8 items", status: "Ready" },
  { name: "Weekly meal prep", amount: "4 meals", status: "Planned" },
  { name: "Shopping list", amount: "12 products", status: "Open" }
];

export default function Dashboard() {
  const { currentUser } = useAuth();

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <p className="eyebrow">Protected route</p>
        <h1>Hello, {currentUser.name}</h1>
        <p>Your dashboard is visible only after login or registration.</p>
      </div>

      <div className="stats-grid">
        <article>
          <ShoppingBasket size={24} />
          <strong>12</strong>
          <span>Products</span>
        </article>
        <article>
          <Salad size={24} />
          <strong>4</strong>
          <span>Meals</span>
        </article>
        <article>
          <CalendarDays size={24} />
          <strong>7</strong>
          <span>Days planned</span>
        </article>
      </div>

      <div className="list-panel">
        <h2>Demo data</h2>
        {demoItems.map((item) => (
          <div className="list-row" key={item.name}>
            <div>
              <strong>{item.name}</strong>
              <span>{item.amount}</span>
            </div>
            <span className="status">{item.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
