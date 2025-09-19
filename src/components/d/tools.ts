export interface TableStyle {
  style?: Partial<CSSStyleDeclaration>;
  class?: string;
  [key: string]: any;
}

export interface TableCellConfig {
  id: string;
  type: "col";
  dataType: "head" | "text" | "html" | "custom" | "nested";
  data?: string;
  span?: number;
  dataStyle?: TableStyle;
  children?: TableRowConfig[];
  value?: any;
}

export interface TableRowConfig {
  id: string;
  type: "row";
  children: (TableCellConfig | TableRowConfig)[];
  dataStyle?: TableStyle;
}

export type TableConfig = TableRowConfig | TableCellConfig;

export interface TableData {
  [key: string]: any;
}

export interface TableOptions {
  data?: TableData;
  printOptimized?: boolean;
}

export function pageRender(configs: TableConfig[], options: TableOptions = {}): string {
  const { data = {}, printOptimized = false } = options;
  let result: string[] = [];

  if (printOptimized) {
    result.push('<table class="print-optimized">');
  } else {
    result.push('<table>');
  }

  result.push('<tbody>');
  renderTable(configs, result, data);
  result.push('</tbody>');
  result.push('</table>');

  return result.join("");
}

function renderTable(configs: TableConfig[], result: string[], data: TableData): void {
  configs.forEach(config => {
    if (config.type === "row") {
      renderRow(config, result, data);
    } else if (config.type === "col") {
      renderCell(config, result, data);
    }
  });
}

function renderRow(row: TableRowConfig, result: string[], data: TableData): void {
  let rowAttributes = `id="${row.id}"`;
  if (row.dataStyle) {
    rowAttributes += buildStyleAttributes(row.dataStyle);
  }

  result.push(`<tr ${rowAttributes}>`);

  row.children.forEach(child => {
    if (child.type === "col") {
      renderCell(child, result, data);
    } else if (child.type === "row") {
      renderRow(child, result, data);
    }
  });

  result.push('</tr>');
}

function renderCell(cell: TableCellConfig, result: string[], data: TableData): void {
  const tag = cell.dataType === "head" ? "th" : "td";
  let attributes = `id="${cell.id}"`;

  if (cell.span) {
    attributes += ` colspan="${cell.span}"`;
  }

  if (cell.dataStyle) {
    attributes += buildStyleAttributes(cell.dataStyle);
  }

  let content = '';

  switch (cell.dataType) {
    case "custom":
      content = data[cell.data!] || cell.value || '';
      break;
    case "nested":
      if (cell.children) {
        content = '<table class="nested-table"><tbody>';
        const nestedResult: string[] = [];
        renderTable(cell.children, nestedResult, data);
        content += nestedResult.join('') + '</tbody></table>';
      }
      break;
    case "html":
      content = cell.data || '';
      break;
    default:
      content = cell.data || cell.value || '';
  }

  result.push(`<${tag} ${attributes}>${content}</${tag}>`);
}

function buildStyleAttributes(styleConfig: TableStyle): string {
  let attributes = '';

  if (styleConfig.class) {
    attributes += ` class="${styleConfig.class}"`;
  }

  if (styleConfig.style) {
    const styles = Object.entries(styleConfig.style)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => `${key}: ${value};`)
      .join(' ');
    if (styles) {
      attributes += ` style="${styles}"`;
    }
  }

  return attributes;
}

export function validateTableConfig(configs: TableConfig[]): boolean {
  try {
    configs.forEach(config => {
      if (!config.id) throw new Error("Missing id in config");

      if (config.type === "row") {
        if (!config.children || config.children.length === 0) {
          throw new Error(`Row ${config.id} has no children`);
        }
        validateTableConfig(config.children);
      } else if (config.type === "col") {
        if (config.dataType === "custom" && !config.data && !config.value) {
          throw new Error(`Custom cell ${config.id} missing data key or value`);
        }
        if (config.dataType === "nested" && (!config.children || config.children.length === 0)) {
          throw new Error(`Nested cell ${config.id} has no children`);
        }
      }
    });
    return true;
  } catch (error) {
    console.error("Table config validation failed:", error);
    return false;
  }
}
