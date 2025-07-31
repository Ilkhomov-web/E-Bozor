export const marketLinks = [
  { href: "/market", name: "Markets", className: "rounded-tl-xl rounded-r-xs" },
  { href: "/stall", name: "Stall", className: "rounded-x-xs border-x-2" },
  {
    href: "/service",
    name: "Service",
    className: "rounded-tr-xl rounded-l-xs",
  },
];

export const currentTime = new Date();

export const months = [
  { value: 1, label: "Январь" },
  { value: 2, label: "Февраль" },
  { value: 3, label: "Март" },
  { value: 4, label: "Апрель" },
  { value: 5, label: "Май" },
  { value: 6, label: "Июнь" },
  { value: 7, label: "Июль" },
  { value: 8, label: "Август" },
  { value: 9, label: "Сентябрь" },
  { value: 10, label: "Октябрь" },
  { value: 11, label: "Ноябрь" },
  { value: 12, label: "Декабрь" },
];

const currentYear = new Date().getFullYear();
export const years = Array.from({ length: 5 }, (_, i) =>
  Number(currentYear - i)
);

export const shelfBlockData = [
  {
    no: 1,
    type: "расталар",
    available: 850,
    free: 560,
    busy: 290,
    payment: 92000,
    paid: 87000,
  },
  {
    no: 2,
    type: "сабзавотлар (картошка, пиёз)",
    available: 740,
    free: 340,
    busy: 400,
    payment: 87500,
    paid: 86000,
  },
  {
    no: 3,
    type: "полиз айвон",
    available: 990,
    free: 640,
    busy: 350,
    payment: 65400,
    paid: 65000,
  },
  {
    no: 4,
    type: "нон расталари",
    available: 310,
    free: 30,
    busy: 280,
    payment: 99990,
    paid: 98000,
  },
];

export const stallData = [
  {
    "№": 1,
    "раста рақами": "A-12",
    "ID": "TX1001",
    "ҳисобланди": 14000,
    "тўланган (сўм)": 150,
    "тадбиркорлик субъекти": "O‘zbekiston Savdo MChJ",
    "ПИНФЛ": "12345678901234",
    "маҳсулот номи": "Elektron tarozi",
    "ҳолати": "Тўланган"
  },
  {
    "№": 2,
    "раста рақами": "B-07",
    "ID": "TX1002",
    "ҳисобланди": 14000,
    "тўланган (сўм)": 230,
    "тадбиркорлик субъекти": "Samarqand Agro Servis",
    "ПИНФЛ": "98765432109876",
    "маҳсулот номи": "Qurilish materiallari",
    "ҳолати": "Кутилмоқда"
  },
  {
    "№": 3,
    "раста рақами": "C-21",
    "ID": "TX1003",
    "ҳисобланди": 14000,
    "тўланган (сўм)": 75,
    "тадбиркорлик субъекти": "Shirinliklar Dunyosi",
    "ПИНФЛ": "45678901234567",
    "маҳсулот номи": "Shirinliklar to‘plami",
    "ҳолати": "Тўланган"
  },
  {
    "№": 4,
    "раста рақами": "D-03",
    "ID": "TX1004",
    "ҳисобланди": 14000,
    "тўланган (сўм)": 120,
    "тадбиркорлик субъекти": "Texno Market MChJ",
    "ПИНФЛ": "32165498701236",
    "маҳсулот номи": "Maishiy texnika",
    "ҳолати": "Тўланмаган"
  }
]
