import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";
import type { IArtist } from "@/service/artist/artist.type";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { EllipsisVerticalIcon } from "lucide-react";

const columnHelper = createColumnHelper<DataTableFeatures, IArtist>();

interface ColumnActions {
  onDelete: (artist: IArtist) => void;
}

export const getColumns = ({ onDelete }: ColumnActions) =>
  columnHelper.columns([
    columnHelper.display({
      header: "No.",
      size: 40,
      cell: ({ row }) => row.index + 1,
    }),
    columnHelper.accessor("name", {
      header: "Name",
      size: 200,
      minSize: 100,
    }),
    columnHelper.accessor("createdAt", {
      header: "Created At",
    }),
    columnHelper.accessor("updatedAt", {
      header: "Updated At",
    }),
    columnHelper.display({
      id: "actions",
      size: 50,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="flex size-8 text-muted-foreground data-open:bg-muted"
                size="icon"
              />
            }
          >
            <EllipsisVerticalIcon />
            <span className="sr-only">Open menu</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => onDelete(row.original)}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  ]);
