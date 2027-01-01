import { DataTableFooter } from "@omniroute/ui-kit/data-table-shell";
import Pager from "@/shared/components/Pager";

export default function AuditPagination({
  offset,
  pageSize,
  total,
  setOffset,
  loading,
}: {
  offset: number;
  pageSize: number;
  total: number;
  setOffset: (offset: number) => void;
  loading: boolean;
}) {
  return (
    <DataTableFooter
      pagination={
        <Pager
          variant="summary"
          page={Math.floor(offset / pageSize) + 1}
          pageCount={Math.max(1, Math.ceil(total / pageSize))}
          onPageChange={(page) => setOffset((page - 1) * pageSize)}
          disabled={loading}
        />
      }
    />
  );
}
