import { EvaluateOptions, evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";

import { Highlight } from "../micros";

const components = {
  Ht: Highlight,
};

export async function Mdx({ code }: { code: string }) {
  const { default: Content } = await evaluate(code, {
    ...(runtime as unknown as EvaluateOptions),
    remarkPlugins: [remarkGfm],
  });

  return <Content components={components} />;
}
