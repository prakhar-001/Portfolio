"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FaPlus, FaUser } from "react-icons/fa";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { FcViewDetails } from "react-icons/fc";
import { GiReceiveMoney } from "react-icons/gi";
import { IoChevronDown, IoStatsChart } from "react-icons/io5";
import { RxCrossCircled } from "react-icons/rx";
import { SlRefresh } from "react-icons/sl";
import PhoneStage from "@/components/demos/PhoneStage";
import { useDemo } from "@/components/demos/useDemo";

// Copies the phone screens of the real app: view-expenses and the dashboard.
// The figures are samples. December on the chart is always the list's total.
const entries = [
  { title: "Headphones", amount: 1499, category: "Shopping", mode: "Online" },
  { title: "Game pass", amount: 499, category: "Gaming", mode: "Online" },
  { title: "Auto fare", amount: 120, category: "Other", mode: "Cash" },
];
const rows = [
  { id: "a", amount: 1260, category: "Shopping", mode: "Online", date: "18/12/2026" },
  { id: "b", amount: 180, category: "Other", mode: "Cash", date: "16/12/2026" },
  { id: "c", amount: 900, category: "Gaming", mode: "Online", date: "12/12/2026" },
  { id: "d", amount: 2100, category: "Shopping", mode: "Cash", date: "7/12/2026" },
  { id: "e", amount: 350, category: "Other", mode: "Online", date: "3/12/2026" },
];
const earlierMonths = [3200, 2600, 4100, 3500, 5200, 4400, 3100, 4700, 3900, 6100, 5400];
const incomes = [5200, 5200, 5600, 5600, 6400, 5800, 5800, 6900, 6200, 7400, 6600, 7600];
const monthNames = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const blankForm = { title: "", amount: "", category: "Other", mode: "" };
const initial = {
  page: "dashboard",
  // How many of the dashboard's charts have been drawn so far
  charts: 1,
  open: false,
  scroll: 0,
  form: blankForm,
  rows,
};

const save = (entry, round) => (now) => ({
  open: false,
  scroll: 0,
  rows: [{ ...entry, id: `new-${round}`, date: "20/12/2026" }, ...now.rows],
});

// Open on the graphs, add an expense, then see it in the table and the total.
// The next loop's graphs include it. The list starts fresh after every entry
// in the samples has been added.
const script = async ({ wait, set, tap, round }) => {
  const turn = round % entries.length;
  const entry = entries[turn];
  const fill = (patch) =>
    set((now) => ({ form: { ...now.form, ...patch } }));
  const type = async (field, pace) => {
    for (let end = 1; end <= String(entry[field]).length; end += 1) {
      fill({ [field]: String(entry[field]).slice(0, end) });
      await wait(pace);
    }
  };

  await wait(2600);
  set({ scroll: 340, charts: 2 });
  await wait(2100);
  set({ scroll: 536, charts: 3 });
  await wait(2900);

  await tap("expenses");
  set({
    page: "expenses",
    scroll: 0,
    form: blankForm,
    ...(turn === 0 && { rows }),
  });
  await wait(1000);
  await tap("add");
  set({ open: true });
  await wait(600);
  await type("title", 55);
  await wait(200);
  await type("amount", 120);
  await wait(300);
  set({ scroll: 236 });
  await wait(700);
  if (entry.category !== "Other") {
    await tap("category");
    fill({ category: entry.category });
    await wait(300);
  }
  await tap(entry.mode);
  fill({ mode: entry.mode });
  await wait(400);
  await tap("save");
  set(save(entry, round));
  await wait(2900);
  await tap("dashboard");
  set({ page: "dashboard", charts: 1, scroll: 0 });
};

const ease = [0.3, 0.75, 0.1, 1];

const Select = ({ children }) => (
  <span className="flex h-[30px] items-center gap-1.5 rounded-xl border-2 border-blue-400 bg-white px-2 text-[15px]">
    {children}
    <IoChevronDown className="text-[11px]" />
  </span>
);

const Field = ({ label, value, className = "h-8", ...rest }) => (
  <div className="my-1 flex flex-col gap-1" {...rest}>
    <span className="text-[16px]">{label}</span>
    <span className={`flex items-center rounded-md bg-white px-2 text-[16px] ${className}`}>
      {value}
    </span>
  </div>
);

const CHART = { left: 40, right: 344, top: 8, bottom: 152, highest: 8000 };

const RED = "rgb(252,57,23)";
const GREEN = "rgb(0,200,64)";

const place = (amounts) =>
  amounts.map((amount, index) => [
    CHART.left + (index / 11) * (CHART.right - CHART.left),
    CHART.bottom - (amount / CHART.highest) * (CHART.bottom - CHART.top),
  ]);

