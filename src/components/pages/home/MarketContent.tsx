import { Container } from '@/components/Container'
import DataTable from './Table'

const MarketContent = () => {
	return (
		<div className='py-6'>
			<Container>
				<div className='flex flex-col gap-5'>
					<DataTable />
				</div>
			</Container>
		</div>
	)
}

export default MarketContent
