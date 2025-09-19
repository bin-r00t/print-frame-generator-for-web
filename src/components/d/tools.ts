export interface TableConfig {
  id: string;
  type: "row" | "col";
  span?: number;
  dataType?: "head" | "text" | "html" | "custom";
  data?: string;
  dataStyle?: {
    [k: string]: any;
  };
  children?: TableConfig[];
}

declare global {
  interface Window {
    GLOBAL_DATA: any;
  }
}

export function pageRender(configs: TableConfig[]) {
  let result: string[] = [];
  rowRender(configs, result);
  return result.join("");
}

function rowRender(configs: TableConfig[], result: string[]) {
  configs.forEach((cfg) => {
    if (cfg.type === "row") {
      result.push(`<tr id="${cfg.id}">`);
      if (cfg.children) {
        rowRender(cfg.children, result);
      }
      result.push("</tr>");
    }
    if (cfg.type === "col") {
      result.push(colRender(cfg));
    }
  });
}

function colRender(config: TableConfig): string {
  let colResult: string[] = [];

  const tag = config.dataType === "head" ? "th" : "td";

  let styleString = "";
  if (config.dataStyle && config.dataStyle.style) {
    const styles = Object.entries(config.dataStyle.style)
      .map(([key, value]) => `${key}: ${value};`)
      .join(" ");
    styleString = ` style="${styles}"`;
  }

  // 针对type===custom特殊处理一下data
  if (config.dataType === "custom" && !config.data) {
    // console.error(new Error("配置文件出错，请核实！"));
    let a: string[] = ['<table class="w-full border-none">', "<tbody>"];
    rowRender(config.children!, a);
    a.push("</tbody>");
    a.push("</table>");
    console.log("处理嵌套children了", a);
    return `<td id="${config.id}" ${styleString}>${a.join("")}</td>`;
  }

  let content =
    config.dataType === "custom"
      ? window.GLOBAL_DATA[config.data!]
      : config.data || "";

  if (config.span) {
    colResult.push(
      `<${tag} id="${config.id}" ${styleString} colspan="${config.span}">`
    );
  } else {
    colResult.push(`<${tag} id="${config.id}" ${styleString}>`);
  }
  colResult.push(content);
  colResult.push(`</${tag}>`);

  return colResult.join("");
}
