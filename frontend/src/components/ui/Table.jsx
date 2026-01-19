export const Table = ({ className = '', children, ...props }) => (
    <table className={`w-full caption-bottom text-sm ${className}`} {...props}>
        {children}
    </table>
)

export const TableHeader = ({ className = '', children, ...props }) => (
    <thead className={className} {...props}>
        {children}
    </thead>
)

export const TableBody = ({ className = '', children, ...props }) => (
    <tbody className={className} {...props}>
        {children}
    </tbody>
)

export const TableRow = ({ className = '', children, ...props }) => (
    <tr className={`border-b transition-colors ${className}`} {...props}>
        {children}
    </tr>
)

export const TableHead = ({ className = '', children, ...props }) => (
    <th className={`h-12 px-4 text-left align-middle font-medium ${className}`} {...props}>
        {children}
    </th>
)

export const TableCell = ({ className = '', children, ...props }) => (
    <td className={`p-4 align-middle ${className}`} {...props}>
        {children}
    </td>
)
