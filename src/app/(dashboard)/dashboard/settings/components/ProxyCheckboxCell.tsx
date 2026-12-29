"use client";

import { TableCell } from "@omniroute/ui-kit/table";
import { Checkbox } from "@/shared/components";

interface ProxyCheckboxCellProps {
  checked: boolean;
  onChange: (checked: boolean, extend: boolean) => void;
  label: string;
}

export function ProxyCheckboxCell({ checked, onChange, label }: ProxyCheckboxCellProps) {
  return (
    <TableCell className="w-8">
      <Checkbox
        checked={checked}
        onChange={(event) =>
          onChange(
            event.target.checked,
            event.nativeEvent instanceof MouseEvent && event.nativeEvent.shiftKey
          )
        }
        aria-label={label}
      />
    </TableCell>
  );
}
