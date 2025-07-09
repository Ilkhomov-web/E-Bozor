'use client'
import { Calendar, Edit, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'

interface MarketData {
	id: number
	no: number
	name: string
	totalResidents: number
	contractedShops: number
	contractedArea: number
	servicePayment: number
	totalAmount: number
	paid: {
		count: number
		amount: number
		percentage: number
	}
	unpaid: {
		count: number
		amount: number
		percentage: number
	}
}

const MarketDataTable = () => {
	const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'yearly'>(
		'monthly'
	)
	const [selectedYear, setSelectedYear] = useState<number>(
		new Date().getFullYear()
	)
	const [selectedMonth, setSelectedMonth] = useState<number>(
		new Date().getMonth() + 1
	)
	const [isMounted, setIsMounted] = useState(false)

	useEffect(() => {
		setIsMounted(true)
	}, [])

	// Sample data with dates for different periods
	const allData: { [key: string]: MarketData[] } = {
		'2025-7': [
			{
				id: 1,
				no: 1,
				name: "Do'konlar",
				totalResidents: 150,
				contractedShops: 45,
				contractedArea: 2500,
				servicePayment: 12500000,
				totalAmount: 18000000,
				paid: { count: 35, amount: 14000000, percentage: 77.8 },
				unpaid: { count: 10, amount: 4000000, percentage: 22.2 },
			},
			{
				id: 2,
				no: 2,
				name: "Qo'shimcha do'konlar",
				totalResidents: 200,
				contractedShops: 60,
				contractedArea: 3200,
				servicePayment: 16000000,
				totalAmount: 23000000,
				paid: { count: 48, amount: 18500000, percentage: 80.4 },
				unpaid: { count: 12, amount: 4500000, percentage: 19.6 },
			},
		],
		'2025-6': [
			{
				id: 3,
				no: 1,
				name: "Do'konlar",
				totalResidents: 120,
				contractedShops: 35,
				contractedArea: 1800,
				servicePayment: 9000000,
				totalAmount: 13000000,
				paid: { count: 25, amount: 9500000, percentage: 73.1 },
				unpaid: { count: 10, amount: 3500000, percentage: 26.9 },
			},
		],
		'2025': [
			{
				id: 4,
				no: 1,
				name: "Do'konlar",
				totalResidents: 500,
				contractedShops: 180,
				contractedArea: 8500,
				servicePayment: 45000000,
				totalAmount: 65000000,
				paid: { count: 140, amount: 52000000, percentage: 80.0 },
				unpaid: { count: 40, amount: 13000000, percentage: 20.0 },
			},
			{
				id: 5,
				no: 2,
				name: "Qo'shimcha do'konlar",
				totalResidents: 380,
				contractedShops: 120,
				contractedArea: 6200,
				servicePayment: 32000000,
				totalAmount: 45700000,
				paid: { count: 95, amount: 36000000, percentage: 78.8 },
				unpaid: { count: 25, amount: 9700000, percentage: 21.2 },
			},
		],
		'2024': [
			{
				id: 6,
				no: 1,
				name: "Do'konlar",
				totalResidents: 420,
				contractedShops: 150,
				contractedArea: 7200,
				servicePayment: 38000000,
				totalAmount: 54800000,
				paid: { count: 118, amount: 42000000, percentage: 76.6 },
				unpaid: { count: 32, amount: 12800000, percentage: 23.4 },
			},
		],
	}

	const getCurrentData = (): MarketData[] => {
		if (selectedPeriod === 'monthly') {
			const key = `${selectedYear}-${selectedMonth}`
			return allData[key] || []
		} else {
			const key = selectedYear.toString()
			return allData[key] || []
		}
	}

	const [data, setData] = useState<MarketData[]>(getCurrentData())

	const formatNumber = (num: number): string => {
		return isMounted
			? num.toLocaleString('uz-UZ')
			: num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	const formatCurrency = (amount: number): string => {
		return formatNumber(amount)
	}

	// Calculate totals
	const totals = {
		totalResidents: data.reduce((sum, row) => sum + row.totalResidents, 0),
		contractedShops: data.reduce((sum, row) => sum + row.contractedShops, 0),
		contractedArea: data.reduce((sum, row) => sum + row.contractedArea, 0),
		servicePayment: data.reduce((sum, row) => sum + row.servicePayment, 0),
		totalAmount: data.reduce((sum, row) => sum + row.totalAmount, 0),
		paidCount: data.reduce((sum, row) => sum + row.paid.count, 0),
		paidAmount: data.reduce((sum, row) => sum + row.paid.amount, 0),
		unpaidCount: data.reduce((sum, row) => sum + row.unpaid.count, 0),
		unpaidAmount: data.reduce((sum, row) => sum + row.unpaid.amount, 0),
	}

	const totalPaidPercentage =
		totals.totalAmount > 0 ? (totals.paidAmount / totals.totalAmount) * 100 : 0
	const totalUnpaidPercentage =
		totals.totalAmount > 0
			? (totals.unpaidAmount / totals.totalAmount) * 100
			: 0

	const getCurrentMonthName = () => {
		const months = [
			'Январь',
			'Февраль',
			'Март',
			'Апрель',
			'Май',
			'Июнь',
			'Июль',
			'Август',
			'Сентябрь',
			'Октябрь',
			'Ноябрь',
			'Декабрь',
		]
		return months[selectedMonth - 1]
	}

	const generateYearOptions = () => {
		const currentYear = new Date().getFullYear()
		const years = []
		for (let year = currentYear - 5; year <= currentYear; year++) {
			years.push(year)
		}
		return years
	}

	const generateMonthOptions = () => {
		const months = [
			{ value: 1, label: 'Январь' },
			{ value: 2, label: 'Февраль' },
			{ value: 3, label: 'Март' },
			{ value: 4, label: 'Апрель' },
			{ value: 5, label: 'Май' },
			{ value: 6, label: 'Июнь' },
			{ value: 7, label: 'Июль' },
			{ value: 8, label: 'Август' },
			{ value: 9, label: 'Сентябрь' },
			{ value: 10, label: 'Октябрь' },
			{ value: 11, label: 'Ноябрь' },
			{ value: 12, label: 'Декабрь' },
		]
		return months
	}

	if (!isMounted) {
		return (
			<div className='space-y-6'>
				<div className='bg-white rounded-lg border border-border p-6'>
					<div className='h-96 flex items-center justify-center'>
						<div className='animate-pulse text-gray-500'>Loading data...</div>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<div className='bg-white rounded-lg border border-border'>
				<div className='flex flex-col gap-4 p-6 border-b border-border'>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex items-center gap-2 bg-gray-100 rounded-lg p-1'>
							<button
								onClick={() => {
									setSelectedPeriod('monthly')
									setData(getCurrentData())
								}}
								className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
									selectedPeriod === 'monthly'
										? 'bg-white text-accent'
										: 'text-gray-500 hover:text-gray-700'
								}`}
							>
								Ойлик
							</button>
							<button
								onClick={() => {
									setSelectedPeriod('yearly')
									setData(getCurrentData())
								}}
								className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
									selectedPeriod === 'yearly'
										? 'bg-white text-accent'
										: 'text-gray-500 hover:text-gray-700'
								}`}
							>
								Йиллик
							</button>
						</div>
						<div className='text-lg font-semibold text-gray-700'>
							{selectedPeriod === 'monthly'
								? `${getCurrentMonthName()} ${selectedYear}`
								: selectedYear}
						</div>
						<button className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'>
							<Plus size={16} />
							Янги қатор қўшиш
						</button>
					</div>
				</div>
				<div className='p-6'>
					<div className='overflow-x-auto'>
						<table className='w-full border-collapse border border-gray-200'>
							<thead>
								<tr className='bg-gray-50'>
									<th
										className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
										rowSpan={2}
									>
										№
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Номи
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Бозор ҳудудидаги жами турғун савдошахобчалар сони
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Бозор маъмуряти билан шартнома тузган шахобчалар сони
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Савдо шахобчаси ер майдони (м²)
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Хизматлар учун ҳисобланган тўлов суммаси
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[120px] font-semibold text-sm'
										rowSpan={2}
									>
										Шартнома асосида жами сумма
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[150px] font-semibold text-sm bg-green-50'
										colSpan={3}
									>
										Тўланди
									</th>
									<th
										className='border border-gray-200 px-3 py-2 min-w-[150px] font-semibold text-sm bg-red-50'
										colSpan={3}
									>
										Тўланмаган (қисман тўланмаган)
									</th>
									<th
										className='border border-gray-200 px-3 py-2 w-24 text-center font-semibold text-sm'
										rowSpan={2}
									>
										Амаллар
									</th>
								</tr>
								<tr className='bg-gray-50'>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50'>
										Сони
									</th>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50'>
										Суммаси
									</th>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-green-50'>
										Фоиз
									</th>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50'>
										Сони
									</th>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50'>
										Суммаси
									</th>
									<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm bg-red-50'>
										Фоиз
									</th>
								</tr>
							</thead>
							<tbody>
								{data.map(row => (
									<tr key={row.id} className='hover:bg-gray-50'>
										<td className='border border-gray-200 px-3 py-2 text-center font-medium'>
											{row.no}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-left'>
											{row.name}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center'>
											{formatNumber(row.totalResidents)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center'>
											{formatNumber(row.contractedShops)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center'>
											{formatNumber(row.contractedArea)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-right'>
											{formatCurrency(row.servicePayment)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-right font-semibold'>
											{formatCurrency(row.totalAmount)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center bg-green-50'>
											{formatNumber(row.paid.count)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-right bg-green-50'>
											{formatCurrency(row.paid.amount)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center bg-green-50'>
											<span>{row.paid.percentage}%</span>
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center bg-red-50'>
											{formatNumber(row.unpaid.count)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-right bg-red-50'>
											{formatCurrency(row.unpaid.amount)}
										</td>
										<td className='border border-gray-200 px-3 py-2 text-center bg-red-50'>
											<span>{row.unpaid.percentage}%</span>
										</td>
										<td className='border border-gray-200 px-3 py-2'>
											<div className='flex gap-1'>
												<button className='p-2 text-blue-600 hover:bg-blue-50 rounded border border-gray-200'>
													<Edit size={14} />
												</button>
												<button className='p-2 text-red-600 hover:bg-red-50 rounded border border-gray-200'>
													<Trash2 size={14} />
												</button>
											</div>
										</td>
									</tr>
								))}

								{/* Total Row */}
								<tr className='font-semibold border-t border-border'>
									<td
										className='border border-gray-200 px-3 py-2 text-center text-gray-800'
										colSpan={2}
									>
										Жами
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800'>
										{formatNumber(totals.totalResidents)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800'>
										{formatNumber(totals.contractedShops)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800'>
										{formatNumber(totals.contractedArea)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-right text-gray-800'>
										{formatCurrency(totals.servicePayment)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-right text-gray-800'>
										{formatCurrency(totals.totalAmount)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 bg-green-50'>
										{formatNumber(totals.paidCount)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-right text-gray-800 bg-green-50'>
										{formatCurrency(totals.paidAmount)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 bg-green-50'>
										{totalPaidPercentage.toFixed(1)}%
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 bg-red-50'>
										{formatNumber(totals.unpaidCount)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-right text-gray-800 bg-red-50'>
										{formatCurrency(totals.unpaidAmount)}
									</td>
									<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 bg-red-50'>
										{totalUnpaidPercentage.toFixed(1)}%
									</td>
									<td className='border border-gray-200 px-3 py-2'></td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>

			{/* Date Filter Section */}
			<div className='flex justify-between items-center bg-white rounded-lg border border-border p-6'>
				<div className='flex items-center gap-3'>
					<Calendar size={20} className='text-gray-500' />
					<h2 className='text-lg font-semibold text-gray-900'>
						Санаси бўйича фильтр
					</h2>
				</div>

				<div className='flex items-center gap-4'>
					<div className='flex flex-col gap-2'>
						<select
							value={selectedYear}
							onChange={e => {
								setSelectedYear(parseInt(e.target.value))
								setTimeout(() => setData(getCurrentData()), 0)
							}}
							className='px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
						>
							{generateYearOptions().map(year => (
								<option key={year} value={year}>
									{year}
								</option>
							))}
						</select>
					</div>

					{selectedPeriod === 'monthly' && (
						<div className='flex flex-col gap-2'>
							<select
								value={selectedMonth}
								onChange={e => {
									setSelectedMonth(parseInt(e.target.value))
									setTimeout(() => setData(getCurrentData()), 0)
								}}
								className='px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
							>
								{generateMonthOptions().map(month => (
									<option key={month.value} value={month.value}>
										{month.label}
									</option>
								))}
							</select>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default MarketDataTable