// A smooth line through the points, like the app's Chart.js charts
const curve = (points) =>
  points.reduce((line, [x, y], index) => {
    if (index === 0) return `M${x} ${y}`;
    const before = points[Math.max(index - 2, 0)];
    const from = points[index - 1];
    const after = points[Math.min(index + 1, 11)];
    const bend = 0.22;
    return `${line} C${from[0] + (x - before[0]) * bend} ${from[1] + (y - before[1]) * bend} ${x - (after[0] - from[0]) * bend} ${y - (after[1] - from[1]) * bend} ${x} ${y}`;
  }, "");

const YearlyChart = ({ title, lines, drawn }) => (
  <div className="h-[236px]">
    <p className="px-2 text-[18px] font-semibold leading-6">{title}</p>
    <p className="mb-1 mt-0.5 flex items-center justify-center gap-4 text-[12px] text-[#666]">
      {lines.map(({ label, color }) => (
        <span key={label} className="flex items-center gap-2">
          <span className="h-3 w-9 border-2" style={{ borderColor: color }} />
          {label}
        </span>
      ))}
    </p>
    <svg viewBox="0 0 358 174" className="w-full" fill="#000">
      {[0, 2000, 4000, 6000, 8000].map((amount) => {
        const y =
          CHART.bottom - (amount / CHART.highest) * (CHART.bottom - CHART.top);
        return (
          <g key={amount}>
            <path d={`M${CHART.left} ${y}H350`} stroke="#E5E5E5" />
            <text x="34" y={y + 4} textAnchor="end" fontSize="11">
              {amount.toLocaleString("en-US")}
            </text>
          </g>
        );
      })}
      {monthNames.map((month, index) => (
        <text
          key={month}
          x={CHART.left + (index / 11) * (CHART.right - CHART.left)}
          y="169"
          textAnchor="middle"
          fontSize="11"
        >
          {month}
        </text>
      ))}
      {lines.map(({ label, color, amounts }) => {
        const points = place(amounts);
        return (
          <g key={label} stroke={color}>
            <motion.path
              d={curve(points)}
              fill="none"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={drawn ? { pathLength: 1, opacity: 1 } : {}}
              transition={{
                pathLength: { duration: 1.1, delay: 0.25, ease: "easeInOut" },
                opacity: { duration: 0.01, delay: 0.25 },
              }}
            />
            {points.map(([x, y], index) => (
              <motion.circle
                key={x}
                cx={x}
                cy={y}
                r="4"
                fill="#fff"
                initial={{ opacity: 0 }}
                animate={drawn ? { opacity: 1 } : {}}
                transition={{ duration: 0.15, delay: 0.25 + (index / 11) * 1.1 }}
              />
            ))}
          </g>
        );
      })}
    </svg>
  </div>
);

const Dashboard = ({ total, charts }) => {
  const expenses = [...earlierMonths, total];
  return (
    <>
      <p className="mb-1.5 text-center text-[24px] font-bold leading-7">Dashboard</p>
      <div className="flex justify-around font-semibold">
        <span className="flex h-11 w-32 items-center justify-center rounded-xl bg-green-400 text-[16px]">
          Add Income
        </span>
        <span className="flex h-11 w-32 items-center justify-center rounded-xl bg-red-400 text-[16px]">
          Add Expense
        </span>
      </div>
      <div className="mb-3 mt-3.5 flex justify-evenly">
        <Select>All Mode</Select>
        <Select>All Months</Select>
        <Select>2026</Select>
      </div>
      <YearlyChart
        title="Expenses Yearly Analysis"
        lines={[{ label: "Expenses of the month", color: RED, amounts: expenses }]}
        drawn={charts >= 1}
      />
      <YearlyChart
        title="Incomes Yearly Analysis"
        lines={[{ label: "Incomes of the month", color: GREEN, amounts: incomes }]}
        drawn={charts >= 2}
      />
      <YearlyChart
        title="Financial Analysis"
        lines={[
          { label: "Expense", color: RED, amounts: expenses },
          { label: "Income", color: GREEN, amounts: incomes },
        ]}
        drawn={charts >= 3}
      />
    </>
  );
};

