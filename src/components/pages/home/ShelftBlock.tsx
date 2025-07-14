import { Container } from '@/components/Container'
import { ChevronDown, Plus } from 'lucide-react'
import { useState } from 'react'

const ShelftBlock = () => {
	const [selectedPeriod, setSelectedPeriod] = useState<
		'daily' | 'monthly' | 'yearly'
	>('daily')
	const [selectedDay, setSelectedDay] = useState<number>(new Date().getDate())
	const [selectedYear, setSelectedYear] = useState<number>(
		new Date().getFullYear()
	)
	const [selectedMonth, setSelectedMonth] = useState<number>(
		new Date().getMonth() + 1
	)
	const [selectedFromYear, setSelectedFromYear] = useState<number>(
		new Date().getFullYear()
	)
	const [selectedToYear, setSelectedToYear] = useState<number>(
		new Date().getFullYear()
	)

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
		for (let year = currentYear - 10; year <= currentYear + 5; year++) {
			years.push(year)
		}
		return years
	}

	const generateDayOptions = () => {
		const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate()
		const days = []
		for (let day = 1; day <= daysInMonth; day++) {
			days.push(day)
		}
		return days
	}

	const generateMonthOptions = () => {
		const months = [
			{ value: 1, name: 'Январь' },
			{ value: 2, name: 'Февраль' },
			{ value: 3, name: 'Март' },
			{ value: 4, name: 'Апрель' },
			{ value: 5, name: 'Май' },
			{ value: 6, name: 'Июнь' },
			{ value: 7, name: 'Июль' },
			{ value: 8, name: 'Август' },
			{ value: 9, name: 'Сентябрь' },
			{ value: 10, name: 'Октябрь' },
			{ value: 11, name: 'Ноябрь' },
			{ value: 12, name: 'Декабрь' },
		]
		return months
	}

	const renderDateFilters = () => {
		if (selectedPeriod === 'daily') {
			return (
				<div className='flex items-center gap-4'>
					{/* Day selector */}
					<div className='flex flex-col gap-2'>
						<div className='relative'>
							<select
								value={selectedDay}
								onChange={e => setSelectedDay(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateDayOptions().map(day => (
									<option key={day} value={day}>
										{day}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>

					<div className='flex flex-col gap-2'>
						<div className='relative'>
							<select
								value={selectedMonth}
								onChange={e => setSelectedMonth(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateMonthOptions().map(month => (
									<option key={month.value} value={month.value}>
										{month.name}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>

					{/* Year selector */}
					<div className='flex flex-col gap-2'>
						<div className='relative'>
							<select
								value={selectedYear}
								onChange={e => setSelectedYear(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateYearOptions().map(year => (
									<option key={year} value={year}>
										{year}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>
				</div>
			)
		} else if (selectedPeriod === 'monthly') {
			return (
				<div className='flex items-center gap-4'>
					{/* Month selector */}
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-600'>Ой</label>
						<div className='relative'>
							<select
								value={selectedMonth}
								onChange={e => setSelectedMonth(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateMonthOptions().map(month => (
									<option key={month.value} value={month.value}>
										{month.name}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>

					{/* Year selector */}
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-600'>Йил</label>
						<div className='relative'>
							<select
								value={selectedYear}
								onChange={e => setSelectedYear(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateYearOptions().map(year => (
									<option key={year} value={year}>
										{year}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>
				</div>
			)
		} else if (selectedPeriod === 'yearly') {
			return (
				<div className='flex items-center gap-4'>
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-600'>Дан</label>
						<div className='relative'>
							<select
								value={selectedFromYear}
								onChange={e => setSelectedFromYear(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateYearOptions().map(year => (
									<option key={year} value={year}>
										{year}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>

					{/* To Year */}
					<div className='flex flex-col gap-2'>
						<label className='text-sm font-medium text-gray-600'>Гача</label>
						<div className='relative'>
							<select
								value={selectedToYear}
								onChange={e => setSelectedToYear(Number(e.target.value))}
								className='appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							>
								{generateYearOptions().map(year => (
									<option key={year} value={year}>
										{year}
									</option>
								))}
							</select>
							<ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />
						</div>
					</div>
				</div>
			)
		}
	}

	return (
		<Container className='py-6 space-y-6'>
			<div className='bg-white rounded-lg border border-gray-200'>
				<div className='flex items-center justify-between gap-4 p-6 border-b border-gray-200'>
					<div className='flex items-center gap-2 bg-gray-100 rounded-lg p-1'>
						<button
							onClick={() => {
								setSelectedPeriod('daily')
							}}
							className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
								selectedPeriod === 'daily'
									? 'bg-white text-accent'
									: 'text-gray-500 hover:text-gray-700'
							}`}
						>
							Kunlik
						</button>
						<button
							onClick={() => {
								setSelectedPeriod('monthly')
							}}
							className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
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
							}}
							className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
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
							: selectedPeriod === 'yearly'
							? `${selectedFromYear} - ${selectedToYear}`
							: `${selectedDay} ${getCurrentMonthName()} ${selectedYear}`}
					</div>
					<button className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer'>
						<Plus size={16} />
						Янги қатор қўшиш
					</button>
				</div>

				<div className='p-6 overflow-x-auto'>
					<table className='w-full border-collapse border border-gray-200'>
						<thead className='bg-gray-50'>
							<tr>
								<th
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
									rowSpan={4}
								>
									№
								</th>
								<th
									className='border border-gray-200 px-3 py-2 min-w-[200px] font-semibold text-sm'
									rowSpan={4}
								>
									Номи
								</th>
								<th
									colSpan={9}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									10.07.2025 даги кунлик маълумот
								</th>
								<th
									colSpan={4}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									09.07.2025 га нисбатан фарқи
								</th>
							</tr>

							<tr>
								<th
									colSpan={5}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm '
								>
									Сони
								</th>
								<th
									colSpan={4}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									Суммаси
								</th>
								<th
									rowSpan={3}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									сони
								</th>
								<th
									rowSpan={3}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									%
								</th>
								<th
									rowSpan={3}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									сўм, минг сўм
								</th>
								<th
									rowSpan={3}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									%
								</th>
							</tr>

							<tr className=''>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									мавжуд ўринлар сони
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									банд ўринлар сони
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									%
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									бўш ўринлар сони
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									%
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									амалга оширилиши керак бўлган патта тўлови суммаси, минг сўм
								</th>
								<th
									rowSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									амалга оширилган тўлов суммаси, минг сўм
								</th>
								<th
									rowSpan={1}
									colSpan={2}
									className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'
								>
									фарқи
								</th>
							</tr>
							<tr>
								<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									фарқи
								</th>
								<th className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									сўмда, минг сўм
								</th>
							</tr>
						</thead>
					</table>
				</div>
			</div>

			{/* Filter section */}
			<div className='flex gap-10'>{renderDateFilters()}</div>
		</Container>
	)
}

export default ShelftBlock
