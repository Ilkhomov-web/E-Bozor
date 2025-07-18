export const marketLinks = [
  { href: "market", name: "Markets", className: "rounded-tl-xl rounded-r-xs" },
  { href: "shelf", name: "Shelf", className: "rounded-x-xs border-x-2" },
  {
    href: "services",
    name: "Services",
    className: "rounded-tr-xl rounded-l-xs",
  },
];

export const currentTime = new Date()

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

const currentYear = new Date().getFullYear()
export const years = Array.from({ length: 5 }, (_, i) => Number(currentYear - i))

export const paymentLink = [
  
]