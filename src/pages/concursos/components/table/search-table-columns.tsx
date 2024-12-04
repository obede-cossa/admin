import { Checkbox } from "@/components/ui/checkbox";
import { Concurso } from "@/types/types";
import { ColumnDef } from "@tanstack/react-table";
import { DataTableRowActions } from "./data-table-row-actions";

export const columns: ColumnDef<Concurso>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "empresa",
      header: "Empresa",
      cell: ({ row }) => <div>{row.getValue("empresa")}</div>,
    },
    {
      accessorKey: "titulo",
      header: "Título",
      cell: ({ row }) => <div>{row.getValue("titulo")}</div>,
    },
    {
      accessorKey: "type",
      header: "Tipo",
      cell: ({ row }) => <div>{row.getValue("type")}</div>,
    },
    {
        accessorKey: "categoria",
        header: "Categoria",
        cell: ({ row }) => <div>{row.getValue("categoria")}</div>,
      },
    {
      accessorKey: "dataPublicacao",
      header: "Data Publicação",
      cell: ({ row }) => {
        const date = row.getValue("dataPublicacao") as Date;
        return <div>{date ? date.toLocaleDateString() : "N/A"}</div>;
      },
    },
    {
      accessorKey: "valorGarantiaBancaria",
      header: "Valor Garantia",
      cell: ({ row }) => <div>{row.getValue("valorGarantiaBancaria")}</div>,
    },
    {
        id: 'actions',
        cell: ({ row }) => <DataTableRowActions row={row} />,
    },
  ];
