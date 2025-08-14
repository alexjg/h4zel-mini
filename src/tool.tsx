import { useDocHandle } from "@automerge/automerge-repo-react-hooks";
import { type EditorProps } from "@patchwork/sdk";
import { type AutogroveDoc } from "./datatype";
import React from "react";
import App from "./App";

export const Tool: React.FC<EditorProps<AutogroveDoc, string>> = ({
  docUrl,
}) => {
  const handle = useDocHandle<AutogroveDoc>(docUrl, { suspense: true });

  if (!handle.doc()) {
    return null;
  }

  // Wrap the existing App component to work with patchwork
  return <App handle={handle} />;
};
