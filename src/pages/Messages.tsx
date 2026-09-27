
import CustomTable from '@/customs/CustomTable';
import { getData } from '@/services/services';
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { useParams } from 'react-router-dom';


const Messages = () => {
    const { id } = useParams()
    const { data: resData } = useQuery({
        queryKey: ["messages", id],
        queryFn: async () => getData(`messages/${id}`),
    })
    const messages = resData?.messages || []
    const columns = [
        {
            accessorKey: "name",
            header: "العميل",
        },

        {
            accessorKey: "phone",
            header: "رقم الهاتف",
        },

        {
            accessorKey: "email",
            header: "البريد الإلكتروني",
        },

        {
            accessorKey: "message",
            header: "الرسالة",
        },

        {
            accessorKey: "createdAt",
            header: "التاريخ",
            cell: ({ row }: any) =>
                row.original.createdAt
                    ? new Date(row.original.createdAt).toLocaleDateString("ar-EG")
                    : "-",
        },
    ];

    return (
        <div className="p-6 space-y-6">
            <h1 className="font-heading text-2xl font-bold">الرسائل</h1>

            <CustomTable
                data={messages}
                columns={columns}
                pageIndex={1}
                pageSize={1}
                totalPages={1}
                onPageChange={() => { }}
            // onSearch={handleSearch}
            // searchPlaceholder="ابحث بالاسم أو الهاتف…"
            />
        </div>
    )
}

export default Messages