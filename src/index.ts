import { type Plugin } from "@patchwork/sdk";

export const plugins: Plugin<any>[] = [
  {
    type: "patchwork:dataType",
    id: "autogrove",
    name: "Grove Program",
    icon: "TreePine",
    async load() {
      const { dataType } = await import("./datatype");
      return dataType;
    },
  },
  {
    type: "patchwork:tool",
    id: "autogrove-editor",
    name: "Grove Editor",
    icon: "TreePine",
    supportedDataTypes: ["autogrove"],
    async load() {
      const { Tool } = await import("./tool");
      return { EditorComponent: Tool };
    },
  },
];
