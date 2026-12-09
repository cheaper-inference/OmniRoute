import { Skeleton } from "@omniroute/ui-kit/skeleton";
import { TableCell, TableRow } from "@omniroute/ui-kit/table";

export default function AuditTableSkeletonRows({ columns }: { columns: number }) {
  return Array.from({ length: 6 }, (_, rowIndex) => (
    <TableRow key={rowIndex} aria-hidden="true">
      {Array.from({ length: columns }, (_, columnIndex) => (
        <TableCell key={columnIndex}>
          <Skeleton variant="text" width="65%" />
        </TableCell>
      ))}
    </TableRow>
  ));
}
