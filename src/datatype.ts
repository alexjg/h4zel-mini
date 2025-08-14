import { HasVersionControlMetadata } from "@patchwork/sdk/versionControl";
import { type DataTypeImplementation, initFrom } from "@patchwork/sdk";
import { type GroveDoc } from "./autogrove";
import { initial_client_state } from "./grove";

// SCHEMA

export type AutogroveDoc = HasVersionControlMetadata<unknown, unknown> & {
  title: string;
} & GroveDoc;

// FUNCTIONS

export const markCopy = (doc: AutogroveDoc) => {
  doc.title = "Copy of " + doc.title;
};

const setTitle = async (doc: AutogroveDoc, title: string) => {
  doc.title = title;
};

const getTitle = async (doc: AutogroveDoc) => {
  return doc.title || "Grove Program";
};

export const init = (doc: AutogroveDoc) => {
  initFrom(doc, {
    title: "Untitled Grove Program",
    grovePatches: {},
  });

  // Initialize with the genesis patches
  const { patches } = initial_client_state();
  for (const patch of patches) {
    const patchId = `${patch.sign}-${patch.id}`;
    doc.grovePatches[patchId] = JSON.stringify(patch);
  }
};

export const dataType: DataTypeImplementation<AutogroveDoc, unknown> = {
  init,
  getTitle,
  setTitle,
  markCopy,
};
