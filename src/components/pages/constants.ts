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
		ID: "TX1001",
		ҳисобланди: 14000,
		"тўланган (сўм)": 150,
		"тадбиркорлик субъекти": "O‘zbekiston Savdo MChJ",
		ПИНФЛ: "12345678901234",
		"маҳсулот номи": "Elektron tarozi",
		ҳолати: "Тўланган",
	},
	{
		"№": 2,
		"раста рақами": "B-07",
		ID: "TX1002",
		ҳисобланди: 14000,
		"тўланган (сўм)": 230,
		"тадбиркорлик субъекти": "Samarqand Agro Servis",
		ПИНФЛ: "98765432109876",
		"маҳсулот номи": "Qurilish materiallari",
		ҳолати: "Кутилмоқда",
	},
	{
		"№": 3,
		"раста рақами": "C-21",
		ID: "TX1003",
		ҳисобланди: 14000,
		"тўланган (сўм)": 75,
		"тадбиркорлик субъекти": "Shirinliklar Dunyosi",
		ПИНФЛ: "45678901234567",
		"маҳсулот номи": "Shirinliklar to‘plami",
		ҳолати: "Тўланган",
	},
	{
		"№": 4,
		"раста рақами": "D-03",
		ID: "TX1004",
		ҳисобланди: 14000,
		"тўланган (сўм)": 120,
		"тадбиркорлик субъекти": "Texno Market MChJ",
		ПИНФЛ: "32165498701236",
		"маҳсулот номи": "Maishiy texnika",
		ҳолати: "Тўланмаган",
	},
];

export const marketBlockData = [
	{
		nomi: "Do'konlar",
		jami_savdo_shahobchalari_soni: 150,
		shartnoma_tuzgan_soni: 45,
		yer_maydoni_m2: 2500,
		xizmat_tolovi: 12500000,
		shartnoma_jami_summasi: 18000000,
		tolandi: {
			soni: 35,
			summasi: 14000000,
			foiz: 77.8,
		},
		tolanmagan: {
			soni: 10,
			summasi: 4000000,
			foiz: 22.2,
		},
	},
	{
		nomi: "Qo'shimcha do'konlar",
		jami_savdo_shahobchalari_soni: 200,
		shartnoma_tuzgan_soni: 60,
		yer_maydoni_m2: 3200,
		xizmat_tolovi: 16000000,
		shartnoma_jami_summasi: 23000000,
		tolandi: {
			soni: 48,
			summasi: 18500000,
			foiz: 80.4,
		},
		tolanmagan: {
			soni: 12,
			summasi: 4500000,
			foiz: 19.6,
		},
	},
];

export const serviceData = [
	{ no: 1, type: "Тош-тарозилар учун", number: 23, payment: 145000, paid: 139000 },
	{ no: 2, type: "Аравачалар учун", number: 12, payment: 89000, paid: 87000 },
	{
		no: 3,
		type: "Қ.қ.х ва маҳсулотни сақлаш: бозор ҳудудидаги расталарда ва очиқ жойларда (савдо ўрни ҳисоби билан)",
		number: 37,
		payment: 243000,
		paid: 240500,
	},
	{ no: 4, type: "Автотураргоҳ", number: 48, payment: 120000, paid: 118000 },
	{ no: 5, type: "Пойабзал таъмирлаш хизмати", number: 19, payment: 76000, paid: 75000 },
	{ no: 6, type: "Ҳожатхона", number: 8, payment: 32000, paid: 31000 },
	{ no: 7, type: "Кечки қоровул", number: 16, payment: 97000, paid: 95000 },
	{ no: 8, type: "Автобозор", number: 22, payment: 165000, paid: 160000 },
	{ no: 9, type: "Мол бозор", number: 35, payment: 189000, paid: 185500 },
	{ no: 10, type: "Бошқалар", number: 11, payment: 54000, paid: 53000 },
	{ no: 11, type: "Ердан маҳсулот сотиш", number: 27, payment: 142000, paid: 140000 },
	{ no: 12, type: "Омборхона", number: 6, payment: 101000, paid: 99000 },
	{
		no: 13,
		type: "Халқ ижодкорлиги, халқ ҳунармандчилиги ва косибчилик",
		number: 13,
		payment: 88000,
		paid: 87000,
	},
];

export const invoicesData = [
	{
		id: 1,
		invoiceNumber: "INV-001",
		period: "2025-07",
		createdAt: "2025-08-01",
		amount: 150000,
	},
	{
		id: 2,
		invoiceNumber: "INV-002",
		period: "2025-08",
		createdAt: "2025-08-01",
		amount: 245000,
	},
	{
		id: 3,
		invoiceNumber: "INV-003",
		period: "2025-08",
		createdAt: "2025-08-01",
		amount: 198000,
	},
];