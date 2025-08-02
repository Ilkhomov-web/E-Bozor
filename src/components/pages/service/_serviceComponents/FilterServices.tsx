import { CirclePlus, Plus } from 'lucide-react'
import { FilterCalendar } from './FilterCalendar'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import CreateShelf from '../../stall/stalls/CreateShelf'
import CreateServices from './CreateServices'

const FilterServices = () => {
	return (
		<div className='flex  items-center justify-between gap-4 p-6 border-b border-border'>
			<div className='flex gap-3'>
				<FilterCalendar />
				<FilterCalendar />
			</div>
			<Dialog>
				<DialogTrigger asChild>
					<Button className="h-9 flex items-center" variant={"link"}>
						<CirclePlus />
						<p className="mt-[-2px]">қўшиш</p>
					</Button>
				</DialogTrigger>
				<CreateServices />
			</Dialog>
		</div>
	)
}

export default FilterServices
