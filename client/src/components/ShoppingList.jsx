import { useState, useMemo } from "react";

const CATEGORIES = ["Proteins", "Produce", "Dairy & Eggs", "Grains & Pasta", "Pantry Staples", "Other"];

const CATEGORY_ICONS = {
  Proteins: "🥩",
  "Produce": "🥦",
  "Dairy & Eggs": "🧀",
  "Grains & Pasta": "🌾",
  "Pantry Staples": "🫙",
  Other: "🛒",
};

export default function ShoppingList({ mealPlan }) {
  const [checked, setChecked] = useState({});
  const [view, setView] = useState("category"); // "category" | "all"

  const shoppingList = mealPlan?.shoppingList || [];

  const grouped = useMemo(() => {
    const groups = {};
    CATEGORIES.forEach((cat) => (groups[cat] = []));
    (mealPlan?.shoppingList || []).forEach((item) => {
      const cat = CATEGORIES.includes(item.category) ? item.category : "Other";
      groups[cat].push(item);
    });
    return groups;
  }, [mealPlan?.shoppingList]);

  const total = shoppingList.length;
  const done = Object.values(checked).filter(Boolean).length;

  const toggleItem = (key) => setChecked((c) => ({ ...c, [key]: !c[key] }));
  const checkAll = () => {
    const allKeys = shoppingList.map((_, i) => String(i));
    const allDone = allKeys.every((k) => checked[k]);
    const newChecked = {};
    allKeys.forEach((k) => (newChecked[k] = !allDone));
    setChecked(newChecked);
  };

  if (shoppingList.length === 0) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-4xl mb-3">🛒</p>
        <p className="text-gray-400">No shopping list generated yet.</p>
        <p className="text-gray-500 text-sm">Generate a meal plan first.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-4">
      {/* Header */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/15 rounded-xl flex items-center justify-center text-xl">🛒</div>
          <div>
            <h2 className="font-display font-bold text-white">Shopping List</h2>
            <p className="text-xs text-gray-400">{done}/{total} items checked</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex-1 min-w-[120px]">
          <div className="progress-bar">
            <div
              className="progress-fill bg-gradient-to-r from-green-500 to-emerald-400"
              style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2 ml-auto">
          <button
            onClick={() => setView((v) => (v === "category" ? "all" : "category"))}
            className="btn-secondary text-xs py-2 px-3"
          >
            {view === "category" ? "List View" : "By Category"}
          </button>
          <button onClick={checkAll} className="btn-outline text-xs py-2 px-3">
            {done === total ? "Uncheck All" : "Check All"}
          </button>
          <button
            onClick={() => {
              const text = shoppingList
                .map((item) => `• ${item.amount} ${item.unit} ${item.item}`)
                .join("\n");
              navigator.clipboard.writeText(text);
            }}
            className="btn-secondary text-xs py-2 px-3"
            title="Copy to clipboard"
          >
            📋 Copy
          </button>
        </div>
      </div>

      {/* By category */}
      {view === "category" ? (
        <div className="space-y-3">
          {CATEGORIES.map((cat) => {
            const items = grouped[cat];
            if (items.length === 0) return null;
            return (
              <div key={cat} className="glass-card p-4">
                <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
                  <span>{CATEGORY_ICONS[cat]}</span> {cat}
                  <span className="ml-auto text-xs text-gray-500 font-normal">{items.length} items</span>
                </h3>
                <div className="space-y-2">
                  {items.map((item, idx) => {
                    const globalIdx = shoppingList.findIndex(
                      (s) => s.item === item.item && s.amount === item.amount
                    );
                    const key = String(globalIdx);
                    return (
                      <label
                        key={idx}
                        className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all hover:bg-gray-800/40 ${
                          checked[key] ? "opacity-50" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!!checked[key]}
                          onChange={() => toggleItem(key)}
                          className="w-4 h-4 rounded"
                        />
                        <span className={`flex-1 text-sm ${checked[key] ? "line-through text-gray-500" : "text-gray-200"}`}>
                          {item.item}
                        </span>
                        <span className="text-xs text-gray-400 tabular-nums">
                          {item.amount} {item.unit}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Flat list view */
        <div className="glass-card p-4 space-y-2">
          {shoppingList.map((item, i) => (
            <label
              key={i}
              className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer hover:bg-gray-800/40 transition-all ${
                checked[String(i)] ? "opacity-50" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={!!checked[String(i)]}
                onChange={() => toggleItem(String(i))}
                className="w-4 h-4 rounded"
              />
              <span className={`flex-1 text-sm ${checked[String(i)] ? "line-through text-gray-500" : "text-gray-200"}`}>
                {item.item}
              </span>
              <span className="text-xs text-gray-400">{item.amount} {item.unit}</span>
              <span className="text-xs text-gray-600 hidden sm:inline">{item.category}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
