// Data: time slots and day labels for the weekly schedule
const TIME_SLOTS = [
  { id: "am", label: "เช้า", time: "09.00 - 12.00" },
  { id: "pm", label: "บ่าย", time: "13.00 - 16.00" },
  { id: "eve", label: "เย็น", time: "17.00 - 20.00" }
];
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_LABELS = {
  mon: { full: "วันจันทร์", isWeekend: false },
  tue: { full: "วันอังคาร", isWeekend: false },
  wed: { full: "วันพุธ", isWeekend: false },
  thu: { full: "วันพฤหัสบดี", isWeekend: false },
  fri: { full: "วันศุกร์", isWeekend: false },
  sat: { full: "วันเสาร์", isWeekend: true },
  sun: { full: "วันอาทิตย์", isWeekend: true }
};
