import { Plus } from 'lucide-react'
import { FilterCalendar } from './FilterCalendar'

const FilterServices = () => {
	return (
		<div className='flex  items-center justify-between gap-4 p-6 border-b border-border'>
			<div className='flex gap-3'>
				<FilterCalendar />
				<FilterCalendar />
			</div>
			<button className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer'>
				<Plus size={16} />
				Янги қатор қўшиш
			</button>
		</div>
	)
}

export default FilterServices
