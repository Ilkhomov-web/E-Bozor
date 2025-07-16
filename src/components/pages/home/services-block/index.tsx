import { Container } from '@/components/Container'
import FilterServices from './FilterServices'

const ServicesBlock = () => {
	return (
		<Container className='py-6 space-y-6'>
			<div className='flex flex-col bg-white rounded-lg border border-border'>
				<FilterServices />

				<div className='p-6 overflow-x-auto'>
					<table className='w-full border-collapse border border-gray-200 rounded-lg'>
						<thead className='bg-gray-50'>
							<tr>
								<th className='border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm'>
									№
								</th>
								<th className='border border-gray-200 px-40 py-2 text-center font-bold text-gray-800 text-sm'>
									Xizmat turlari
								</th>
								<th className='border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm'>
									soni
								</th>
								<th className='border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm'>
									{`to'langan`}
								</th>
							</tr>
						</thead>
						<tbody>
							<tr className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
								<td className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									1
								</td>
								<td className='border border-gray-200 px-3 py-2 text-left font-semibold text-sm'>
									Тош-тарозилар учун
								</td>
								<td className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									0
								</td>
								<td className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									0
								</td>
							</tr>
							<tr className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
								<td className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									2
								</td>
								<td className='border border-gray-200 px-3 py-2 text-left font-semibold text-sm'>
									Аравачалар учун
								</td>
								<td className='border border-gray-200 px-3 py-2 text-center font-semibold text-sm'>
									11
								</td>
								<td className='border border-gray-200 text-accent px-3 py-2 text-center font-semibold text-sm'>
									911
								</td>
							</tr>
						</tbody>
						<tfoot>
							<tr>
								<td className='border border-gray-200 px-3 py-2'></td>
								<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm'>
									2
								</td>
								<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm'>
									11
								</td>
								<td className='border border-gray-200 px-3 py-2 text-center text-gray-800 font-bold text-sm'>
									911
								</td>
							</tr>
						</tfoot>
					</table>
				</div>
			</div>
		</Container>
	)
}

export default ServicesBlock