export default function ExpenseDemo() {
  const demo = useDemo({
    initial,
    poster: { ...initial, scroll: 536, charts: 3 },
    script,
  });
  const { state, touch } = demo;
  const press = (name) => ({
    initial: false,
    animate: { scale: touch?.name === name ? 0.93 : 1 },
    transition: { duration: 0.12 },
  });
  const total = state.rows.reduce((sum, row) => sum + row.amount, 0);
  const { form } = state;

  return (
    <PhoneStage
      demo={demo}
      name="Expense Tracker"
      label="Animated demo of Expense Tracker: the dashboard draws yearly expense and income graphs, then a new expense is added and appears in the table and the total"
      ground="linear-gradient(180deg, #3B82F6 0%, #1E3A8A 100%)"
    >
      <div className="absolute inset-x-0 top-0 z-20 flex h-[116px] items-center justify-between bg-blue-400 px-5 pt-[54px] text-[25px]">
        <motion.span data-tap="dashboard" {...press("dashboard")}>
          <IoStatsChart />
        </motion.span>
        <GiReceiveMoney />
        <motion.span data-tap="expenses" {...press("expenses")}>
          <FaMoneyBillTrendUp />
        </motion.span>
        <span className="rounded-full border-2 border-black p-1 text-[19px]">
          <FaUser />
        </span>
      </div>

      <motion.div
        key={state.page}
        className="absolute inset-x-0 bottom-0 top-[116px] bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="px-2 pt-3"
          initial={false}
          animate={{ y: -state.scroll }}
          transition={{ duration: 0.55, ease }}
        >
          {state.page === "dashboard" ? (
            <Dashboard total={total} charts={state.charts} />
          ) : (
            <>
              <div className="flex items-center justify-between text-[16px] font-semibold">
                <span className="flex items-center gap-2">
                  Expenses <SlRefresh />
                </span>
                <span className="tabular-nums">Total Expense : {total}</span>
                <motion.span
                  data-tap="add"
                  className="flex items-center gap-2.5 rounded-xl bg-red-400 px-3 py-1.5 text-[14px]"
                  {...press("add")}
                >
                  Add <FaPlus />
                </motion.span>
              </div>
              <div className="mb-5 mt-3 flex justify-between">
                <Select>All Mode</Select>
                <Select>Dec</Select>
                <Select>2026</Select>
                <span className="flex items-center rounded-xl bg-blue-400 px-3 text-[20px]">
                  <FcViewDetails />
                </span>
              </div>

              <AnimatePresence initial={false}>
                {state.open ? (
                  <motion.div
                    key="form"
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <div className="rounded-xl border-2 border-gray-200 bg-slate-200 px-10 py-4">
                      <p className="mb-1 flex items-center justify-between text-[16px] font-semibold">
                        Add Expense <RxCrossCircled className="text-[24px]" />
                      </p>
                      <Field label="Title" value={form.title} />
                      <Field label="Amount" value={form.amount} />
                      <Field label="Description" value="---" className="h-14" />
                      <Field label="Date" value="20/12/2026" />
                      <Field
                        label="Category"
                        data-tap="category"
                        value={
                          <>
                            <span className="flex-1">{form.category}</span>
                            <IoChevronDown className="text-[13px]" />
                          </>
                        }
                      />
                      <p className="mt-2 text-[16px]">Mode of Payment</p>
                      <div className="mt-1.5 flex gap-5 text-[16px]">
                        {["Cash", "Online"].map((mode) => (
                          <span key={mode} data-tap={mode} className="flex items-center gap-2">
                            <span
                              className={`h-[15px] w-[15px] rounded-full bg-white ${
                                form.mode === mode
                                  ? "border-[4.5px] border-blue-600"
                                  : "border border-[#767676]"
                              }`}
                            />
                            {mode}
                          </span>
                        ))}
                      </div>
                      <motion.span
                        data-tap="save"
                        className="mx-auto mt-4 flex h-10 w-40 items-center justify-center rounded-xl bg-red-400 text-[16px] font-semibold"
                        {...press("save")}
                      >
                        Add Expense
                      </motion.span>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="border-2 border-gray-200 bg-slate-200 text-[16px]">
                <div className="grid h-10 grid-cols-[80px_1fr_80px_112px] items-center text-center font-bold">
                  <span>Amount</span>
                  <span>Category</span>
                  <span>Mode</span>
                  <span>Date</span>
                </div>
                <AnimatePresence initial={false}>
                  {state.rows.map((row) => (
                    <motion.div
                      key={row.id}
                      className="overflow-hidden"
                      initial={{ height: 0, backgroundColor: "#BFDBFE" }}
                      animate={{
                        height: 56,
                        backgroundColor: "#E2E8F0",
                        transition: {
                          height: { duration: 0.45, delay: 0.3, ease },
                          backgroundColor: { duration: 0.9, delay: 1.3 },
                        },
                      }}
                      exit={{ height: 0 }}
                    >
                      <div className="grid h-14 grid-cols-[80px_1fr_80px_112px] divide-x divide-white border-t border-white [&>span]:flex [&>span]:items-center [&>span]:px-3">
                        <span className="justify-center">{row.amount}</span>
                        <span>{row.category}</span>
                        <span>{row.mode}</span>
                        <span className="justify-center">{row.date}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </PhoneStage>
  );
}
