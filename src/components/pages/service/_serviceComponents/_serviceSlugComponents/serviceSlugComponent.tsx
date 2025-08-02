'use client'

import { Container } from '@/components/Container'
import { invoicesData } from '@/components/pages/constants'
import { Button } from '@/components/ui/button'
import { Calendar22 } from '@/components/ui/date-picker'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useState } from 'react'

const ServiceSlugComponent: React.FC = () => {

    const [current, setCurrent] = useState<Date | undefined>(new Date())
    const [compared, setCompared] = useState<Date | undefined>(new Date())

    const changeDate = (days: number, date: Date | undefined, type: string) => {
        const newDate = date ? new Date(date) : new Date();
        newDate.setDate(newDate.getDate() + days);
        if (type === "current") {
            setCurrent(newDate);
        } else if (type === "compared") {
            setCompared(newDate);
        }
    };

    return (
        <Container className="py-6 space-y-6">
            <div className="overflow-x-auto bg-white rounded-lg border border-border">
                <table className="w-full border-collapse">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                                №
                            </th>
                            <th className="border border-gray-200 px-40 py-2 text-center font-bold text-gray-800 text-sm">
                                инвойс рақами
                            </th>
                            <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                                давр
                            </th>
                            <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                                яратилган сана
                            </th>
                            <th className="border border-gray-200 px-3 py-2 text-center font-bold text-gray-800 text-sm">
                                тўланган сумма
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoicesData.length > 0 ? (
                            invoicesData.map((item, index) => (
                                <tr key={item.id} className="">
                                    <td className="px-4 py-2 border border-gray-200 text-center">{index + 1}</td>
                                    <td className="px-4 py-2 border border-gray-200 text-left">{item.invoiceNumber}</td>
                                    <td className="px-4 py-2 border border-gray-200 text-center">{item.period}</td>
                                    <td className="px-4 py-2 border border-gray-200 text-center">{item.createdAt}</td>
                                    <td className="px-4 py-2 border border-gray-200 text-center">{item.amount}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="text-center py-20 text-gray-500">
                                    Жадвалда маълумот йўқ
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>


            </div>
            <div className='bg-white rounded-lg border border-border p-6'>
                <div className="flex gap-2">
                    <div>
                        <p>сана</p>
                        <div className="flex border border-border rounded-sm overflow-hidden">
                            <Button
                                onClick={() => changeDate(-1, current, "current")}
                                className="rounded-none"
                                variant={"secondary"}
                            >
                                <ChevronLeft />
                            </Button>
                            <Calendar22 date={current} setDate={setCurrent} />
                            <Button
                                onClick={() => changeDate(1, current, "current")}
                                className="rounded-none"
                                variant={"secondary"}
                            >
                                <ChevronRight />
                            </Button>
                        </div>
                    </div>

                    <div>
                        <p>таққослаш санаси</p>
                        <div className="flex border border-border rounded-sm overflow-hidden">
                            <Button
                                onClick={() => changeDate(-1, compared, "compared")}
                                className="rounded-none"
                                variant={"secondary"}
                            >
                                <ChevronLeft />
                            </Button>
                            <Calendar22 date={compared} setDate={setCompared} />
                            <Button
                                onClick={() => changeDate(1, compared, "compared")}
                                className="rounded-none"
                                variant={"secondary"}
                            >
                                <ChevronRight />
                            </Button>
                        </div>
                    </div>
                </div>

            </div>
        </Container>
    )
}

export default ServiceSlugComponent
