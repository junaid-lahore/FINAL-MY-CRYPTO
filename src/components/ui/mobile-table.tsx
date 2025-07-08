import { ReactNode } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface MobileTableProps {
  children: ReactNode;
  className?: string;
  scrollable?: boolean;
}

interface MobileTableRowProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

interface MobileTableCellProps {
  children: ReactNode;
  className?: string;
  header?: boolean;
  numeric?: boolean;
  width?: string;
}

export function MobileTable({
  children,
  className,
  scrollable = true,
}: MobileTableProps) {
  const isMobile = useIsMobile();

  if (isMobile && scrollable) {
    return (
      <Card className={cn("w-full", className)}>
        <ScrollArea className="w-full">
          <div className="min-w-full">
            <table className="w-full border-collapse">{children}</table>
          </div>
        </ScrollArea>
      </Card>
    );
  }

  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse min-w-full">{children}</table>
    </div>
  );
}

export function MobileTableRow({
  children,
  className,
  onClick,
}: MobileTableRowProps) {
  const isMobile = useIsMobile();

  return (
    <tr
      className={cn(
        "border-b border-futuristic-cyan/10 transition-colors duration-200",
        onClick && "cursor-pointer hover:bg-futuristic-cyan/5",
        isMobile && onClick && "active:bg-futuristic-cyan/10",
        className,
      )}
      onClick={onClick}
      style={{
        // Ensure touch targets are large enough
        minHeight: isMobile ? "60px" : "auto",
      }}
    >
      {children}
    </tr>
  );
}

export function MobileTableCell({
  children,
  className,
  header = false,
  numeric = false,
  width,
}: MobileTableCellProps) {
  const isMobile = useIsMobile();
  const Tag = header ? "th" : "td";

  return (
    <Tag
      className={cn(
        "text-left transition-colors duration-200",
        header
          ? "font-semibold text-futuristic-text bg-futuristic-gray/30"
          : "text-futuristic-text-muted",
        numeric && "text-right",
        isMobile ? "px-3 py-4 text-sm" : "px-4 py-3",
        className,
      )}
      style={{
        width,
        minWidth: isMobile ? "100px" : "auto",
      }}
    >
      {children}
    </Tag>
  );
}

// Mobile-optimized card-based table alternative
interface MobileCardListProps {
  children: ReactNode;
  className?: string;
}

interface MobileCardItemProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function MobileCardList({ children, className }: MobileCardListProps) {
  return <div className={cn("space-y-3", className)}>{children}</div>;
}

export function MobileCardItem({
  children,
  className,
  onClick,
}: MobileCardItemProps) {
  return (
    <Card
      className={cn(
        "p-4 transition-all duration-200",
        onClick &&
          "cursor-pointer hover:shadow-md hover:shadow-futuristic-cyan/20 active:scale-[0.98]",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </Card>
  );
}

// Responsive table that switches between table and card layout
interface ResponsiveTableProps {
  data: any[];
  columns: {
    key: string;
    label: string;
    render?: (value: any, item: any) => ReactNode;
    width?: string;
    numeric?: boolean;
  }[];
  onRowClick?: (item: any) => void;
  className?: string;
  cardLayout?: boolean; // Force card layout
}

export function ResponsiveTable({
  data,
  columns,
  onRowClick,
  className,
  cardLayout = false,
}: ResponsiveTableProps) {
  const isMobile = useIsMobile();
  const useCardLayout = cardLayout || isMobile;

  if (useCardLayout) {
    return (
      <MobileCardList className={className}>
        {data.map((item, index) => (
          <MobileCardItem key={index} onClick={() => onRowClick?.(item)}>
            <div className="space-y-2">
              {columns.map((column) => (
                <div
                  key={column.key}
                  className="flex justify-between items-center"
                >
                  <span className="text-sm text-futuristic-text-muted font-medium">
                    {column.label}
                  </span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      column.numeric && "text-right",
                    )}
                  >
                    {column.render
                      ? column.render(item[column.key], item)
                      : item[column.key]}
                  </span>
                </div>
              ))}
            </div>
          </MobileCardItem>
        ))}
      </MobileCardList>
    );
  }

  return (
    <MobileTable className={className}>
      <thead>
        <MobileTableRow>
          {columns.map((column) => (
            <MobileTableCell
              key={column.key}
              header
              numeric={column.numeric}
              width={column.width}
            >
              {column.label}
            </MobileTableCell>
          ))}
        </MobileTableRow>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <MobileTableRow key={index} onClick={() => onRowClick?.(item)}>
            {columns.map((column) => (
              <MobileTableCell
                key={column.key}
                numeric={column.numeric}
                width={column.width}
              >
                {column.render
                  ? column.render(item[column.key], item)
                  : item[column.key]}
              </MobileTableCell>
            ))}
          </MobileTableRow>
        ))}
      </tbody>
    </MobileTable>
  );
}
