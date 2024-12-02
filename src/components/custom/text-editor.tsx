
import { forwardRef } from 'react';
import { ALL_PLUGINS } from './_boilerplate'
import { MDXEditor, MDXEditorMethods } from '@mdxeditor/editor'

interface Props {
  onChange: any;
  onBlur: any;
  value: string;
}

export const TextEditor = forwardRef<MDXEditorMethods, Props>(({ onChange, onBlur, value }, ref) => {
  return (
    <MDXEditor
      markdown={value || "Conteudo"}
      plugins={ALL_PLUGINS}
      contentEditableClassName="prose bg-white w-full"
      className="shadow-lg p-4 w-full"
      onChange={onChange}
      onBlur={onBlur}
      ref={ref} // Use forwarded ref here
    />
  );
});